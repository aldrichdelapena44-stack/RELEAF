/**
 * RELEAF FA-PH6.2.2-C2 — asynchronous account workflow adapter.
 * Additive only: callers must explicitly opt in; active runtime is unchanged.
 * Crypto is completed before IndexedDB transactions are opened.
 */
import { createAccountService, ACCOUNT_KEY, ACCOUNT_ROLES } from './account-service.mjs';
import { createPasswordRecord, verifyLocalPassword } from './local-password.mjs';
import { validateProfileName } from '../utils/validation.mjs';

const GUEST_OWNER_ID = 'guest';
const clone = value => structuredClone(value);
const identityKey = account => JSON.stringify([account.role, account.name.trim().toLowerCase()]);

function ownerFor(envelope) {
  const active = envelope.accountState.active;
  if (!active) return null;
  if (active.kind === 'guest') return GUEST_OWNER_ID;
  return envelope.identities.find(item => item.key === identityKey(active))?.id ?? null;
}
function activeProfile(envelope) {
  const adapter = { read: key => key === ACCOUNT_KEY ? clone(envelope.accountState) : null, write() { throw new Error('Read-only profile adapter.'); } };
  return createAccountService(adapter).getProfile();
}
function mutateLegacyState(envelope, method, args) {
  let state = clone(envelope.accountState);
  const adapter = {
    read(key, fallback = null) { return key === ACCOUNT_KEY ? clone(state) : fallback; },
    write(key, value) { if (key !== ACCOUNT_KEY) throw new Error('Unexpected account storage key.'); state = clone(value); }
  };
  const service = createAccountService(adapter);
  if (typeof service[method] !== 'function') throw new Error('Unsupported account operation.');
  service[method](...args);
  return state;
}
function rebuildIdentities(previous, nextState, { newCredential, renamedOwner } = {}) {
  const previousIds = previous.identities.map(item => item.id);
  const renamedKey = renamedOwner && nextState.active?.kind === 'account'
    ? identityKey(nextState.active)
    : null;

  const identities = nextState.accounts.map(account => {
    const key = identityKey(account);
    const isRenamed = Boolean(renamedOwner && key === renamedKey);

    // A rename changes the name-derived key. Recover the prior identity by its
    // stable owner ID so both the ID and its PBKDF2 credential survive.
    const old = previous.identities.find(item => item.key === key)
      ?? (isRenamed ? previous.identities.find(item => item.id === renamedOwner) : undefined);

    const id = isRenamed
      ? renamedOwner
      : old?.id ?? `account-${Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('')}`;

    if (previousIds.includes(id) && !old && !isRenamed) {
      throw new Error('Generated account identity collision. Retry the operation.');
    }

    const credential = newCredential && nextState.active?.kind === 'account' && key === identityKey(nextState.active)
      ? clone(newCredential)
      : old?.credential;

    return { key, id, ...(credential ? { credential: clone(credential) } : {}) };
  });

  return identities;
}

