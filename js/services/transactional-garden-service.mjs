/**
 * RELEAF FA-PH6.2.2-C3.1 — asynchronous transactional garden service.
 *
 * Additive adapter over the accepted C2 transactional account service.
 * Garden records remain in the version-3 account envelope and are committed
 * through its atomic IndexedDB repository. This module does not switch runtime
 * services or migrate live data.
 */
import { addCalendarDays, localToday } from "./harvest-service.mjs";

const clone = value => structuredClone(value);

export function createTransactionalGardenService({
    accounts,
    harvestService,
    plants,
    today = localToday
} = {}) {
    if (!accounts ||
        !["getProfile", "getGarden", "updateGarden"].every(
            name => typeof accounts[name] === "function"
        )) {
        throw new TypeError("A transactional account service is required.");
    }
    if (!harvestService || typeof harvestService.estimate !== "function") {
        throw new TypeError("A harvest calculation service is required.");
    }
    if (!Array.isArray(plants)) {
        throw new TypeError("The verified plant catalogue is required.");
    }

    const plantsById = new Map(plants.map(plant => [plant.id, plant]));
    if (plantsById.size !== plants.length || plants.some(plant => typeof plant?.id !== "string")) {
        throw new Error("The plant catalogue contains invalid or duplicate IDs.");
    }

    function requirePlant(plantId) {
        const plant = plantsById.get(plantId);
        if (!plant) throw new Error("The selected plant does not exist.");
        return plant;
    }

    function validateRecords(records) {
        if (!Array.isArray(records)) throw new Error("Saved garden records are invalid.");
        const seen = new Set();
        for (const record of records) {
            if (!record || typeof record !== "object" || Array.isArray(record)) {
                throw new Error("Saved garden record is invalid.");
            }
            const allowed = ["plantId", "plantingDate", "harvestDate", "daysToHarvest", "readHarvestDate"];
            if (Object.keys(record).length !== allowed.length ||
                Object.keys(record).some(key => !allowed.includes(key))) {
                throw new Error("Saved garden record contains unsupported fields.");
            }
            requirePlant(record.plantId);
            if (seen.has(record.plantId)) throw new Error("Duplicate plant reminder detected.");
            seen.add(record.plantId);
            const estimate = harvestService.estimate(record.plantId, record.plantingDate);
            if (estimate.usedFallback ||
                estimate.harvestDate !== record.harvestDate ||
                estimate.daysToHarvest !== record.daysToHarvest ||
                (record.readHarvestDate !== null && record.readHarvestDate !== record.harvestDate)) {
                throw new Error("Saved reminder data does not match the original plant records.");
            }
        }
        return records;
    }

    async function requireOwner(ownerId) {
        if (typeof ownerId !== "string" || !ownerId) {
            throw new Error("A garden owner is required.");
        }
        const profile = await accounts.getProfile();
        if (!profile?.accountId || profile.accountId !== ownerId) {
            throw new Error("The active profile has changed. Reopen this page before saving.");
        }
        return profile;
    }

    async function readOwner(ownerId) {
        await requireOwner(ownerId);
        const garden = await accounts.getGarden();
        if (garden.ownerId !== ownerId) {
            throw new Error("The active garden owner changed. Reopen this page.");
        }
        validateRecords(garden.records);
        return clone(garden.records);
    }

    async function update(ownerId, mutator) {
        if (typeof mutator !== "function") throw new TypeError("Garden update must be a function.");
        await requireOwner(ownerId);
        // updateGarden performs the final owner check and synchronous IndexedDB
        // read-modify-write in one transaction. No network or crypto is awaited
        // while that transaction is open.
        return accounts.updateGarden(ownerId, records => {
            validateRecords(records);
            const next = mutator(clone(records));
            if (next && typeof next.then === "function") {
                throw new TypeError("Garden mutator must be synchronous.");
            }
            validateRecords(next);
            return clone(next);
        });
    }

    async function snapshot(ownerId) {
        const records = await readOwner(ownerId);
        const currentDate = today();
        addCalendarDays(currentDate, 0);
        const decorated = records.map(record => {
            const plant = requirePlant(record.plantId);
            return {
                ...clone(record),
                plantName: plant.name,
                image: plant.image,
                due: record.harvestDate <= currentDate,
                read: record.readHarvestDate === record.harvestDate
            };
        }).sort((a, b) =>
            a.harvestDate.localeCompare(b.harvestDate) ||
            a.plantName.localeCompare(b.plantName)
        );
        return {
            ownerId,
            today: currentDate,
            records: decorated,
            plantedCount: decorated.length,
            harvestDueCount: decorated.filter(record => record.due).length,
            unreadCount: decorated.filter(record => !record.read).length
        };
    }

    async function save(ownerId, plantId, plantingDate) {
        requirePlant(plantId);
        const estimate = harvestService.estimate(plantId, plantingDate);
        if (estimate.usedFallback) throw new Error("A specific harvest record is required.");
        const garden = await accounts.getGarden();
        if (garden.ownerId !== ownerId) throw new Error("The active profile has changed. Reopen this page before saving.");
        let saved;
        await update(ownerId, records => {
            const existing = records.find(record => record.plantId === plantId);
            saved = {
                plantId,
                plantingDate,
                harvestDate: estimate.harvestDate,
                daysToHarvest: estimate.daysToHarvest,
                readHarvestDate: existing?.harvestDate === estimate.harvestDate
                    ? existing.readHarvestDate
                    : null
            };
            return [...records.filter(record => record.plantId !== plantId), saved];
        });
        return clone(saved);
    }

    function requireCurrentReminder(records, plantId, expectedDate) {
        const record = records.find(item => item.plantId === plantId);
        if (!record || record.harvestDate !== expectedDate) {
            throw new Error("This reminder changed. Reopen or refresh the schedule.");
        }
        return record;
    }

    async function markRead(ownerId, plantId, expectedDate) {
        return update(ownerId, records => {
            requireCurrentReminder(records, plantId, expectedDate);
            return records.map(record => record.plantId === plantId
                ? { ...record, readHarvestDate: record.harvestDate }
                : record);
        });
    }

    async function markAllRead(ownerId) {
        return update(ownerId, records => records.map(record => ({
            ...record,
            readHarvestDate: record.harvestDate
        })));
    }

    async function remove(ownerId, plantId, expectedDate) {
        return update(ownerId, records => {
            requireCurrentReminder(records, plantId, expectedDate);
            return records.filter(record => record.plantId !== plantId);
        });
    }

    return Object.freeze({ snapshot, save, markRead, markAllRead, remove, getRecords: readOwner });
}
