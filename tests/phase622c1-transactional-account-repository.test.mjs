import test from "node:test";
import assert from "node:assert/strict";
import { createTransactionalAccountRepository, ACCOUNT_REPOSITORY_DOCUMENT_KEY } from "../js/services/transactional-account-repository.mjs";

function memoryStore() {
  const docs = new Map();
  let tail = Promise.resolve();
  return {
    async get(key) { await tail; return docs.has(key) ? structuredClone(docs.get(key)) : null; },
    async put(key, value) { await this.update(key, () => value); },
    update(key, updater) {
      const run = tail.then(() => {
        const current = docs.has(key) ? structuredClone(docs.get(key)) : null;
        const next = updater(current);
        if (next && typeof next.then === "function") throw new TypeError("async updater");
        docs.set(key, structuredClone(next));
        return structuredClone(next);
      });
      tail = run.catch(() => {});
      return run;
    }
  };
}

const credential = { version: 1, algorithm: "PBKDF2-SHA256", iterations: 600000, salt: "0123456789abcdef0123456789abcdef", hash: "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef" };
const envelope = () => ({
  version: 3,
  accountState: { version: 1, accounts: [{ name: "Aldrich", role: "user" }], active: { kind: "account", name: "Aldrich", role: "user" } },
  identities: [{ key: JSON.stringify(["user", "aldrich"]), id: "account-0123456789abcdef0123456789abcdef", credential: structuredClone(credential) }],
  gardens: [{ ownerId: "account-0123456789abcdef0123456789abcdef", records: [{ plantId: "okra", plantingDate: "2026-01-01", harvestDate: "2026-01-31", daysToHarvest: 30, readHarvestDate: null }] }, { ownerId: "guest", records: [] }]
});

test("repository initializes a validated envelope and reads a detached copy", async () => {
  const repo = createTransactionalAccountRepository({ store: memoryStore() });
  await repo.initialize(envelope());
  const read = await repo.read();
  assert.equal(read.accountState.accounts[0].name, "Aldrich");
  read.accountState.accounts[0].name = "tampered";
  assert.equal((await repo.read()).accountState.accounts[0].name, "Aldrich");
});

test("repository preserves stable identity and password record exactly", async () => {
  const repo = createTransactionalAccountRepository({ store: memoryStore() });
  await repo.initialize(envelope());
  const read = await repo.read();
  assert.deepEqual(read.identities[0].credential, credential);
  assert.equal(read.identities[0].id, "account-0123456789abcdef0123456789abcdef");
});

test("concurrent repository updates serialize without lost updates", async () => {
  const repo = createTransactionalAccountRepository({ store: memoryStore() });
  const initial = envelope();
  initial.accountState.counter = 0;
  await repo.initialize(initial);
  await Promise.all(Array.from({ length: 80 }, () => repo.update(current => ({
    ...current,
    accountState: { ...current.accountState, counter: current.accountState.counter + 1 }
  }))));
  assert.equal((await repo.read()).accountState.counter, 80);
});

test("invalid or incomplete updates are rejected without changing stored data", async () => {
  const repo = createTransactionalAccountRepository({ store: memoryStore() });
  await repo.initialize(envelope());
  await assert.rejects(repo.update(current => ({ ...current, identities: [] })));
  assert.equal((await repo.read()).identities.length, 1);
});

test("async mutators are rejected to prevent IndexedDB transaction inactivity", async () => {
  const repo = createTransactionalAccountRepository({ store: memoryStore() });
  await repo.initialize(envelope());
  await assert.rejects(repo.update(async current => current), /must be synchronous/);
  assert.equal((await repo.read()).identities.length, 1);
});

test("update refuses to operate before repository initialization", async () => {
  const repo = createTransactionalAccountRepository({ store: memoryStore() });
  await assert.rejects(repo.update(current => current), /not initialized/);
});

test("repository uses the existing version-3 envelope document key", () => {
  assert.equal(ACCOUNT_REPOSITORY_DOCUMENT_KEY, "account-state:v3");
});