export function createTransactionalAccountService({ repository } = {}) {
  if (!repository || !['read','initialize','update'].every(name => typeof repository[name] === 'function')) {
    throw new TypeError('A validated transactional account repository is required.');
  }

  async function getProfile() {
    const envelope = await repository.read();
    if (!envelope) return { registered: false, name: '', role: 'user', guest: false, accountId: null };
    return { ...activeProfile(envelope), accountId: ownerFor(envelope) };
  }

  async function createAccount(name, role, password) {
    const valid = validateProfileName(name);
    if (!valid.valid) throw new Error(valid.message);
    if (!ACCOUNT_ROLES.includes(role)) throw new Error('Please select a valid account role.');
    const credential = await createPasswordRecord(password);
    await repository.update(current => {
      const state = mutateLegacyState(current, 'createAccount', [valid.value, role]);
      return { ...current, accountState: state, identities: rebuildIdentities(current, state, { newCredential: credential }) };
    });
    return getProfile();
  }

  async function login(name, role, password, { enrollLegacy = false } = {}) {
    const valid = validateProfileName(name);
    if (!valid.valid) throw new Error(valid.message);
    if (!ACCOUNT_ROLES.includes(role)) throw new Error('Please select a valid account role.');
    const snapshot = await repository.read();
    if (!snapshot) throw new Error('No local accounts are available.');
    const key = identityKey({ name: valid.value, role });
    const expected = snapshot.identities.find(item => item.key === key);
    if (!expected) throw new Error('No local account matches that name and role.');
    let credential;
    if (expected.credential) {
      if (enrollLegacy) throw new Error('This account already has a password.');
      if (!await verifyLocalPassword(password, expected.credential)) throw new Error('Incorrect password.');
    } else {
      if (!enrollLegacy) throw new Error('This older local account has no password. Select the one-time password setup option.');
      credential = await createPasswordRecord(password);
    }
    await repository.update(current => {
      const currentIdentity = current.identities.find(item => item.id === expected.id);
      if (!currentIdentity || JSON.stringify(currentIdentity) !== JSON.stringify(expected)) throw new Error('The local account changed during login. Please try again.');
      const state = mutateLegacyState(current, 'login', [valid.value, role]);
      const identities = current.identities.map(item => item.id === expected.id && credential ? { ...item, credential: clone(credential) } : item);
      return { ...current, accountState: state, identities };
    });
    return getProfile();
  }

  async function simpleMutation(method, args = []) {
    await repository.update(current => {
      const previousOwner = ownerFor(current);
      const state = mutateLegacyState(current, method, args);
      const renamedOwner = method === 'renameAccount' ? previousOwner : null;
      const identities = rebuildIdentities(current, state, { renamedOwner });
      const keep = new Set([GUEST_OWNER_ID, ...identities.map(item => item.id)]);
      return { ...current, accountState: state, identities, gardens: current.gardens.filter(g => keep.has(g.ownerId)) };
    });
    return getProfile();
  }

  async function getGarden() {
    const envelope = await repository.read();
    if (!envelope) return { ownerId: null, records: [] };
    const ownerId = ownerFor(envelope);
    return { ownerId, records: clone(envelope.gardens.find(g => g.ownerId === ownerId)?.records ?? []) };
  }

  async function updateGarden(ownerId, updater) {
    if (typeof updater !== 'function') throw new TypeError('Garden updater must be a function.');
    await repository.update(current => {
      if (!ownerId || ownerFor(current) !== ownerId) throw new Error('The active profile has changed. Reopen this page before saving.');
      const existing = current.gardens.find(g => g.ownerId === ownerId);
      const records = updater(clone(existing?.records ?? []));
      if (records && typeof records.then === 'function') throw new TypeError('Garden updater must be synchronous.');
      if (!Array.isArray(records)) throw new TypeError('Invalid garden update.');
      const gardens = current.gardens.filter(g => g.ownerId !== ownerId);
      if (records.length) gardens.push({ ownerId, records: clone(records) });
      return { ...current, gardens };
    });
    return (await getGarden()).records;
  }

  async function resetActive(expectedOwner) {
    await repository.update(current => {
      const ownerId = ownerFor(current);
      if (!ownerId || ownerId !== expectedOwner) throw new Error('The active profile changed. Reopen Profile before resetting.');
      const identities = current.identities.filter(item => item.id !== ownerId);
      const accounts = current.accountState.accounts.filter(account => identityKey(account) !== current.identities.find(item => item.id === ownerId)?.key);
      return { ...current, accountState: { ...current.accountState, accounts, active: null }, identities, gardens: current.gardens.filter(g => g.ownerId !== ownerId) };
    });
    return true;
  }

  return Object.freeze({
    getProfile,
    createAccount,
    login,
    continueAsGuest: () => simpleMutation('continueAsGuest'),
    renameAccount: name => simpleMutation('renameAccount', [name]),
    signOut: () => simpleMutation('signOut'),
    getGarden,
    updateGarden,
    resetActive
  });
}
