/**
 * RELEAF - Persistent Garden Reminders
 */

import {
    addCalendarDays,
    localToday
} from "./harvest-service.mjs";

export function createReminderService({
    accounts,
    harvestService,
    plants,
    today = localToday
}) {
    const byId = new Map(
        plants.map(plant => [plant.id, plant])
    );

    function requirePlant(plantId) {
        const plant = byId.get(plantId);

        if (!plant) {
            throw new Error(
                "The selected plant does not exist."
            );
        }

        return plant;
    }

    function validateStoredRecords(records) {
        for (const record of records) {
            requirePlant(record.plantId);

            const expected = harvestService.estimate(
                record.plantId,
                record.plantingDate
            );

            if (
                expected.usedFallback ||
                expected.harvestDate !== record.harvestDate ||
                expected.daysToHarvest !== record.daysToHarvest
            ) {
                throw new Error(
                    "Saved reminder data does not match the original plant records."
                );
            }
        }
    }

    function snapshot() {
        const garden = accounts.getGarden();

        const currentDate = today();

        addCalendarDays(currentDate, 0);

        validateStoredRecords(
            garden.records
        );

        const records = garden.records.map(record => {
            const plant = requirePlant(
                record.plantId
            );

            return {
                ...record,

                plantName: plant.name,

                image: plant.image,

                due:
                    record.harvestDate <= currentDate,

                read:
                    record.readHarvestDate ===
                    record.harvestDate
            };
        }).sort((a, b) =>

            a.harvestDate.localeCompare(
                b.harvestDate
            ) ||

            a.plantName.localeCompare(
                b.plantName
            )
        );

        return {
            ownerId: garden.ownerId,

            today: currentDate,

            records,

            plantedCount: records.length,

            harvestDueCount: records.filter(
                record => record.due
            ).length,

            unreadCount: records.filter(
                record => !record.read
            ).length
        };
    }

    function update(ownerId, operation) {
        return accounts.updateGarden(
            ownerId,
            records => {
                validateStoredRecords(records);

                return operation(records);
            }
        );
    }

    function save(ownerId, plantId, plantingDate) {
        requirePlant(plantId);

        const estimate = harvestService.estimate(
            plantId,
            plantingDate
        );

        if (estimate.usedFallback) {
            throw new Error(
                "A specific harvest record is required."
            );
        }

        let saved;

        update(ownerId, records => {
            const existing = records.find(
                record => record.plantId === plantId
            );

            saved = {
                plantId,

                plantingDate,

                harvestDate: estimate.harvestDate,

                daysToHarvest:
                    estimate.daysToHarvest,

                readHarvestDate:
                    existing?.harvestDate === estimate.harvestDate
                        ? existing.readHarvestDate
                        : null
            };

            return [
                ...records.filter(
                    record => record.plantId !== plantId
                ),

                saved
            ];
        });

        return saved;
    }

    function requireCurrentReminder(
        records,
        plantId,
        expectedDate
    ) {
        const record = records.find(
            item => item.plantId === plantId
        );

        if (
            !record ||
            record.harvestDate !== expectedDate
        ) {
            throw new Error(
                "This reminder changed. Reopen or refresh the schedule."
            );
        }

        return record;
    }

    function markRead(
        ownerId,
        plantId,
        expectedDate
    ) {
        update(ownerId, records => {
            requireCurrentReminder(
                records,
                plantId,
                expectedDate
            );

            return records.map(record =>
                record.plantId === plantId
                    ? {
                        ...record,

                        readHarvestDate:
                            record.harvestDate
                    }
                    : record
            );
        });
    }

    function markAllRead(ownerId) {
        update(ownerId, records =>
            records.map(record => ({
                ...record,

                readHarvestDate:
                    record.harvestDate
            }))
        );
    }

    function remove(
        ownerId,
        plantId,
        expectedDate
    ) {
        update(ownerId, records => {
            requireCurrentReminder(
                records,
                plantId,
                expectedDate
            );

            return records.filter(
                record => record.plantId !== plantId
            );
        });
    }

    return Object.freeze({
        snapshot,
        save,
        markRead,
        markAllRead,
        remove
    });
}
