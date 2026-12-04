/**
 * RELEAF FA-PH6.2.2-C3.2 — transactional garden runtime composition.
 * Additive/shadow runtime only. It does not replace garden-runtime.mjs,
 * change application callers, or migrate LocalStorage automatically.
 */
import { openTransactionalDatabase, createTransactionalStore } from "../core/transactional-store.mjs";
import { createTransactionalAccountRepository } from "./transactional-account-repository.mjs";
import { createTransactionalAccountService } from "./transactional-account-service.mjs";
import { createTransactionalGardenService } from "./transactional-garden-service.mjs";
import { createHarvestService } from "./harvest-service.mjs";
import { plants as defaultPlants } from "../../data/plants.js";
import { harvestData as defaultHarvestData } from "../../data/harvest_data.js";

/**
 * Compose the accepted C1/C2/C3.1 services over one initialized transactional
 * account envelope. If no envelope exists, this function fails closed: callers
 * must run the separately reviewed migration first.
 */
export async function createTransactionalGardenRuntime({
  db: suppliedDb,
  store: suppliedStore,
  repository: suppliedRepository,
  indexedDBProvider,
  plants = defaultPlants,
  harvestData = defaultHarvestData,
  today
} = {}) {
  let db = suppliedDb ?? null;
  let ownsDb = false;
  let store = suppliedStore ?? null;
  let ownsStore = false;

  try {
    if (!suppliedRepository && !store) {
      db = db ?? await openTransactionalDatabase(indexedDBProvider);
      ownsDb = !suppliedDb;
      store = createTransactionalStore(db);
      ownsStore = true;
    }

    const repository = suppliedRepository ?? createTransactionalAccountRepository({ store });
    const envelope = await repository.read();
    if (!envelope) {
      throw new Error("Transactional account data is not initialized. Complete and verify the approved migration before opening the transactional runtime.");
    }

    const accounts = createTransactionalAccountService({ repository });
    const garden = createTransactionalGardenService({
      accounts,
      harvestService: createHarvestService(harvestData),
      plants,
      ...(today ? { today } : {})
    });

    let closed = false;
    async function currentOwner() {
      if (closed) throw new Error("Transactional garden runtime is closed.");
      const profile = await accounts.getProfile();
      if (!profile?.accountId) throw new Error("Choose a local account or guest profile before opening the garden.");
      return profile.accountId;
    }

    return Object.freeze({
      accounts,
      garden,
      repository,
      async snapshot() {
        const ownerId = await currentOwner();
        return garden.snapshot(ownerId);
      },
      async save(plantId, plantingDate) {
        const ownerId = await currentOwner();
        return garden.save(ownerId, plantId, plantingDate);
      },
      async markRead(plantId, expectedHarvestDate) {
        const ownerId = await currentOwner();
        return garden.markRead(ownerId, plantId, expectedHarvestDate);
      },
      async markAllRead() {
        const ownerId = await currentOwner();
        return garden.markAllRead(ownerId);
      },
      async remove(plantId, expectedHarvestDate) {
        const ownerId = await currentOwner();
        return garden.remove(ownerId, plantId, expectedHarvestDate);
      },
      async getRecords() {
        const ownerId = await currentOwner();
        return garden.getRecords(ownerId);
      },
      close() {
        if (closed) return;
        closed = true;
        if (ownsStore) store.close?.();
        else if (ownsDb) db?.close?.();
      }
    });
  } catch (error) {
    if (ownsStore) store?.close?.();
    else if (ownsDb) db?.close?.();
    throw error;
  }
}
