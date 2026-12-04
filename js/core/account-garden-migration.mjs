/**
 * RELEAF FA-PH6.2.2-B — atomic normalized account/garden staging.
 * Opt-in migration only: it does NOT switch runtime services or delete legacy data.
 */
import { validateAccountEnvelope, ACCOUNT_ENVELOPE_DOCUMENT_KEY } from './account-envelope-migration.mjs';
import { DOCUMENT_STORE, META_STORE } from './transactional-store.mjs';

export const ACCOUNT_DOCUMENT_PREFIX = 'account:v1:';
export const GARDEN_DOCUMENT_PREFIX = 'garden:v1:';
export const NORMALIZED_MIGRATION_KEY = 'account-garden-v3-to-idb-normalized-v1';

const clone = value => structuredClone(value);
const accountKey = account => JSON.stringify([account.role, account.name.trim().toLowerCase()]);

export function prepareNormalizedAccountGardenDocuments(envelope) {
  const summary = validateAccountEnvelope(envelope);
  const identityByKey = new Map(envelope.identities.map(item => [item.key, item]));
  const documents = [];

  for (const account of envelope.accountState.accounts) {
    const identity = identityByKey.get(accountKey(account));
    if (!identity) throw new Error('Migration rejected: account identity mapping is missing.');
    documents.push({
      key: `${ACCOUNT_DOCUMENT_PREFIX}${identity.id}`,
      value: {
        id: identity.id,
        name: account.name,
        role: account.role,
        credential: identity.credential ? clone(identity.credential) : null
      }
    });
  }

  const owners = new Set([
    'guest',
    ...envelope.identities.map(identity => identity.id),
    ...envelope.gardens.map(garden => garden.ownerId)
  ]);
  const gardensByOwner = new Map(envelope.gardens.map(garden => [garden.ownerId, garden.records]));
  for (const ownerId of owners) {
    documents.push({
      key: `${GARDEN_DOCUMENT_PREFIX}${ownerId}`,
      value: { ownerId, records: clone(gardensByOwner.get(ownerId) ?? []) }
    });
  }

  documents.push({ key: ACCOUNT_ENVELOPE_DOCUMENT_KEY, value: clone(envelope) });
  return { valid: true, summary, documents };
}

/**
 * Atomically stages normalized account/garden documents plus migration marker.
 * Requires the caller to pass the exact current LocalStorage envelope.
 * Legacy source is read-only and never removed by this function.
 */
export async function migrateAccountAndGardenData({ db, envelope, localStorageProvider = () => globalThis.localStorage } = {}) {
  if (!db || typeof db.transaction !== 'function') throw new TypeError('A valid IndexedDB database is required.');
  const source = localStorageProvider();
  if (!source || typeof source.getItem !== 'function') throw new Error('LocalStorage is unavailable; migration was not started.');
  const raw = source.getItem('releaf:v1:account-state');
  if (raw === null) throw new Error('The current version-3 LocalStorage account envelope is missing.');
  let current;
  try { current = JSON.parse(raw); } catch { throw new Error('The LocalStorage account envelope is invalid JSON; source was preserved.'); }
  if (JSON.stringify(current) !== JSON.stringify(envelope)) throw new Error('The supplied envelope is stale or differs from LocalStorage; source was preserved.');

  const prepared = prepareNormalizedAccountGardenDocuments(current);
  return new Promise((resolve, reject) => {
    let tx; let outcome;
    try {
      tx = db.transaction([DOCUMENT_STORE, META_STORE], 'readwrite');
      const docs = tx.objectStore(DOCUMENT_STORE);
      const meta = tx.objectStore(META_STORE);
      const markerRequest = meta.get(NORMALIZED_MIGRATION_KEY);
      markerRequest.onsuccess = () => {
        if (markerRequest.result?.completed === true) {
          outcome = { migrated: false, alreadyCompleted: true, documentCount: prepared.documents.length, sourcePreserved: source.getItem('releaf:v1:account-state') === raw };
          return;
        }
        let pending = prepared.documents.length;
        let conflict = false;
        const putAll = () => {
          if (conflict) return;
          for (const item of prepared.documents) {
            docs.put({ key: item.key, value: clone(item.value), source: 'localstorage-v3-normalized', updatedAt: new Date().toISOString() });
          }
          meta.put({
            key: NORMALIZED_MIGRATION_KEY,
            completed: true,
            completedAt: new Date().toISOString(),
            documentCount: prepared.documents.length,
            accountCount: prepared.summary.accountCount,
            gardenCount: prepared.summary.gardenCount,
            reminderCount: prepared.summary.reminderCount,
            sourcePreserved: true
          });
          outcome = { migrated: true, alreadyCompleted: false, documentCount: prepared.documents.length, summary: prepared.summary, sourcePreserved: true };
        };
        if (!pending) { putAll(); return; }
        for (const item of prepared.documents) {
          const request = docs.get(item.key);
          request.onsuccess = () => {
            if (request.result && JSON.stringify(request.result.value) !== JSON.stringify(item.value)) {
              conflict = true;
              try { tx.abort(); } catch { /* transaction already finished */ }
              return;
            }
            pending -= 1;
            if (pending === 0) putAll();
          };
        }
      };
      tx.oncomplete = () => resolve(outcome);
      tx.onerror = () => reject(tx.error ?? new Error('Account/garden migration transaction failed.'));
      tx.onabort = () => reject(tx.error ?? new Error('Account/garden migration aborted; legacy source remains intact.'));
    } catch (error) { try { tx?.abort(); } catch { /* already finished */ } reject(error); }
  });
}
