/** FA-PH6.2.2-A: validate and stage the complete v3 account envelope in IndexedDB.
 * This is deliberately opt-in. It does not switch runtime storage authority and
 * never deletes the LocalStorage source. */
import { ACCOUNT_STORAGE_VERSION, GUEST_OWNER_ID } from "../services/persistent-accounts.mjs";
import { isPasswordRecord } from "../services/local-password.mjs";
import { DOCUMENT_STORE, META_STORE } from "./transactional-store.mjs";

export const ACCOUNT_ENVELOPE_DOCUMENT_KEY = "account-state:v3";
export const ACCOUNT_ENVELOPE_MIGRATION_KEY = "account-envelope-v3-to-idb-v1";

const fail = message => { throw new Error(`Account migration rejected: ${message} Source data was not changed.`); };
const identityKey = account => JSON.stringify([account.role, account.name.trim().toLowerCase()]);
const validDate = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

export function validateAccountEnvelope(envelope) {
  if (!envelope || envelope.version !== ACCOUNT_STORAGE_VERSION || !envelope.accountState || envelope.accountState.version !== 1 || !Array.isArray(envelope.accountState.accounts) || !Array.isArray(envelope.identities) || !Array.isArray(envelope.gardens)) fail("Unsupported or incomplete version-3 envelope.");
  const accounts = new Set();
  for (const account of envelope.accountState.accounts) {
    if (!account || typeof account.name !== "string" || !account.name.trim() || !["user", "admin"].includes(account.role)) fail("Invalid account name or role.");
    const key = identityKey(account);
    if (accounts.has(key)) fail("Duplicate account identity.");
    accounts.add(key);
  }
  const active = envelope.accountState.active;
  if (active !== null && active !== undefined) {
    if (active.kind === "account") {
      if (typeof active.name !== "string" || !accounts.has(identityKey(active))) fail("Active account does not exist.");
    } else if (active.kind !== "guest") fail("Invalid active profile.");
  }
  if (envelope.identities.length !== accounts.size) fail("Account identity mapping is incomplete.");
  const keys = new Set(); const owners = new Set([GUEST_OWNER_ID]);
  for (const identity of envelope.identities) {
    if (!identity || typeof identity.key !== "string" || !accounts.has(identity.key) || keys.has(identity.key) || typeof identity.id !== "string" || !/^account-[a-f0-9]{32}$/.test(identity.id) || owners.has(identity.id)) fail("Invalid or duplicate stable account identity.");
    if (identity.credential !== undefined && !isPasswordRecord(identity.credential)) fail("Malformed password record.");
    keys.add(identity.key); owners.add(identity.id);
  }
  const gardenOwners = new Set();
  for (const garden of envelope.gardens) {
    if (!garden || !owners.has(garden.ownerId) || gardenOwners.has(garden.ownerId) || !Array.isArray(garden.records)) fail("Invalid or duplicate garden owner.");
    gardenOwners.add(garden.ownerId);
    const plants = new Set();
    for (const record of garden.records) {
      if (!record || typeof record.plantId !== "string" || !/^[a-z0-9_-]+$/.test(record.plantId) || plants.has(record.plantId) || !validDate(record.plantingDate) || !validDate(record.harvestDate) || !Number.isInteger(record.daysToHarvest) || record.daysToHarvest < 1 || (record.readHarvestDate !== null && record.readHarvestDate !== record.harvestDate)) fail("Invalid garden reminder.");
      const date = new Date(`${record.plantingDate}T00:00:00Z`); date.setUTCDate(date.getUTCDate() + record.daysToHarvest);
      if (date.toISOString().slice(0,10) !== record.harvestDate) fail("Reminder harvest date does not match its planting date and interval.");
      plants.add(record.plantId);
    }
  }
  return { valid: true, accountCount: accounts.size, identityCount: keys.size, gardenCount: gardenOwners.size, reminderCount: envelope.gardens.reduce((n,g) => n + g.records.length, 0) };
}

/** Atomically stage the validated envelope and completion marker. Source remains intact. */
export async function stageAccountEnvelopeMigration({ db, envelope, localStorageProvider = () => globalThis.localStorage } = {}) {
  if (!db || typeof db.transaction !== "function") throw new TypeError("A valid transactional IndexedDB database is required.");
  const source = localStorageProvider();
  if (!source || typeof source.getItem !== "function") throw new Error("LocalStorage is unavailable; migration was not started.");
  validateAccountEnvelope(envelope);
  const raw = source.getItem("releaf:v1:account-state");
  if (raw === null) throw new Error("The version-3 LocalStorage account envelope is missing.");
  let parsed;
  try { parsed = JSON.parse(raw); } catch { fail("LocalStorage account envelope contains invalid JSON."); }
  if (JSON.stringify(parsed) !== JSON.stringify(envelope)) fail("Provided envelope does not match the current LocalStorage source.");
  return new Promise((resolve,reject) => {
    let tx; let outcome;
    try {
      tx = db.transaction([DOCUMENT_STORE,META_STORE], "readwrite");
      const docs = tx.objectStore(DOCUMENT_STORE); const meta = tx.objectStore(META_STORE);
      const marker = meta.get(ACCOUNT_ENVELOPE_MIGRATION_KEY);
      marker.onsuccess = () => {
        if (marker.result?.completed === true) { outcome = { staged:false, alreadyCompleted:true, sourcePreserved:source.getItem("releaf:v1:account-state") === raw }; return; }
        const existing = docs.get(ACCOUNT_ENVELOPE_DOCUMENT_KEY);
        existing.onsuccess = () => {
          if (existing.result && JSON.stringify(existing.result.value) !== JSON.stringify(envelope)) { try { tx.abort(); } catch {} return; }
          docs.put({ key:ACCOUNT_ENVELOPE_DOCUMENT_KEY, value:structuredClone(envelope), source:"localstorage-v3", updatedAt:new Date().toISOString() });
          meta.put({ key:ACCOUNT_ENVELOPE_MIGRATION_KEY, completed:true, completedAt:new Date().toISOString(), sourceKey:"releaf:v1:account-state", sourcePreserved:true, accountCount:envelope.accountState.accounts.length, gardenCount:envelope.gardens.length });
          outcome = { staged:true, alreadyCompleted:false, sourcePreserved:true };
        };
      };
      tx.oncomplete = () => resolve(outcome);
      tx.onerror = () => reject(tx.error ?? new Error("Account envelope staging failed."));
      tx.onabort = () => reject(tx.error ?? new Error("Account envelope staging aborted; LocalStorage source remains intact."));
    } catch (error) { try { tx?.abort(); } catch {} reject(error); }
  });
}
