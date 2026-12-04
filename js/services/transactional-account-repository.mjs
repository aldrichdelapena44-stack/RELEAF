/**
 * RELEAF FA-PH6.2.2-C1 — asynchronous transactional account repository.
 * Additive adapter: it does not change the active runtime or remove legacy data.
 * All mutators must be synchronous so IndexedDB transactions stay active.
 */
import { validateAccountEnvelope, ACCOUNT_ENVELOPE_DOCUMENT_KEY } from "../core/account-envelope-migration.mjs";

export const ACCOUNT_REPOSITORY_DOCUMENT_KEY = ACCOUNT_ENVELOPE_DOCUMENT_KEY;

const clone = value => structuredClone(value);

export function createTransactionalAccountRepository({ store } = {}) {
  if (!store || typeof store.get !== "function" || typeof store.put !== "function" || typeof store.update !== "function") {
    throw new TypeError("A transactional document store with get, put and update is required.");
  }

  async function read() {
    const envelope = await store.get(ACCOUNT_REPOSITORY_DOCUMENT_KEY);
    if (envelope === null) return null;
    validateAccountEnvelope(envelope);
    return clone(envelope);
  }

  async function initialize(envelope) {
    validateAccountEnvelope(envelope);
    const candidate = clone(envelope);
    return store.update(ACCOUNT_REPOSITORY_DOCUMENT_KEY, current => {
      if (current !== null) {
        validateAccountEnvelope(current);
        if (JSON.stringify(current) !== JSON.stringify(candidate)) {
          throw new Error("Transactional account repository already contains different data.");
        }
        return current;
      }
      return candidate;
    });
  }

  async function update(mutator) {
    if (typeof mutator !== "function") throw new TypeError("Account repository mutator must be a function.");
    return store.update(ACCOUNT_REPOSITORY_DOCUMENT_KEY, current => {
      if (current === null) throw new Error("Transactional account repository is not initialized.");
      validateAccountEnvelope(current);
      const next = mutator(clone(current));
      if (next && typeof next.then === "function") {
        throw new TypeError("Account repository mutator must be synchronous; perform crypto/network work before the transaction.");
      }
      if (next === undefined || next === null) throw new TypeError("Account repository mutator must return a complete account envelope.");
      validateAccountEnvelope(next);
      return clone(next);
    });
  }

  return Object.freeze({
    read,
    initialize,
    update,
    close() { store.close?.(); }
  });
}
