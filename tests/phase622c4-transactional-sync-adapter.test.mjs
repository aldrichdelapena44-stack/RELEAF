import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createTransactionalAccountRepository } from "../js/services/transactional-account-repository.mjs";
import { createTransactionalGardenRuntime } from "../js/services/transactional-garden-runtime.mjs";
import { createTransactionalSyncLocalAdapter } from "../js/services/transactional-sync-adapter.mjs";
import { createSyncEngine } from "../js/services/sync-engine.mjs";
import { createTransactionalSyncRuntime } from "../js/services/transactional-sync-runtime.mjs";
import { createHarvestService } from "../js/services/harvest-service.mjs";
import { plants } from "../data/plants.js";
import { harvestData } from "../data/harvest_data.js";
import { ACCOUNT_ENVELOPE_DOCUMENT_KEY } from "../js/core/account-envelope-migration.mjs";

const copy = value => structuredClone(value);
function memoryStore(seed = null) {
  const data = new Map(seed ? [[ACCOUNT_ENVELOPE_DOCUMENT_KEY, copy(seed)]] : []);
  let tail = Promise.resolve();
  return {
    async get(key) { await tail; return copy(data.get(key) ?? null); },
    async put(key, value) { const job = tail.then(() => data.set(key, copy(value))); tail = job.catch(() => {}); await job; },
    async update(key, updater) { const job = tail.then(() => { const next = updater(copy(data.get(key) ?? null)); if ( next?.then ) throw new TypeError("async mutator"); data.set(key, copy(next)); return copy(next); }); tail = job.catch(() => {}); return job; },
    close() {},
    inspect(key) { return copy(data.get(key) ?? null); }
  };
}
async function fixture() {
  const store = memoryStore({ version: 3, accountState: { version: 1, accounts: [], active: null }, identities: [], gardens: [] });
  const repository = createTransactionalAccountRepository({ store });
  const runtime = await createTransactionalGardenRuntime({ store, repository, today: () => "2026-11-30" });
  const owner = await runtime.accounts.createAccount("Sync Garden Owner", "user", "sync-test-password");
  const saved = await runtime.save("eggplant", "2026-01-01");
  const local = createTransactionalSyncLocalAdapter({ repository, accounts: runtime.accounts, harvestService: createHarvestService(harvestData), plants });
  return { store, repository, runtime, owner, saved, local };
}
function remoteFixture() {
  const remote = { user: { id: "shared-user-1", username: "shared-gardener" }, serverInstanceId: "server-instance-1", cursor: 0, records: new Map(), receipts: new Map() };
  const identity = () => ({ user: copy(remote.user), serverInstanceId: remote.serverInstanceId });
  const check = pin => { if (pin && (pin.userId !== remote.user.id || pin.serverInstanceId !== remote.serverInstanceId || remote.cursor < pin.minCursor)) throw new Error("Pinned shared identity or cursor changed."); };
  remote.api = {
    async session() { return identity(); },
    async pull(pin) { check(pin); return { ...identity(), cursor: remote.cursor, records: copy([...remote.records.values()]) }; },
    async push(operations, pin) {
      check(pin);
      const results = operations.map(op => {
        const replay = remote.receipts.get(op.operationId);
        if (replay) return copy(replay);
        const key = `${op.entity}:${op.id}`;
        const current = remote.records.get(key);
        if ((current?.revision ?? 0) !== op.baseRevision) {
          const conflict = { operationId: op.operationId, status: "conflict", record: copy(current ?? null) };
          remote.receipts.set(op.operationId, conflict); return conflict;
        }
        const record = { entity: op.entity, id: op.id, deleted: Boolean(op.deleted), value: op.deleted ? null : copy(op.value), revision: ++remote.cursor };
        remote.records.set(key, record);
        const applied = { operationId: op.operationId, status: "applied", record: copy(record) };
        remote.receipts.set(op.operationId, applied); return applied;
      });
      return { ...identity(), cursor: remote.cursor, results };
    }
  };
  return remote;
}
function journal() { const data = new Map(); return { async read(id) { return copy(data.get(id) ?? null); }, async write(id, value) { data.set(id, copy(value)); }, inspect(id) { return copy(data.get(id) ?? null); } }; }

test("C4 transactional sync snapshot exposes only allowlisted profile and reminder fields", async () => {
  const f = await fixture();
  const snapshot = await f.local.snapshot(f.owner.accountId);
  assert.equal(snapshot.ownerId, f.owner.accountId);
  assert.deepEqual(snapshot.records.map(row => row.entity).sort(), ["profile", "reminder"]);
  assert.equal("credential" in snapshot.records[0].value, false);
  assert.equal(snapshot.records.find(row => row.entity === "reminder").value.plantId, "eggplant");
  f.runtime.close();
});

test("C4 transactional sync rejects guest owners and stale owner snapshots", async () => {
  const f = await fixture();
  await f.runtime.accounts.continueAsGuest();
  await assert.rejects(f.local.snapshot(), /registered local account/);
  await f.runtime.accounts.login("Sync Garden Owner", "user", "sync-test-password");
  await assert.rejects(f.local.snapshot("account-not-this-owner"), /account changed/);
  f.runtime.close();
});

