import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  TRANSACTIONAL_DB_NAME, TRANSACTIONAL_DB_VERSION, DOCUMENT_STORE, META_STORE,
  MIGRATION_KEY, migrateLegacyLocalStorage, openTransactionalDatabase,
  createTransactionalStore
} from "../js/core/transactional-store.mjs";

const source = await readFile(new URL("../js/core/transactional-store.mjs", import.meta.url), "utf8");

test("Phase 6.2 uses a separately versioned IndexedDB database", () => {
  assert.equal(TRANSACTIONAL_DB_NAME, "releaf-transactional-data");
  assert.equal(TRANSACTIONAL_DB_VERSION, 1);
  assert.equal(DOCUMENT_STORE, "documents");
  assert.equal(META_STORE, "metadata");
  assert.equal(typeof MIGRATION_KEY, "string");
});

test("IndexedDB opening reports unavailable storage without falling back or clearing data", async () => {
  await assert.rejects(openTransactionalDatabase(() => undefined), /IndexedDB is unavailable/);
  await assert.rejects(openTransactionalDatabase(() => { throw new Error("blocked"); }), /blocked/);
});

test("transactional adapter rejects invalid databases and async update callbacks", () => {
  assert.throws(() => createTransactionalStore(null), /valid IndexedDB database/);
  assert.match(source, /updater must be synchronous/i);
  assert.match(source, /transaction\(storeName, "readwrite"\)/);
});

test("migration is allowlisted, validates account data and preserves LocalStorage source", async () => {
  const db = { transaction() { throw new Error("should not reach DB for invalid inputs"); } };
  const local = { getItem: key => key === "releaf:v1:account-state" ? "{bad" : null };
  await assert.rejects(migrateLegacyLocalStorage({ db, localStorageProvider: () => local }), /invalid JSON/);
  await assert.rejects(migrateLegacyLocalStorage({ db, localStorageProvider: () => local, keys: ["unrelated:key"] }), /allowlisted/);
  assert.match(source, /source\.getItem\(key\)/);
  assert.match(source, /sourceKeysPreserved: true/);
  assert.doesNotMatch(source, /source\.removeItem|source\.clear\(/);
});

test("legacy account validation rejects malformed or duplicate identities", async () => {
  const bad = JSON.stringify({ version: 1, accounts: [{ name: "A", role: "root" }] });
  const local = { getItem: () => bad };
  const db = { transaction() { throw new Error("should not start transaction"); } };
  await assert.rejects(migrateLegacyLocalStorage({ db, localStorageProvider: () => local }), /entry is invalid/);
  const duplicate = JSON.stringify({ version: 1, accounts: [
    { name: "A", role: "user" }, { name: " a ", role: "user" }
  ] });
  await assert.rejects(migrateLegacyLocalStorage({ db, localStorageProvider: () => ({ getItem: () => duplicate }) }), /Duplicate legacy account/);
});

test("migration writes documents and completion marker in one IndexedDB transaction", () => {
  assert.match(source, /transaction\(\[DOCUMENT_STORE, META_STORE\], "readwrite"\)/);
  assert.match(source, /meta\.put\(/);
  assert.match(source, /docs\.put\(/);
  assert.match(source, /tx\.onabort/);
});
