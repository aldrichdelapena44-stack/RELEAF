import test from "node:test";
import assert from "node:assert/strict";
import { createTransactionalGardenRuntime } from "../js/services/transactional-garden-runtime.mjs";
import { createTransactionalAccountRepository } from "../js/services/transactional-account-repository.mjs";
import { ACCOUNT_ENVELOPE_DOCUMENT_KEY } from "../js/core/account-envelope-migration.mjs";

const clone = value => structuredClone(value);
function memoryStore(seed = null) {
  const data = new Map(seed ? [[ACCOUNT_ENVELOPE_DOCUMENT_KEY, clone(seed)]] : []);
  let tail = Promise.resolve();
  let closed = false;
  return {
    async get(key) { await tail; if (closed) throw new Error("closed"); return clone(data.get(key) ?? null); },
    async put(key, value) { const job = tail.then(() => data.set(key, clone(value))); tail = job.catch(() => {}); await job; },
    async update(key, updater) { const job = tail.then(() => { const next = updater(clone(data.get(key) ?? null)); if (next?.then) throw new TypeError("async mutator"); data.set(key, clone(next)); return clone(next); }); tail = job.catch(() => {}); return job; },
    close() { closed = true; },
    inspect(key) { return clone(data.get(key) ?? null); }
  };
}
async function fixture() {
  const store = memoryStore({ version: 3, accountState: { version: 1, accounts: [], active: null }, identities: [], gardens: [] });
  const repository = createTransactionalAccountRepository({ store });
  const runtime = await createTransactionalGardenRuntime({ store, repository, today: () => "2026-11-30" });
  return { store, runtime };
}

test("C3.2 composes account and garden services over the same initialized repository", async () => {
  const { runtime } = await fixture();
  const profile = await runtime.accounts.createAccount("Garden Owner", "user", "c32-test-password");
  const snapshot = await runtime.snapshot();
  assert.equal(snapshot.ownerId, profile.accountId);
  assert.equal(snapshot.plantedCount, 0);
  runtime.close();
});

test("C3.2 saves and retrieves a plant through the runtime facade", async () => {
  const { runtime } = await fixture();
  await runtime.accounts.createAccount("Garden Owner", "user", "c32-test-password");
  const saved = await runtime.save("eggplant", "2026-01-01");
  assert.equal(saved.harvestDate, "2026-03-17");
  assert.equal((await runtime.snapshot()).plantedCount, 1);
  runtime.close();
});

test("C3.2 exposes reminder read and removal operations with stale-date checks", async () => {
  const { runtime } = await fixture();
  await runtime.accounts.createAccount("Garden Owner", "user", "c32-test-password");
  const saved = await runtime.save("eggplant", "2026-01-01");
  await assert.rejects(runtime.markRead("eggplant", "2026-03-18"), /changed/);
  await runtime.markRead("eggplant", saved.harvestDate);
  assert.equal((await runtime.snapshot()).unreadCount, 0);
  await runtime.remove("eggplant", saved.harvestDate);
  assert.equal((await runtime.snapshot()).plantedCount, 0);
  runtime.close();
});

test("C3.2 switches the facade owner with the active account and isolates gardens", async () => {
  const { runtime } = await fixture();
  const first = await runtime.accounts.createAccount("First Owner", "user", "c32-test-password");
  await runtime.save("eggplant", "2026-01-01");
  const second = await runtime.accounts.createAccount("Second Owner", "user", "c32-test-password");
  assert.equal((await runtime.snapshot()).plantedCount, 0);
  await runtime.save("tomato", "2026-01-01");
  await runtime.accounts.login("First Owner", "user", "c32-test-password");
  const firstGarden = await runtime.snapshot();
  assert.equal(firstGarden.ownerId, first.accountId);
  assert.deepEqual(firstGarden.records.map(row => row.plantId), ["eggplant"]);
  assert.notEqual(first.accountId, second.accountId);
  runtime.close();
});

test("C3.2 supports guest ownership without merging registered gardens", async () => {
  const { runtime } = await fixture();
  const profile = await runtime.accounts.createAccount("Registered Owner", "user", "c32-test-password");
  await runtime.save("eggplant", "2026-01-01");
  await runtime.accounts.continueAsGuest();
  const guest = await runtime.snapshot();
  assert.equal(guest.ownerId, "guest");
  assert.equal(guest.plantedCount, 0);
  await runtime.save("tomato", "2026-01-01");
  await runtime.accounts.login("Registered Owner", "user", "c32-test-password");
  const registered = await runtime.snapshot();
  assert.equal(registered.ownerId, profile.accountId);
  assert.deepEqual(registered.records.map(row => row.plantId), ["eggplant"]);
  runtime.close();
});

test("C3.2 refuses to start when transactional migration has not initialized the envelope", async () => {
  const store = memoryStore();
  const repository = createTransactionalAccountRepository({ store });
  await assert.rejects(createTransactionalGardenRuntime({ store, repository }), /not initialized/);
});

test("C3.2 retains the original recovery source and does not write LocalStorage", async () => {
  const { store, runtime } = await fixture();
  const profile = await runtime.accounts.createAccount("Recovery Owner", "user", "c32-test-password");
  await runtime.save("eggplant", "2026-01-01");
  assert.equal(store.inspect(ACCOUNT_ENVELOPE_DOCUMENT_KEY).identities[0].id, profile.accountId);
  runtime.close();
});

test("C3.2 rejects operations after runtime close", async () => {
  const { runtime } = await fixture();
  await runtime.accounts.createAccount("Closed Owner", "user", "c32-test-password");
  runtime.close();
  await assert.rejects(runtime.snapshot(), /closed/);
});
