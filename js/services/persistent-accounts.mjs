/**
 * RELEAF - Persistent Local Account Identity
 *
 * Preserve the existing account service through a
 * versioned storage adapter.
 */

import {
    createAccountService,
    ACCOUNT_KEY
} from "./account-service.mjs";

import {
    addCalendarDays
} from "./harvest-service.mjs";

import { validateProfileName } from "../utils/validation.mjs";
import { ACCOUNT_ROLES } from "./account-service.mjs";
import {
    createPasswordRecord, isPasswordRecord, verifyLocalPassword
} from "./local-password.mjs";

export const ACCOUNT_STORAGE_VERSION = 3;
export const GUEST_OWNER_ID = "guest";

const clone = value => structuredClone(value);

function invalidState() {
    return new Error(
        "Local account data is invalid. Existing data has not been overwritten."
    );
}

function identityKey(account) {
    return JSON.stringify([
        account.role,
        account.name.trim().toLowerCase()
    ]);
}

function createId() {
    const bytes = new Uint8Array(16);

    globalThis.crypto.getRandomValues(bytes);

    return "account-" + Array.from(
        bytes,
        byte => byte.toString(16).padStart(2, "0")
    ).join("");
}

function emptyLegacyState() {
    return {
        version: 1,
        accounts: [],
        active: null
    };
}

function validateLegacyState(state) {
    if (
        !state ||
        state.version !== 1 ||
        !Array.isArray(state.accounts)
    ) {
        throw invalidState();
    }

    const keys = new Set();

    for (const account of state.accounts) {
        if (
            !account ||
            typeof account.name !== "string" ||
            !account.name.trim() ||
            !["user", "admin"].includes(account.role)
        ) {
            throw invalidState();
        }

        const key = identityKey(account);

        if (keys.has(key)) {
            throw invalidState();
        }

        keys.add(key);
    }

    if (state.active !== null) {
        if (!state.active) {
            throw invalidState();
        }

        if (state.active.kind === "account") {
            if (
                typeof state.active.name !== "string" ||
                !keys.has(identityKey(state.active))
            ) {
                throw invalidState();
            }

        } else if (state.active.kind !== "guest") {
            throw invalidState();
        }
    }

    return state;
}

function validateReminder(record) {
    if (
        !record ||
        typeof record.plantId !== "string" ||
        !/^[a-z0-9_-]+$/.test(record.plantId) ||
        !Number.isInteger(record.daysToHarvest) ||
        record.daysToHarvest <= 0
    ) {
        throw invalidState();
    }

    if (
        addCalendarDays(
            record.plantingDate,
            record.daysToHarvest
        ) !== record.harvestDate
    ) {
        throw invalidState();
    }

    if (
        record.readHarvestDate !== null &&
        record.readHarvestDate !== record.harvestDate
    ) {
        throw invalidState();
    }
}

function validateEnvelope(envelope) {
    if (
        !envelope ||
        envelope.version !== ACCOUNT_STORAGE_VERSION ||
        !Array.isArray(envelope.identities) ||
        !Array.isArray(envelope.gardens)
    ) {
        throw invalidState();
    }

    validateLegacyState(envelope.accountState);

    const accountKeys = new Set(
        envelope.accountState.accounts.map(identityKey)
    );

    const identityKeys = new Set();
    const ownerIds = new Set();

    for (const record of envelope.identities) {
        if (
            !record ||
            !accountKeys.has(record.key) ||
            identityKeys.has(record.key) ||
            typeof record.id !== "string" ||
            !record.id.startsWith("account-") ||
            ownerIds.has(record.id) ||
            (record.credential !== undefined && !isPasswordRecord(record.credential))
        ) {
            throw invalidState();
        }

        identityKeys.add(record.key);
        ownerIds.add(record.id);
    }

    if (identityKeys.size !== accountKeys.size) {
        throw invalidState();
    }

    ownerIds.add(GUEST_OWNER_ID);

    const seenGardens = new Set();

    for (const garden of envelope.gardens) {
        if (
            !garden ||
            !ownerIds.has(garden.ownerId) ||
            seenGardens.has(garden.ownerId) ||
            !Array.isArray(garden.records)
        ) {
            throw invalidState();
        }

        seenGardens.add(garden.ownerId);

        const plantIds = new Set();

        for (const reminder of garden.records) {
            validateReminder(reminder);

            if (plantIds.has(reminder.plantId)) {
                throw invalidState();
            }

            plantIds.add(reminder.plantId);
        }
    }

    return envelope;
}

