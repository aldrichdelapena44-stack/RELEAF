/**
 * RELEAF FA-PH6.2.2-C4 — transactional local adapter for the shared sync engine.
 * It maps the validated v3 IndexedDB envelope to the existing allowlisted
 * profile/reminder sync contract. Credentials, roles and media never sync.
 */
import { validateProfileName } from "../utils/validation.mjs";

const clone = value => structuredClone(value);
const identityKey = account => JSON.stringify([account.role, account.name.trim().toLowerCase()]);
const GUEST_OWNER_ID = "guest";

function ownerFor(envelope) {
  const active = envelope?.accountState?.active;
  if (!active || active.kind !== "account") return null;
  return envelope.identities.find(item => item.key === identityKey(active))?.id ?? null;
}

function profileFor(envelope, ownerId) {
  const identity = envelope.identities.find(item => item.id === ownerId);
  if (!identity) throw new Error("The transactional account identity is missing.");
  const account = envelope.accountState.accounts.find(item => identityKey(item) === identity.key);
  if (!account) throw new Error("The transactional profile is missing.");
  return { name: account.name };
}

function reminderValue(record) {
  return {
    plantId: record.plantId,
    plantingDate: record.plantingDate,
    harvestDate: record.harvestDate,
    daysToHarvest: record.daysToHarvest,
    readHarvestDate: record.readHarvestDate
  };
}

function same(a, b) {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

export function createTransactionalSyncLocalAdapter({ repository, accounts, harvestService, plants } = {}) {
  if (!repository || typeof repository.read !== "function" || typeof repository.update !== "function") {
    throw new TypeError("A transactional account repository is required.");
  }
  if (!accounts || typeof accounts.getProfile !== "function") {
    throw new TypeError("A transactional account service is required.");
  }
  if (!harvestService || typeof harvestService.estimate !== "function" || !Array.isArray(plants)) {
    throw new TypeError("Verified harvest and plant data are required.");
  }
  const plantIds = new Set(plants.map(plant => plant.id));

  async function snapshot(expectedOwnerId) {
    const envelope = await repository.read();
    if (!envelope) throw new Error("Transactional account data is not initialized.");
    const ownerId = ownerFor(envelope);
    if (!ownerId || ownerId === GUEST_OWNER_ID) {
      throw new Error("Choose a registered local account before connecting a shared garden.");
    }
    if (expectedOwnerId && ownerId !== expectedOwnerId) {
      throw new Error("The local account changed. No downloaded data was applied.");
    }
    const profile = profileFor(envelope, ownerId);
    const garden = envelope.gardens.find(item => item.ownerId === ownerId);
    const records = garden?.records ?? [];
    const mapped = [
      { entity: "profile", id: "profile", value: profile },
      ...records.map(record => ({ entity: "reminder", id: record.plantId, value: reminderValue(record) }))
    ];
    return { ownerId, records: mapped };
  }

  async function apply(changes, expectedOwnerId) {
    if (!Array.isArray(changes) || !changes.length) return;
    await repository.update(current => {
      const ownerId = ownerFor(current);
      if (!ownerId || ownerId !== expectedOwnerId) {
        throw new Error("The active transactional account changed. Shared data was not applied.");
      }

      const identity = current.identities.find(item => item.id === ownerId);
      if (!identity) throw new Error("The active transactional identity is missing.");
      let accountsState = clone(current.accountState);
      let identities = clone(current.identities);
      let gardens = clone(current.gardens);
      const currentGarden = gardens.find(item => item.ownerId === ownerId);
      let records = clone(currentGarden?.records ?? []);

      for (const change of changes) {
        if (!change || !["profile", "reminder"].includes(change.entity) || typeof change.id !== "string") {
          throw new Error("Unsupported shared record; transaction was rejected.");
        }
        if (change.entity === "profile") {
          if (change.id !== "profile") throw new Error("Invalid shared profile key.");
          const existingProfile = profileFor({ ...current, accountState: accountsState, identities }, ownerId);
          if (!same(existingProfile, change.expectedValue)) {
            throw new Error("Your profile changed during synchronization. Retry to preserve the newer edit.");
          }
          if (change.deleted || !change.value || Object.keys(change.value).length !== 1 || typeof change.value.name !== "string") {
            throw new Error("Invalid shared profile update.");
          }
          const valid = validateProfileName(change.value.name);
          if (!valid.valid) throw new Error(valid.message);
          const active = accountsState.active;
          const accountIndex = accountsState.accounts.findIndex(item => identityKey(item) === identityKey(active));
          if (accountIndex < 0) throw new Error("The active profile no longer exists.");
          const renamed = { ...accountsState.accounts[accountIndex], name: valid.value };
          const nextKey = identityKey(renamed);
          if (accountsState.accounts.some((item, index) => index !== accountIndex && identityKey(item) === nextKey)) {
            throw new Error("A local profile with that name already exists.");
          }
          accountsState.accounts[accountIndex] = renamed;
          accountsState.active = { ...active, name: valid.value };
          identities = identities.map(item => item.id === ownerId ? { ...item, key: nextKey } : item);
        } else {
          if (!plantIds.has(change.id)) throw new Error("Unknown shared plant reminder.");
          const index = records.findIndex(item => item.plantId === change.id);
          const existing = index >= 0 ? reminderValue(records[index]) : null;
          if (!same(existing, change.expectedValue)) {
            throw new Error("Your garden changed during synchronization. Retry to preserve the newer edit.");
          }
          if (change.deleted) {
            if (change.value !== null) throw new Error("Invalid shared reminder deletion.");
            records = records.filter(item => item.plantId !== change.id);
            continue;
          }
          const value = change.value;
          const allowed = ["plantId", "plantingDate", "harvestDate", "daysToHarvest", "readHarvestDate"];
          if (!value || Object.keys(value).length !== allowed.length || Object.keys(value).some(key => !allowed.includes(key)) || value.plantId !== change.id) {
            throw new Error("Invalid shared reminder fields.");
          }
          const estimate = harvestService.estimate(value.plantId, value.plantingDate);
          if (estimate.usedFallback || estimate.harvestDate !== value.harvestDate || estimate.daysToHarvest !== value.daysToHarvest ||
              (value.readHarvestDate !== null && value.readHarvestDate !== value.harvestDate)) {
            throw new Error("Shared reminder does not match verified harvest data.");
          }
          const nextRecord = clone(value);
          if (index >= 0) records[index] = nextRecord;
          else records.push(nextRecord);
        }
      }

      gardens = gardens.filter(item => item.ownerId !== ownerId);
      if (records.length) gardens.push({ ownerId, records });
      return { ...current, accountState: accountsState, identities, gardens };
    });
  }

  return Object.freeze({ snapshot, apply });
}
