/**
 * RELEAF FA-PH6.2.2-C4 — synchronization composition for the transactional
 * account/garden runtime. The caller supplies the authenticated same-origin
 * API and durable owner journal; no credentials enter sync payloads.
 */
import { createSyncEngine } from "./sync-engine.mjs";
import { createTransactionalSyncLocalAdapter } from "./transactional-sync-adapter.mjs";
import { createHarvestService } from "./harvest-service.mjs";
import { plants as defaultPlants } from "../../data/plants.js";
import { harvestData as defaultHarvestData } from "../../data/harvest_data.js";

export function createTransactionalSyncRuntime({
  runtime,
  api,
  store,
  withLock,
  plants = defaultPlants,
  harvestData = defaultHarvestData,
  idFactory
} = {}) {
  if (!runtime?.repository || !runtime?.accounts) {
    throw new TypeError("An initialized transactional garden runtime is required.");
  }
  if (!store || typeof store.read !== "function" || typeof store.write !== "function") {
    throw new TypeError("A durable per-owner synchronization journal is required.");
  }
  if (!api || typeof api.session !== "function" || typeof api.pull !== "function" || typeof api.push !== "function") {
    throw new TypeError("An authenticated shared-account API is required.");
  }
  const local = createTransactionalSyncLocalAdapter({
    repository: runtime.repository,
    accounts: runtime.accounts,
    harvestService: createHarvestService(harvestData),
    plants
  });
  const lock = withLock ?? (async (_ownerId, callback) => callback());
  const engine = createSyncEngine({
    store,
    api,
    local,
    ...(idFactory ? { idFactory } : {}),
    withLock: lock
  });
  return Object.freeze({
    engine,
    local,
    getStatus: () => engine.getStatus(),
    link: session => engine.link(session),
    sync: () => engine.sync(),
    resolveConflict: (key, choice) => engine.resolveConflict(key, choice),
    disconnect: () => engine.disconnect()
  });
}
