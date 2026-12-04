/**
 * RELEAF Phase 6.2.1 — transactional IndexedDB document store.
 *
 * This is an additive storage foundation. Existing synchronous services are
 * intentionally NOT switched over in this milestone. Callers must await this
 * API and complete browser migration acceptance before changing authority.
 */
export const TRANSACTIONAL_DB_NAME = "releaf-transactional-data";
export const TRANSACTIONAL_DB_VERSION = 1;
export const DOCUMENT_STORE = "documents";
export const META_STORE = "metadata";
export const MIGRATION_KEY = "localstorage-v1-to-idb-v1";

const DEFAULT_LEGACY_KEYS = Object.freeze([
  "releaf:v1:account-state",
  "releaf:v1:weather-location",
  "releaf:v1:weather-cache"
]);

const clone = value => structuredClone(value);

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed."));
  });
}

export function openTransactionalDatabase(indexedDBProvider = () => globalThis.indexedDB) {
  return new Promise((resolve, reject) => {
    let factory;
    try {
      factory = indexedDBProvider();
      if (!factory) throw new Error("IndexedDB is unavailable in this browser context.");
    } catch (error) { reject(error); return; }

    let request;
    try { request = factory.open(TRANSACTIONAL_DB_NAME, TRANSACTIONAL_DB_VERSION); }
    catch (error) { reject(error); return; }

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DOCUMENT_STORE)) {
        db.createObjectStore(DOCUMENT_STORE, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(META_STORE)) {
        db.createObjectStore(META_STORE, { keyPath: "key" });
      }
    };
    request.onerror = () => reject(request.error ?? new Error("Unable to open RELEAF transactional storage."));
    request.onblocked = () => reject(new Error("Close other RELEAF tabs to complete the storage upgrade."));
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

export function createTransactionalStore(db) {
  if (!db || typeof db.transaction !== "function") throw new TypeError("A valid IndexedDB database is required.");

  function readWrite(storeName, operation) {
    return new Promise((resolve, reject) => {
      let tx;
      let output;
      try {
        tx = db.transaction(storeName, "readwrite");
        const store = tx.objectStore(storeName);
        operation(store, value => { output = value; });
        tx.oncomplete = () => resolve(clone(output));
        tx.onerror = () => reject(tx.error ?? new Error("IndexedDB transaction failed."));
        tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted."));
      } catch (error) {
        try { tx?.abort(); } catch { /* transaction already finished */ }
        reject(error);
      }
    });
  }

  function readOnly(storeName, operation) {
    return new Promise((resolve, reject) => {
      let tx;
      let output;
      try {
        tx = db.transaction(storeName, "readonly");
        operation(tx.objectStore(storeName), value => { output = value; });
        tx.oncomplete = () => resolve(clone(output));
        tx.onerror = () => reject(tx.error ?? new Error("IndexedDB read failed."));
        tx.onabort = () => reject(tx.error ?? new Error("IndexedDB read aborted."));
      } catch (error) { reject(error); }
    });
  }

  return Object.freeze({
    get(key) {
      return readOnly(DOCUMENT_STORE, (store, set) => {
        const request = store.get(key);
        request.onsuccess = () => set(request.result ? request.result.value : null);
      });
    },
    put(key, value) {
      if (typeof key !== "string" || !key || key.length > 160) return Promise.reject(new TypeError("Invalid document key."));
      let serialized;
      try { serialized = clone(value); } catch (error) { return Promise.reject(error); }
      return readWrite(DOCUMENT_STORE, (store, set) => {
        const request = store.put({ key, value: serialized, updatedAt: new Date().toISOString() });
        request.onsuccess = () => set(true);
      });
    },
    remove(key) {
      return readWrite(DOCUMENT_STORE, (store, set) => {
        const request = store.delete(key);
        request.onsuccess = () => set(true);
      });
    },
    /**
     * Atomic read-modify-write. The updater MUST be synchronous and must not
     * await network/crypto work while an IndexedDB transaction is open.
     */
    update(key, updater) {
      if (typeof updater !== "function") return Promise.reject(new TypeError("Updater must be a function."));
      return readWrite(DOCUMENT_STORE, (store, set) => {
        const request = store.get(key);
        request.onsuccess = () => {
          try {
            const current = request.result ? clone(request.result.value) : null;
            const next = updater(current);
            if (next && typeof next.then === "function") throw new TypeError("IndexedDB updater must be synchronous.");
            if (next === undefined) throw new TypeError("IndexedDB updater returned undefined.");
            if (next === null) {
              const deletion = store.delete(key);
              deletion.onsuccess = () => set(null);
            } else {
              const write = store.put({ key, value: clone(next), updatedAt: new Date().toISOString() });
              write.onsuccess = () => set(next);
            }
          } catch (error) {
            try { request.transaction.abort(); } catch { /* already aborted */ }
            throw error;
          }
        };
      });
    },
    close() { db.close(); }
  });
}

function validateLegacyAccountState(value) {
  if (value === null) return true;
  const state = value?.version === 3 ? value.accountState : value;
  if (!state || state.version !== 1 || !Array.isArray(state.accounts)) {
    throw new Error("Legacy account data is malformed; migration stopped without changing source data.");
  }
  const seen = new Set();
  for (const account of state.accounts) {
    if (!account || typeof account.name !== "string" || !account.name.trim() || !["user", "admin"].includes(account.role)) {
      throw new Error("Legacy account entry is invalid; migration stopped without changing source data.");
    }
    const identity = `${account.role}:${account.name.trim().toLowerCase()}`;
    if (seen.has(identity)) throw new Error("Duplicate legacy account; migration stopped without changing source data.");
    seen.add(identity);
  }
  return true;
}

/**
 * Copy allowlisted LocalStorage records into IndexedDB in one transaction.
 * The original LocalStorage keys are NEVER deleted by this migration.
 */
export async function migrateLegacyLocalStorage({
  db,
  localStorageProvider = () => globalThis.localStorage,
  keys = DEFAULT_LEGACY_KEYS
} = {}) {
  if (!db) throw new TypeError("Database is required for migration.");
  const source = localStorageProvider();
  if (!source) throw new Error("LocalStorage is unavailable; migration was not started.");
  if (!Array.isArray(keys) || keys.some(key => typeof key !== "string" || !key.startsWith("releaf:v1:"))) {
    throw new TypeError("Migration keys must be allowlisted RELEAF v1 keys.");
  }

  const snapshot = [];
  for (const key of [...new Set(keys)]) {
    const raw = source.getItem(key);
    if (raw === null) continue;
    let value;
    try { value = JSON.parse(raw); }
    catch { throw new Error(`Legacy record ${key} contains invalid JSON; source data was preserved.`); }
    if (key.endsWith("account-state")) validateLegacyAccountState(value);
    snapshot.push({ key, value, sourceHashInput: raw });
  }

  return new Promise((resolve, reject) => {
    let tx;
    let result;
    try {
      tx = db.transaction([DOCUMENT_STORE, META_STORE], "readwrite");
      const docs = tx.objectStore(DOCUMENT_STORE);
      const meta = tx.objectStore(META_STORE);
      const markerRequest = meta.get(MIGRATION_KEY);
      markerRequest.onsuccess = () => {
        if (markerRequest.result?.completed === true) {
          result = { migrated: false, alreadyCompleted: true, copiedKeys: markerRequest.result.copiedKeys ?? [] };
          return;
        }
        for (const record of snapshot) {
          const existing = docs.get(record.key);
          existing.onsuccess = () => {
            if (!existing.result) docs.put({
              key: record.key,
              value: clone(record.value),
              source: "localstorage-v1",
              updatedAt: new Date().toISOString()
            });
          };
        }
        meta.put({
          key: MIGRATION_KEY,
          completed: true,
          completedAt: new Date().toISOString(),
          copiedKeys: snapshot.map(item => item.key),
          sourceKeysPreserved: true
        });
        result = { migrated: true, alreadyCompleted: false, copiedKeys: snapshot.map(item => item.key), sourceKeysPreserved: true };
      };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error ?? new Error("Legacy migration transaction failed."));
      tx.onabort = () => reject(tx.error ?? new Error("Legacy migration aborted; source data remains intact."));
    } catch (error) {
      try { tx?.abort(); } catch { /* already finished */ }
      reject(error);
    }
  });
}