function activeOwner(envelope) {
    const active = envelope.accountState.active;

    if (!active) {
        return null;
    }

    if (active.kind === "guest") {
        return GUEST_OWNER_ID;
    }

    return envelope.identities.find(
        item => item.key === identityKey(active)
    )?.id ?? null;
}

export function createPersistentAccountService(
    storage,
    { idFactory = createId } = {}
) {
    function allocateId(existing) {
        const id = idFactory();

        if (
            typeof id !== "string" ||
            !id.startsWith("account-") ||
            existing.includes(id)
        ) {
            throw new Error(
                "Unable to allocate a unique local account identity."
            );
        }

        return id;
    }

    function persist(envelope) {
        validateEnvelope(envelope);

        storage.write(
            ACCOUNT_KEY,
            clone(envelope)
        );

        return envelope;
    }

    function load() {
        const stored = storage.read(
            ACCOUNT_KEY,
            null
        );

        if (stored?.version === ACCOUNT_STORAGE_VERSION) {
            return validateEnvelope(
                clone(stored)
            );
        }

        // Preserve stable identity IDs, reminders and media ownership from v2.
        if (stored?.version === 2) {
            return persist({ ...clone(stored), version: ACCOUNT_STORAGE_VERSION });
        }

        const legacy = stored === null
            ? emptyLegacyState()
            : validateLegacyState(stored);

        const identities = [];

        for (const account of legacy.accounts) {
            identities.push({
                key: identityKey(account),

                id: allocateId(
                    identities.map(item => item.id)
                )
            });
        }

        const envelope = {
            version: ACCOUNT_STORAGE_VERSION,
            accountState: clone(legacy),
            identities,
            gardens: []
        };

        // Migrate existing accounts, but do not create
        // storage merely because a new visitor browses.

        if (stored !== null) {
            persist(envelope);
        }

        return envelope;
    }

    function perform(method, args = [], { credential, expectedIdentity } = {}) {
        const envelope = load();

        // Crypto is asynchronous; do not commit if the identity was changed
        // or removed while verification was running.
        if (method === "login") {
            const current = envelope.identities.find(item => item.key === expectedIdentity?.key);
            if (!current || JSON.stringify(current) !== JSON.stringify(expectedIdentity)) {
                throw new Error("The local account changed. Please try again.");
            }
        }

        let state = clone(
            envelope.accountState
        );

        let changed = false;

        /*
         * The existing account service still sees the
         * original version 1 account-state format.
         */

        const adapter = {
            read(key, fallback = null) {
                if (key !== ACCOUNT_KEY) {
                    return storage.read(key, fallback);
                }

                return clone(state);
            },

            write(key, value) {
                if (key !== ACCOUNT_KEY) {
                    throw new Error(
                        "Unexpected account storage key."
                    );
                }

                state = clone(value);
                changed = true;
            }
        };

        const legacy = createAccountService(adapter);

        if (typeof legacy[method] !== "function") {
            throw new Error(
                "Unsupported local account operation."
            );
        }

        legacy[method](...args);

        validateLegacyState(state);

        if (changed) {
            const previousIds = envelope.identities.map(
                item => item.id
            );

            const renamedOwner = method === "renameAccount"
                ? activeOwner(envelope)
                : null;

            const renamedKey =
                renamedOwner && state.active?.kind === "account"
                    ? identityKey(state.active)
                    : null;

            const identities = [];

            for (const account of state.accounts) {
                const key = identityKey(account);

                const existing = envelope.identities.find(
                    item => item.key === key
                );

                const id = key === renamedKey
                    ? renamedOwner
                    : existing?.id ?? allocateId([
                        ...previousIds,
                        ...identities.map(item => item.id)
                    ]);

                const previous = envelope.identities.find(item => item.id === id);
                const setsCredential =
                    (method === "createAccount" && key === identityKey(state.active)) ||
                    (method === "login" && id === expectedIdentity?.id && credential !== undefined);
                const nextCredential = setsCredential ? credential : previous?.credential;

                identities.push({ key, id, ...(nextCredential ? { credential: nextCredential } : {}) });
            }

            envelope.accountState = state;
            envelope.identities = identities;

            const retainedOwners = new Set([
                GUEST_OWNER_ID,
                ...identities.map(item => item.id)
            ]);

            envelope.gardens = envelope.gardens.filter(
                garden => retainedOwners.has(garden.ownerId)
            );

            persist(envelope);
        }

        return {
            ...legacy.getProfile(),

            accountId: activeOwner(envelope)
        };
    }

    function getProfile() {
        return perform("getProfile");
    }

    function getGarden() {
        const envelope = load();

        const ownerId = activeOwner(envelope);

        const garden = envelope.gardens.find(
            item => item.ownerId === ownerId
        );

        return {
            ownerId,

            records: clone(
                garden?.records ?? []
            )
        };
    }

    function updateGarden(ownerId, updater) {
        const envelope = load();

        if (
            !ownerId ||
            activeOwner(envelope) !== ownerId
        ) {
            throw new Error(
                "The active profile has changed. Reopen this page before saving."
            );
        }

        const existing = envelope.gardens.find(
            item => item.ownerId === ownerId
        );

        const records = updater(
            clone(existing?.records ?? [])
        );

        if (!Array.isArray(records)) {
            throw new TypeError(
                "Invalid garden update."
            );
        }

        envelope.gardens = envelope.gardens.filter(
            item => item.ownerId !== ownerId
        );

        if (records.length) {
            envelope.gardens.push({
                ownerId,
                records
            });
        }

        persist(envelope);

        return clone(records);
    }

    function resetActive(expectedOwner) {
        const envelope = load();

        const ownerId = activeOwner(envelope);

        if (!ownerId || ownerId !== expectedOwner) {
            throw new Error(
                "The active profile changed. Reopen Profile before resetting."
            );
        }

        envelope.gardens = envelope.gardens.filter(
            garden => garden.ownerId !== ownerId
        );

        if (ownerId !== GUEST_OWNER_ID) {
            const identity = envelope.identities.find(
                item => item.id === ownerId
            );

            envelope.accountState.accounts =
                envelope.accountState.accounts.filter(
                    account =>
                        identityKey(account) !== identity.key
                );

            envelope.identities =
                envelope.identities.filter(
                    item => item.id !== ownerId
                );
        }

        envelope.accountState.active = null;

        persist(envelope);

        return true;
    }

    return Object.freeze({
        getProfile,

        async createAccount(name, role, password) {
            const credential = await createPasswordRecord(password);
            return perform("createAccount", [name, role], { credential });
        },

        async login(name, role, password, { enrollLegacy = false } = {}) {
            const result = validateProfileName(name);
            if (!result.valid) throw new Error(result.message);
            if (!ACCOUNT_ROLES.includes(role)) throw new Error("Please select a valid account role.");

            const expectedIdentity = load().identities.find(
                item => item.key === identityKey({ name: result.value, role })
            );
            if (!expectedIdentity) throw new Error("No local account matches that name and role.");

            let credential;
            if (expectedIdentity.credential) {
                if (enrollLegacy) throw new Error("This account already has a password. Uncheck the older-account setup option.");
                if (!await verifyLocalPassword(password, expectedIdentity.credential)) {
                    throw new Error("Incorrect password.");
                }
            } else {
                if (!enrollLegacy) throw new Error("This older local account has no password. Select the one-time password setup option below.");
                credential = await createPasswordRecord(password);
            }

            return perform("login", [result.value, role], { credential, expectedIdentity });
        },

        continueAsGuest() {
            return perform(
                "continueAsGuest"
            );
        },

        renameAccount(name) {
            return perform(
                "renameAccount",
                [name]
            );
        },

        signOut() {
            return perform("signOut");
        },

        getGarden,
        updateGarden,
        resetActive
    });
}
