import test from "node:test";
import assert from "node:assert/strict";
import { createTransactionalAccountRepository } from "../js/services/transactional-account-repository.mjs";
import { createTransactionalAccountService } from "../js/services/transactional-account-service.mjs";
import { createTransactionalGardenService } from "../js/services/transactional-garden-service.mjs";
import { createHarvestService } from "../js/services/harvest-service.mjs";
import { plants } from "../data/plants.js";
import { harvestData } from "../data/harvest_data.js";

const clone = value => structuredClone(value);

function memoryStore() {
  const data = new Map();
  let tail = Promise.resolve();
  return {
    async get(key) { await tail; return clone(data.get(key) ?? null); },
    async put(key, value) {
      const next = clone(value);
      const job = tail.then(() => data.set(key, next));
      tail = job.catch(() => {});
      await job;
      return true;
    },
    async update(key, updater) {
      const job = tail.then(() => {
        const next = updater(clone(data.get(key) ?? null));
        if (next && typeof next.then === "function") throw new TypeError("Async update callback.");
        data.set(key, clone(next));
        return clone(next);
      });
      tail = job.catch(() => {});
      return job;
    }
  };
}

async function fixture({ today = () => "2026-11-30" } = {}) {
  const store = memoryStore();
  const repository = createTransactionalAccountRepository({ store });
  await repository.initialize({
    version: 3,
    accountState: { version: 1, accounts: [], active: null },
    identities: [],
    gardens: []
  });
  const accounts = createTransactionalAccountService({ repository });
  const harvest = createHarvestService(harvestData);
  const garden = createTransactionalGardenService({ accounts, harvestService: harvest, plants, today });
  return { repository, accounts, garden };
}

test("C3 initializes an empty owner garden and returns accurate counts", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  const snapshot = await f.garden.snapshot(profile.accountId);
  assert.equal(snapshot.ownerId, profile.accountId);
  assert.equal(snapshot.plantedCount, 0);
  assert.equal(snapshot.harvestDueCount, 0);
  assert.equal(snapshot.unreadCount, 0);
});

test("C3 saves a known plant with the original harvest mapping", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  const saved = await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  assert.equal(saved.daysToHarvest, 75);
  assert.equal(saved.harvestDate, "2026-03-17");
  assert.equal(saved.readHarvestDate, null);
});

test("C3 rejects unknown plants and invalid calendar dates without mutation", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  await assert.rejects(f.garden.save(profile.accountId, "not-a-plant", "2026-01-01"));
  await assert.rejects(f.garden.save(profile.accountId, "eggplant", "2026-02-30"));
  assert.equal((await f.garden.snapshot(profile.accountId)).plantedCount, 0);
});

test("C3 rejects the 60-day generic fallback for an unverified plant", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  await assert.rejects(f.garden.save(profile.accountId, "unknown-plant", "2026-01-01"), /does not exist/);
});

test("C3 updates a plant without duplicating its reminder", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await f.garden.save(profile.accountId, "eggplant", "2026-02-01");
  const snapshot = await f.garden.snapshot(profile.accountId);
  assert.equal(snapshot.plantedCount, 1);
  assert.equal(snapshot.records[0].plantingDate, "2026-02-01");
  assert.equal(snapshot.records[0].harvestDate, "2026-04-17");
  assert.equal(snapshot.records[0].read, false);
});

test("C3 preserves read state when the harvest date is unchanged", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  const saved = await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await f.garden.markRead(profile.accountId, "eggplant", saved.harvestDate);
  await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  assert.equal((await f.garden.snapshot(profile.accountId)).unreadCount, 0);
});

test("C3 resets read state when a planting date changes harvest date", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  const saved = await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await f.garden.markRead(profile.accountId, "eggplant", saved.harvestDate);
  await f.garden.save(profile.accountId, "eggplant", "2026-02-01");
  assert.equal((await f.garden.snapshot(profile.accountId)).unreadCount, 1);
});

test("C3 mark-all-read and removal persist transactionally", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  const eggplant = await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await f.garden.save(profile.accountId, "tomato", "2026-01-01");
  await f.garden.markAllRead(profile.accountId);
  assert.equal((await f.garden.snapshot(profile.accountId)).unreadCount, 0);
  await f.garden.remove(profile.accountId, "eggplant", eggplant.harvestDate);
  const snapshot = await f.garden.snapshot(profile.accountId);
  assert.equal(snapshot.plantedCount, 1);
  assert.equal(snapshot.records[0].plantId, "tomato");
});

test("C3 rejects stale reminder actions", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  const saved = await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await f.garden.save(profile.accountId, "eggplant", "2026-02-01");
  await assert.rejects(f.garden.markRead(profile.accountId, "eggplant", saved.harvestDate), /reminder changed/);
  await assert.rejects(f.garden.remove(profile.accountId, "eggplant", saved.harvestDate), /reminder changed/);
});

test("C3 prevents a previous owner from mutating the newly active owner's garden", async () => {
  const f = await fixture();
  const first = await f.accounts.createAccount("First Owner", "user", "c3-test-password");
  await f.garden.save(first.accountId, "eggplant", "2026-01-01");
  const second = await f.accounts.createAccount("Second Owner", "user", "c3-test-password");
  await assert.rejects(f.garden.save(first.accountId, "tomato", "2026-01-01"), /active profile has changed/);
  assert.equal((await f.garden.snapshot(second.accountId)).plantedCount, 0);
});

test("C3 keeps guest garden separate from registered account gardens", async () => {
  const f = await fixture();
  const user = await f.accounts.createAccount("Registered Owner", "user", "c3-test-password");
  await f.accounts.continueAsGuest();
  const guest = await f.accounts.getProfile();
  await f.garden.save(guest.accountId, "tomato", "2026-01-01");
  assert.equal((await f.garden.snapshot(guest.accountId)).plantedCount, 1);
  await f.accounts.login("Registered Owner", "user", "c3-test-password");
  assert.equal((await f.garden.snapshot(user.accountId)).plantedCount, 0);
});

test("C3 calculates due, unread and planted counts from saved records", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await f.garden.save(profile.accountId, "tomato", "2026-11-01");
  const snapshot = await f.garden.snapshot(profile.accountId);
  assert.equal(snapshot.plantedCount, 2);
  assert.equal(snapshot.harvestDueCount, 1);
  assert.equal(snapshot.unreadCount, 2);
  assert.ok(snapshot.records.every(record => record.plantName && typeof record.due === "boolean"));
});

test("C3 rejects asynchronous garden mutators and retains previous records", async () => {
  const f = await fixture();
  const profile = await f.accounts.createAccount("Garden Owner", "user", "c3-test-password");
  await f.garden.save(profile.accountId, "eggplant", "2026-01-01");
  await assert.rejects(f.accounts.updateGarden(profile.accountId, async records => records), /synchronous/);
  assert.equal((await f.garden.snapshot(profile.accountId)).plantedCount, 1);
});
