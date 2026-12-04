/**
 * RELEAF - Local Demonstration Accounts
 *
 * This is not secure authentication.
 * Roles are local interface preferences only.
 */

import { createStorage } from "../core/storage.mjs";
import { validateProfileName } from "../utils/validation.mjs";

export const ACCOUNT_KEY = "account-state";

export const ACCOUNT_ROLES = Object.freeze([
    "user",
    "admin"
]);

function emptyState() {

    return {
        version: 1,
        accounts: [],
        active: null
    };
}

function accountIdentity(name, role) {
    return `${role}:${name.toLowerCase()}`;
}

function validateAccount(name, role) {

    const result = validateProfileName(name);

    if (!result.valid) {
        throw new Error(result.message);
    }

    if (!ACCOUNT_ROLES.includes(role)) {
        throw new Error("Please select a valid account role.");
    }

    return {
        name: result.value,
        role
    };
}

function validateState(state) {

    if (
        !state ||
        state.version !== 1 ||
        !Array.isArray(state.accounts)
    ) {
        throw new Error("Local account data is invalid.");
    }

    const identities = new Set();

    for (const account of state.accounts) {

        const valid = validateAccount(
            account?.name,
            account?.role
        );

        if (valid.name !== account.name) {
            throw new Error("Local account name is invalid.");
        }

        const identity = accountIdentity(
            account.name,
            account.role
        );

        if (identities.has(identity)) {
            throw new Error("Duplicate local account data.");
        }

        identities.add(identity);
    }

    if (state.active !== null) {

        const active = state.active;

        if (active?.kind === "guest") {
            return state;
        }

        if (
            active?.kind !== "account" ||
            typeof active.name !== "string" ||
            !identities.has(
                accountIdentity(active.name, active.role)
            )
        ) {
            throw new Error("Active local account is invalid.");
        }
    }

    return state;
}

function profileFrom(state) {

    if (!state.active) {

        return {
            registered: false,
            name: "",
            role: "user",
            guest: false
        };
    }

    if (state.active.kind === "guest") {

        return {
            registered: true,
            name: "",
            role: "user",
            guest: true
        };
    }

    const account = state.accounts.find(item =>
        accountIdentity(item.name, item.role) ===
        accountIdentity(state.active.name, state.active.role)
    );

    return {
        registered: true,
        name: account.name,
        role: account.role,
        guest: false
    };
}

export function createAccountService(
    storage = createStorage()
) {

    function readState() {

        const saved = storage.read(
            ACCOUNT_KEY,
            null
        );

        return saved === null
            ? emptyState()
            : validateState(saved);
    }

    function saveState(state) {

        validateState(state);

        storage.write(
            ACCOUNT_KEY,
            state
        );

        return profileFrom(state);
    }

    function getProfile() {
        return profileFrom(readState());
    }

    function createAccount(name, role) {

        const account = validateAccount(name, role);
        const state = readState();

        const identity = accountIdentity(
            account.name,
            account.role
        );

        const exists = state.accounts.some(item =>
            accountIdentity(item.name, item.role) === identity
        );

        if (exists) {

            throw new Error(
                "This local account already exists. Please use Login."
            );
        }

        return saveState({
            version: 1,
            accounts: [...state.accounts, account],

            active: {
                kind: "account",
                ...account
            }
        });
    }

    function login(name, role) {

        const requested = validateAccount(name, role);
        const state = readState();

        const identity = accountIdentity(
            requested.name,
            requested.role
        );

        const account = state.accounts.find(item =>
            accountIdentity(item.name, item.role) === identity
        );

        if (!account) {

            throw new Error(
                "No local account matches that name and role."
            );
        }

        return saveState({
            ...state,

            active: {
                kind: "account",
                ...account
            }
        });
    }

    function continueAsGuest() {

        const state = readState();

        return saveState({
            ...state,
            active: {
                kind: "guest"
            }
        });
    }

    function renameAccount(name) {

        const state = readState();

        if (state.active?.kind !== "account") {
            throw new Error(
                "Select a local account before editing your profile."
            );
        }

        const currentIdentity = accountIdentity(
            state.active.name,
            state.active.role
        );

        const currentIndex = state.accounts.findIndex(
            item =>
                accountIdentity(item.name, item.role) ===
                currentIdentity
        );

        if (currentIndex < 0) {
            throw new Error(
                "The active local account could not be found."
            );
        }

        const current = state.accounts[currentIndex];

        const updated = validateAccount(
            name,
            current.role
        );

        const nextIdentity = accountIdentity(
            updated.name,
            updated.role
        );

        const duplicate = state.accounts.some(
            (item, index) =>
                index !== currentIndex &&
                accountIdentity(item.name, item.role) ===
                    nextIdentity
        );

        if (duplicate) {
            throw new Error(
                "Another local account already uses that name and role."
            );
        }

        const accounts = state.accounts.map(
            (item, index) =>
                index === currentIndex
                    ? updated
                    : item
        );

        return saveState({
            ...state,

            accounts,

            active: {
                kind: "account",
                ...updated
            }
        });
    }

    function signOut() {

        const state = readState();

        return saveState({
            ...state,
            active: null
        });
    }

    return Object.freeze({
        getProfile,
        createAccount,
        login,
        continueAsGuest,
        renameAccount,
        signOut
    });
}
