import test from "node:test";
import assert from "node:assert/strict";

import {
    createAccountService,
    ACCOUNT_KEY
} from "../js/services/account-service.mjs";

function memoryStorage() {

    const records = new Map();

    return {

        read(key, fallback = null) {

            return records.has(key)
                ? structuredClone(records.get(key))
                : fallback;
        },

        write(key, value) {

            records.set(
                key,
                structuredClone(value)
            );
        }
    };
}

test("Local accounts persist and can be selected by name and role", () => {

    const storage = memoryStorage();

    const accounts = createAccountService(storage);

    assert.equal(
        accounts.getProfile().registered,
        false
    );

    assert.deepEqual(
        accounts.createAccount("  Juan  ", "user"),
        {
            registered: true,
            name: "Juan",
            role: "user",
            guest: false
        }
    );

    const restored = createAccountService(storage);

    assert.equal(
        restored.getProfile().name,
        "Juan"
    );

    assert.equal(
        restored.login("JUAN", "user").name,
        "Juan"
    );

    const state = storage.read(ACCOUNT_KEY);

    assert.deepEqual(
        state.accounts,
        [{ name: "Juan", role: "user" }]
    );
});

test("Local account roles and duplicate names are validated", () => {

    const storage = memoryStorage();

    const accounts = createAccountService(storage);

    accounts.createAccount("Maria", "user");

    assert.throws(
        () => accounts.createAccount("MARIA", "user"),
        /already exists/
    );

    assert.throws(
        () => accounts.createAccount("Juan123", "user"),
        /valid name/
    );

    assert.throws(
        () => accounts.createAccount("Maria", "owner"),
        /valid account role/
    );

    assert.throws(
        () => accounts.login("Maria", "admin"),
        /No local account/
    );

    assert.equal(
        accounts.createAccount("Maria", "admin").role,
        "admin"
    );

    assert.equal(
        storage.read(ACCOUNT_KEY).accounts.length,
        2
    );
});

test("Guest access and sign-out preserve existing local accounts", () => {

    const storage = memoryStorage();

    const accounts = createAccountService(storage);

    accounts.createAccount("Juan", "user");

    assert.deepEqual(
        accounts.continueAsGuest(),
        {
            registered: true,
            name: "",
            role: "user",
            guest: true
        }
    );

    assert.equal(
        accounts.signOut().registered,
        false
    );

    assert.equal(
        storage.read(ACCOUNT_KEY).accounts.length,
        1
    );

    assert.equal(
        accounts.login("Juan", "user").registered,
        true
    );
});

test("Invalid local account data is not silently overwritten", () => {

    const storage = memoryStorage();

    const invalid = {
        version: 99,
        accounts: []
    };

    storage.write(
        ACCOUNT_KEY,
        invalid
    );

    const accounts = createAccountService(storage);

    assert.throws(
        () => accounts.getProfile(),
        /invalid/
    );

    assert.throws(
        () => accounts.createAccount("Juan", "user"),
        /invalid/
    );

    assert.deepEqual(
        storage.read(ACCOUNT_KEY),
        invalid
    );
});
