/**
 * RELEAF - Shared Garden Runtime
 */

import {
    createStorage
} from "../core/storage.mjs";

import {
    createPersistentAccountService
} from "./persistent-accounts.mjs";

import {
    createReminderService
} from "./reminder-service.mjs";

import {
    createHarvestService
} from "./harvest-service.mjs";

import {
    plants
} from "../../data/plants.js";

import {
    harvestData
} from "../../data/harvest_data.js";

let storage = null;

export const ACCOUNT_DATA_EVENT = "releaf:account-data";

export function notifyAccountDataChange(source = "local") {
    if (typeof globalThis.dispatchEvent === "function" &&
        typeof globalThis.CustomEvent === "function") {
        globalThis.dispatchEvent(new CustomEvent(ACCOUNT_DATA_EVENT, {
            detail: { source }
        }));
    }
}

function getStorage() {
    if (!storage) {
        storage = createStorage();
    }

    return storage;
}

/*
 * Lazy initialization allows the application to load
 * even when browser storage is unavailable.
 */

const storageAdapter = {
    read(key, fallback = null) {
        return getStorage().read(
            key,
            fallback
        );
    },

    write(key, value) {
        const result = getStorage().write(
            key,
            value
        );
        if (key === "account-state") notifyAccountDataChange();
        return result;
    }
};

export const gardenAccounts =
    createPersistentAccountService(
        storageAdapter
    );

export const gardenReminders =
    createReminderService({
        accounts: gardenAccounts,

        harvestService:
            createHarvestService(harvestData),

        plants
    });
