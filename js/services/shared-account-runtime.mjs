/** Shared-account bridge. Existing local accounts remain the offline source. */
import { createStorage } from "../core/storage.mjs";
import { validateProfileName } from "../utils/validation.mjs";
import { createPersistentAccountService } from "./persistent-accounts.mjs";
import { createReminderService } from "./reminder-service.mjs";
import { createHarvestService } from "./harvest-service.mjs";
import { gardenAccounts, ACCOUNT_DATA_EVENT, notifyAccountDataChange } from "./garden-runtime.mjs";
import { createSyncEngine } from "./sync-engine.mjs";
import { plants } from "../../data/plants.js";
import { harvestData } from "../../data/harvest_data.js";
import { getFirebaseSharedAuth } from "./firebase-shared-auth.mjs";

const STORAGE_KEY = "account-state";
const JOURNAL_DB = "releaf-shared-sync";
const JOURNAL_STORE = "owners";
const clone = value => structuredClone(value);
const canonical = value => value === null || typeof value !== "object"
    ? JSON.stringify(value)
    : Array.isArray(value) ? `[${value.map(canonical).join(",")}]`
        : `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
const same = (left, right) => canonical(left) === canonical(right);
const recordKey = record => `${record.entity}:${record.id}`;
const identityKey = account => JSON.stringify([account.role, account.name.trim().toLowerCase()]);

function activeSnapshot(accounts = gardenAccounts) {
    const profile = accounts.getProfile();
    if (!profile.registered || profile.guest || !profile.accountId) {
        return { ownerId: null, records: [] };
    }
    const garden = accounts.getGarden();
    if (garden.ownerId !== profile.accountId) throw new Error("The active local profile changed. Reopen Profile.");
    return {
        ownerId: profile.accountId,
        records: [
            { entity: "profile", id: "profile", value: { name: profile.name } },
            ...garden.records.map(value => ({ entity: "reminder", id: value.plantId, value }))
        ]
    };
}

/** Validate a candidate fully, then commit its profile and reminders in one write. */
export function applySharedChanges(changes, expectedOwnerId, storage = createStorage()) {
    if (!Array.isArray(changes)) throw new TypeError("Invalid shared changes.");
    const before = storage.read(STORAGE_KEY, null);
    if (before?.version !== 3) throw new Error("Reopen your local profile before syncing.");
    const candidate = clone(before);
    const memory = {
        read(key, fallback = null) { return key === STORAGE_KEY ? clone(candidate) : fallback; },
        write() { throw new Error("A local migration is required before syncing."); }
    };
    const accounts = createPersistentAccountService(memory);
    const snapshot = activeSnapshot(accounts);
    if (!expectedOwnerId || snapshot.ownerId !== expectedOwnerId) {
        throw new Error("The active local profile changed. Shared changes were not applied.");
    }
    const current = new Map(snapshot.records.map(record => [recordKey(record), record.value]));
    const seen = new Set();
    let name = accounts.getProfile().name;
    let records = accounts.getGarden().records;

    for (const change of changes) {
        if (!change || typeof change.deleted !== "boolean") throw new Error("Invalid shared change.");
        const key = recordKey(change);
        if (seen.has(key)) throw new Error("Duplicate shared changes.");
        seen.add(key);
        if (Object.hasOwn(change, "expectedValue") &&
            !same(current.get(key) ?? null, change.expectedValue ?? null)) {
            throw new Error("Your local garden changed while syncing. Sync again to keep those edits.");
        }
        if (change.entity === "profile" && change.id === "profile") {
            if (change.deleted || !change.value || Object.keys(change.value).join() !== "name") {
                throw new Error("Invalid shared profile.");
            }
            const result = validateProfileName(change.value.name);
            if (!result.valid || result.value !== change.value.name || result.value.length > 100) {
                throw new Error("The shared profile name is not supported by this local profile.");
            }
            name = result.value;
        } else if (change.entity === "reminder" && typeof change.id === "string") {
            if (!plants.some(plant => plant.id === change.id)) throw new Error("Unknown shared plant reminder.");
            if (!change.deleted) {
                const value = change.value;
                const fields = ["daysToHarvest", "harvestDate", "plantId", "plantingDate", "readHarvestDate"];
                if (!value || !same(Object.keys(value).sort(), fields) || value.plantId !== change.id) {
                    throw new Error("Invalid shared garden reminder.");
                }
            } else if (change.value !== null) {
                throw new Error("Invalid shared deletion.");
            }
            records = records.filter(record => record.plantId !== change.id);
            if (!change.deleted) records.push(clone(change.value));
        } else {
            throw new Error("Unsupported shared record.");
        }
    }

    const oldActive = candidate.accountState.active;
    const oldKey = identityKey(oldActive);
    const newActive = { ...oldActive, name };
    const nextKey = identityKey(newActive);
    if (nextKey !== oldKey && candidate.identities.some(item => item.key === nextKey)) {
        throw new Error("Another local profile already uses the shared name. Rename that profile or keep this device's name.");
    }
    candidate.accountState.active = newActive;
    candidate.accountState.accounts = candidate.accountState.accounts.map(account =>
        identityKey(account) === oldKey ? { ...account, name } : account);
    candidate.identities = candidate.identities.map(identity =>
        identity.id === expectedOwnerId ? { ...identity, key: nextKey } : identity);
    candidate.gardens = candidate.gardens.filter(garden => garden.ownerId !== expectedOwnerId);
    if (records.length) candidate.gardens.push({ ownerId: expectedOwnerId, records });

    // Both validators inspect the same candidate before any persistent write.
    const checkedAccounts = createPersistentAccountService(memory);
    const checkedReminders = createReminderService({
        accounts: checkedAccounts,
        harvestService: createHarvestService(harvestData),
        plants
    });
    if (checkedAccounts.getProfile().accountId !== expectedOwnerId) throw new Error("Local identity mismatch.");
    checkedReminders.snapshot();
    if (!same(storage.read(STORAGE_KEY, null), before)) {
        throw new Error("Your local data changed in another tab. Sync again.");
    }
    if (same(candidate, before)) return;
    storage.write(STORAGE_KEY, candidate);
    notifyAccountDataChange("shared");
}

export function createSyncJournal(getIndexedDB = () => globalThis.indexedDB) {
    let connection;
    function open() {
        if (connection) return connection;
        connection = new Promise((resolve, reject) => {
            let request;
            let rejected = false;
            try {
                const indexedDB = getIndexedDB();
                if (!indexedDB) throw new Error("Shared synchronization needs browser storage.");
                request = indexedDB.open(JOURNAL_DB, 1);
            } catch (error) { reject(error); return; }
            request.onupgradeneeded = () => {
                if (!request.result.objectStoreNames.contains(JOURNAL_STORE)) {
                    request.result.createObjectStore(JOURNAL_STORE, { keyPath: "ownerId" });
                }
            };
            request.onerror = () => { rejected = true; reject(request.error ?? new Error("Unable to open sync storage.")); };
            request.onblocked = () => { rejected = true; reject(new Error("Close other RELEAF tabs to prepare shared synchronization.")); };
            request.onsuccess = () => {
                const db = request.result;
                if (rejected) { db.close(); return; }
                db.onversionchange = () => { db.close(); connection = null; };
                resolve(db);
            };
        }).catch(error => { connection = null; throw error; });
        return connection;
    }
    async function transact(ownerId, write, value, remove = false) {
        if (typeof ownerId !== "string" || !/^account-[a-zA-Z0-9_-]+$/.test(ownerId)) {
            throw new Error("Select a local account before syncing.");
        }
        const db = await open();
        return new Promise((resolve, reject) => {
            let tx;
            let result;
            try {
                tx = db.transaction(JOURNAL_STORE, write ? "readwrite" : "readonly");
                const store = tx.objectStore(JOURNAL_STORE);
                const request = write
                    ? remove ? store.delete(ownerId) : store.put({ ownerId, state: clone(value) })
                    : store.get(ownerId);
                request.onsuccess = () => { result = write ? undefined : clone(request.result?.state ?? null); };
                tx.oncomplete = () => resolve(result);
                tx.onerror = () => reject(tx.error ?? new Error("Unable to save sync state."));
                tx.onabort = () => reject(tx.error ?? new Error("Sync storage write was cancelled."));
            } catch (error) {
                try { tx?.abort(); } catch { /* Already closed. */ }
                reject(error);
            }
        });
    }
    return {
        read: ownerId => transact(ownerId, false),
        write: (ownerId, value) => transact(ownerId, true, value),
        remove: ownerId => transact(ownerId, true, undefined, true)
    };
}

let csrfToken = null;
let currentSession = null;
let available = null;
let epoch = 0;
let busy = false;
let errorMessage = "";
let notice = "";
let lastStatus = { linked: false, enabled: false, pending: 0, conflicts: [] };
let started = false;
let scheduled;
let observedOwner;
const requests = new Set();
const listeners = new Set();

function publish() { for (const listener of listeners) { try { listener(); } catch { /* A detached view must not interrupt syncing. */ } } }
function owner() { try { return activeSnapshot().ownerId; } catch { return null; } }
function eligible() { if (!owner()) throw new Error("Choose a local account before connecting a shared account."); }
function changedDuring(expectedEpoch, expectedOwner) {
    if (epoch !== expectedEpoch || owner() !== expectedOwner) throw new Error("The local profile changed. Reopen Shared account.");
}
function forgetSession() { csrfToken = null; currentSession = null; }
function checkSession(data) {
    if (!data || typeof data.serverInstanceId !== "string" ||
        (data.user !== null && (!data.user || typeof data.user.id !== "string" || typeof data.user.username !== "string")) ||
        (data.user && typeof data.csrfToken !== "string")) {
        throw new Error("The shared account service returned an invalid response.");
    }
    return data;
}
async function request(path, { method = "GET", body, csrf = false, binding, bearerToken } = {}) {
    const controller = new AbortController();
    const expectedEpoch = epoch;
    const expectedOwner = owner();
    const timer = setTimeout(() => controller.abort(), 12000);
    requests.add(controller);
    try {
        const headers = { Accept: "application/json" };
        if (path === "/sync") {
            if (!binding || typeof binding.userId !== "string" || typeof binding.serverInstanceId !== "string" ||
                !Number.isSafeInteger(binding.minCursor) || binding.minCursor < 0) {
                throw new Error("Shared synchronization identity is missing. Reopen Profile and sign in again.");
            }
            headers["X-Releaf-User"] = binding.userId;
            headers["X-Releaf-Instance"] = binding.serverInstanceId;
            headers["X-Releaf-Min-Cursor"] = String(binding.minCursor);
        }
        if (body !== undefined) headers["Content-Type"] = "application/json";
        if (typeof bearerToken === "string" && bearerToken) headers.Authorization = `Bearer ${bearerToken}`;
        if (csrf) {
            if (!csrfToken) throw new Error("Sign in to your shared account before syncing.");
            headers["X-CSRF-Token"] = csrfToken;
        }
        const response = await fetch(`/api/v1${path}`, {
            method, credentials: "same-origin", cache: "no-store", headers,
            ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
            signal: controller.signal
        });
        const data = await response.json().catch(() => null);
        changedDuring(expectedEpoch, expectedOwner);
        if (!response.ok) {
            if (response.status === 401) forgetSession();
            throw new Error(data?.error?.message ?? "Shared accounts are unavailable here. Your local profile still works.");
        }
        if (!data || typeof data !== "object") throw new Error("Shared accounts are unavailable here. Your local profile still works.");
        available = true;
        return data;
    } catch (error) {
        if (error?.name === "AbortError") throw new Error("Shared account request stopped. Check the connection and try again.");
        if (error instanceof TypeError) throw new Error("Cannot reach shared accounts. Your local changes remain on this device.");
        throw error;
    } finally {
        clearTimeout(timer);
        requests.delete(controller);
    }
}
async function session() {
    const expectedEpoch = epoch;
    const expectedOwner = owner();
    let data = checkSession(await request("/auth/session"));

    // The D1 cookie expires after one hour. If Firebase still has a verified
    // user persisted in this browser, exchange a fresh ID token for a new
    // short-lived D1 session. The D1 username is retained in Firebase displayName
    // only after the Worker has confirmed the UID-to-username mapping.
    if (!data.user) {
        const firebaseAuth = await getFirebaseSharedAuth();
        const firebaseUser = await firebaseAuth.currentUser();
        const rememberedUsername = typeof firebaseUser?.displayName === "string"
            ? firebaseUser.displayName.trim().toLowerCase()
            : "";

        if (firebaseUser?.emailVerified &&
            /^[a-z0-9][a-z0-9_-]{2,31}$/.test(rememberedUsername)) {
            const idToken = await firebaseAuth.getIdToken(firebaseUser);
            data = checkSession(await request("/auth/firebase-session", {
                method: "POST",
                body: { username: rememberedUsername },
                bearerToken: idToken
            }));
            if (data.user) {
                await firebaseAuth.updateDisplayName(firebaseUser, data.user.username);
            }
        }
    }

    changedDuring(expectedEpoch, expectedOwner);
    csrfToken = data.csrfToken;
    currentSession = { user: data.user, serverInstanceId: data.serverInstanceId };
    return data;
}
const api = {
    session,
    pull: binding => request("/sync", { binding }),
    push: (operations, binding) => request("/sync", { method: "POST", body: { operations }, csrf: true, binding })
};
const journal = createSyncJournal();
function withOwnerLock(ownerId, callback) {
    if (!globalThis.navigator?.locks?.request) throw new Error("Shared synchronization is unavailable in this browser. Your local profile still works.");
    return navigator.locks.request(`releaf:shared-sync:${ownerId}`, { mode: "exclusive" }, callback);
}
const engine = createSyncEngine({
    store: journal, api,
    local: { snapshot: activeSnapshot, apply: applySharedChanges },
    idFactory: () => crypto.randomUUID(),
    withLock: withOwnerLock
});

export async function purgeSharedJournal(ownerId) {
    if (ownerId === "guest") return;
    if (typeof ownerId !== "string" || !/^account-[a-zA-Z0-9_-]+$/.test(ownerId)) {
        throw new Error("Invalid local profile for sync cleanup.");
    }
    if (!globalThis.navigator?.locks?.request) {
        if (await journal.read(ownerId) === null) return;
        throw new Error("Sync history remains on this device. Use a browser with shared synchronization support to finish cleanup.");
    }
    // resetActive has already invalidated in-flight work. Waiting for its lock
    // prevents a finishing operation from recreating this owner's journal.
    await withOwnerLock(ownerId, () => journal.remove(ownerId));
    publish();
}

async function updateStatus() {
    const expectedEpoch = epoch;
    const expectedOwner = owner();
    const next = await engine.getStatus();
    changedDuring(expectedEpoch, expectedOwner);
    lastStatus = next;
    return lastStatus;
}
async function run(action, successMessage = "") {
    if (busy) throw new Error("Wait for the current shared account action to finish.");
    eligible();
    const expectedEpoch = epoch;
    const expectedOwner = owner();
    busy = true;
    errorMessage = "";
    notice = "";
    publish();
    try {
        const result = await action();
        changedDuring(expectedEpoch, expectedOwner);
        await updateStatus();
        notice = successMessage;
        return result;
    } catch (error) {
        if (epoch === expectedEpoch && owner() === expectedOwner) {
            errorMessage = error instanceof Error ? error.message : "Unable to complete shared account action.";
            try { await updateStatus(); } catch { /* Preserve the primary error. */ }
        }
        throw error;
    } finally {
        busy = false;
        publish();
        if (epoch !== expectedEpoch) scheduleSync();
    }
}
function scheduleSync() {
    clearTimeout(scheduled);
    scheduled = setTimeout(async () => {
        if (busy || globalThis.navigator?.onLine === false || globalThis.document?.hidden) return;
        try {
            const state = await updateStatus();
            if (!state.linked || !state.enabled || !owner()) { publish(); return; }
            await run(() => engine.sync());
        } catch { /* Status retains the error; retry only on a later user/network/data event. */ }
    }, 450);
}

export function initializeSharedAccounts() {
    if (started || typeof window === "undefined") return;
    started = true;
    observedOwner = owner();
    const accountChanged = event => {
        const nextOwner = owner();
        if (nextOwner !== observedOwner) {
            observedOwner = nextOwner;
            epoch += 1;
            for (const controller of requests) controller.abort();
            forgetSession();
            errorMessage = "";
            notice = "";
            lastStatus = { linked: false, enabled: false, pending: 0, conflicts: [] };
        }
        if (event?.detail?.source !== "shared") scheduleSync();
        publish();
    };
    window.addEventListener(ACCOUNT_DATA_EVENT, accountChanged);
    window.addEventListener("storage", event => {
        if (event.key === "releaf:v1:account-state" || event.key === null) accountChanged();
    });
    window.addEventListener("online", scheduleSync);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) scheduleSync(); });
    window.addEventListener("focus", scheduleSync);
    scheduleSync();
}

export const sharedAccounts = Object.freeze({
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    state() {
        return clone({
            available, busy, error: errorMessage, notice,
            session: currentSession, sync: lastStatus,
            ownerId: owner(),
            eligible: Boolean(owner())
        });
    },
    async refresh() {
        initializeSharedAccounts();
        return run(async () => {
            try { await session(); }
            catch (error) { available = false; forgetSession(); throw error; }
        });
    },
    async authenticate(mode, username, email, password) {
        if (!["register", "login"].includes(mode)) throw new Error("Invalid account action.");
        return run(async () => {
            const firebaseAuth = await getFirebaseSharedAuth();

            if (mode === "register") {
                await firebaseAuth.register({ email, password, username });
                forgetSession();
                return;
            }

            const identity = await firebaseAuth.signIn({ email, password });
            const data = checkSession(await request("/auth/firebase-session", {
                method: "POST",
                body: { username },
                bearerToken: identity.idToken
            }));

            csrfToken = data.csrfToken;
            currentSession = { user: data.user, serverInstanceId: data.serverInstanceId };
            await firebaseAuth.updateDisplayName(identity.user, data.user.username);
        }, mode === "register"
            ? "Verification email sent. Verify your email address, then return and sign in to connect your shared account."
            : "Shared account signed in. Link this local garden when you are ready to sync.");
    },
    link() {
        return run(async () => {
            const authenticated = await session();
            if (!authenticated.user) throw new Error("Sign in to a shared account first.");
            return engine.link(authenticated);
        }, "This local garden is linked. Review any differences below.");
    },
    sync() { return run(() => engine.sync(), "Synchronization checked. Review any remaining differences below."); },
    resolve(key, choice) { return run(() => engine.resolveConflict(key, choice), "Your choice was saved. Sync now to check the shared garden."); },
    disconnect() { return run(() => engine.disconnect(), "Synchronization paused. Your local garden is available on this device."); },
    signOut() {
        return run(async () => {
            if ((await engine.getStatus()).linked) await engine.disconnect();
            await session();
            const firebaseAuth = await getFirebaseSharedAuth();
            // Clear Firebase persistence before ending the D1 cookie session so
            // an automatic renewal cannot immediately sign the user back in.
            await firebaseAuth.signOut();
            if (currentSession?.user) {
                await request("/auth/logout", { method: "POST", body: {}, csrf: true });
            }
            forgetSession();
        }, "Shared account signed out. Your local profile remains available.");
    }
});