test("C4 applies a remote profile rename while preserving stable identity and PBKDF2 credential", async () => {
  const f = await fixture();
  const before = await f.repository.read();
  const identity = before.identities[0];
  const current = await f.local.snapshot(f.owner.accountId);
  await f.local.apply([{ entity: "profile", id: "profile", value: { name: "Renamed Sync Owner" }, expectedValue: { name: "Sync Garden Owner" } }], f.owner.accountId);
  const after = await f.repository.read();
  assert.equal(after.identities[0].id, identity.id);
  assert.deepEqual(after.identities[0].credential, identity.credential);
  assert.equal((await f.runtime.accounts.getProfile()).name, "Renamed Sync Owner");
  await assert.rejects(f.runtime.accounts.login("Sync Garden Owner", "user", "sync-test-password"), /No local account/);
  assert.equal((await f.runtime.accounts.login("Renamed Sync Owner", "user", "sync-test-password")).accountId, f.owner.accountId);
  f.runtime.close();
});

test("C4 applies remote garden reminder changes atomically and preserves other owners", async () => {
  const f = await fixture();
  const second = await f.runtime.accounts.createAccount("Other Garden Owner", "user", "sync-test-password");
  await f.runtime.save("tomato", "2026-01-01");
  await f.runtime.accounts.login("Sync Garden Owner", "user", "sync-test-password");
  const before = (await f.runtime.accounts.getGarden()).records;
  const current = before.find(row => row.plantId === "eggplant");
  await f.local.apply([{ entity: "reminder", id: "eggplant", deleted: true, value: null, expectedValue: { plantId: current.plantId, plantingDate: current.plantingDate, harvestDate: current.harvestDate, daysToHarvest: current.daysToHarvest, readHarvestDate: current.readHarvestDate } }], f.owner.accountId);
  assert.equal((await f.runtime.accounts.getGarden()).records.some(row => row.plantId === "eggplant"), false);
  await f.runtime.accounts.login("Other Garden Owner", "user", "sync-test-password");
  assert.equal((await f.runtime.accounts.getGarden()).records[0].plantId, "tomato");
  assert.equal(second.accountId !== f.owner.accountId, true);
  f.runtime.close();
});

test("C4 rejects wrong-owner, stale and forged remote garden updates without partial writes", async () => {
  const f = await fixture();
  const before = await f.repository.read();
  const record = before.gardens[0].records[0];
  await assert.rejects(f.local.apply([{ entity: "reminder", id: "eggplant", deleted: true, value: null, expectedValue: null }], "account-wrong-owner"), /active transactional account changed/);
  await assert.rejects(f.local.apply([{ entity: "reminder", id: "eggplant", deleted: true, value: null, expectedValue: null }], f.owner.accountId), /changed during synchronization/);
  await assert.rejects(f.local.apply([{ entity: "reminder", id: "eggplant", value: { plantId: "eggplant", plantingDate: "2026-01-01", harvestDate: "2026-03-17", daysToHarvest: 76, readHarvestDate: null }, expectedValue: { plantId: record.plantId, plantingDate: record.plantingDate, harvestDate: record.harvestDate, daysToHarvest: record.daysToHarvest, readHarvestDate: record.readHarvestDate } }], f.owner.accountId), /verified harvest data/);
  assert.deepEqual((await f.repository.read()).gardens, before.gardens);
  f.runtime.close();
});

test("C4 sync engine supports asynchronous IndexedDB snapshot and atomic apply adapters end-to-end", async () => {
  const f = await fixture();
  const remote = remoteFixture();
  const engine = createSyncEngine({ store: journal(), api: remote.api, local: f.local, idFactory: randomUUID, withLock: async (_owner, task) => task() });
  const linked = await engine.link(await remote.api.session());
  assert.equal(linked.linked, true);
  assert.equal(linked.pending, 0);
  assert.equal(remote.records.size, 2);
  remote.records.set("profile:profile", { entity: "profile", id: "profile", value: { name: "Cloud Renamed Owner" }, deleted: false, revision: ++remote.cursor });
  const synced = await engine.sync();
  assert.equal(synced.pending, 0);
  assert.equal((await f.runtime.accounts.getProfile()).name, "Cloud Renamed Owner");
  assert.equal((await f.runtime.accounts.getProfile()).accountId, f.owner.accountId);
  const finalEnvelope = await f.repository.read();
  assert.equal(finalEnvelope.identities[0].id, f.owner.accountId);
  assert.equal(finalEnvelope.identities[0].credential.algorithm, "PBKDF2-SHA256");
  f.runtime.close();
});

test("C4 async adapter retains durable pending journal while API is offline", async () => {
  const f = await fixture();
  const remote = remoteFixture();
  const savedJournal = journal();
  const engine = createSyncEngine({ store: savedJournal, api: remote.api, local: f.local, idFactory: randomUUID, withLock: async (_owner, task) => task() });
  await engine.link(await remote.api.session());
  remote.api.pull = async () => { throw new Error("Offline"); };
  await assert.rejects(engine.sync(), /Offline/);
  assert.ok(savedJournal.inspect(f.owner.accountId));
  assert.equal((await f.runtime.accounts.getGarden()).records.length, 1);
  f.runtime.close();
});

test("C4 runtime factory composes transactional sync only when API and durable journal are supplied", async () => {
  const f = await fixture();
  const remote = remoteFixture();
  const shared = createTransactionalSyncRuntime({
    runtime: f.runtime,
    api: remote.api,
    store: journal(),
    withLock: async (_owner, task) => task(),
    plants,
    harvestData
  });
  const linked = await shared.link(await remote.api.session());
  assert.equal(linked.linked, true);
  assert.equal(remote.records.size, 2);
  await assert.rejects(Promise.resolve().then(() => createTransactionalSyncRuntime({ runtime: f.runtime, api: remote.api })), /durable per-owner synchronization journal/);
  f.runtime.close();
});
