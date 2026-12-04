import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ACCOUNT_KEY, createAccountService } from "../js/services/account-service.mjs";
import { createPersistentAccountService } from "../js/services/persistent-accounts.mjs";
import { createPasswordRecord, verifyLocalPassword } from "../js/services/local-password.mjs";

const password = "unique demo password";
function fixture() {
    const records = new Map();
    const storage = {
        read(key, fallback = null) { return structuredClone(records.has(key) ? records.get(key) : fallback); },
        write(key, value) { records.set(key, structuredClone(value)); }
    };
    return { storage, accounts: createPersistentAccountService(storage) };
}

test("Local password records use random salts, PBKDF2 and no plaintext", async () => {
    const first = await createPasswordRecord(password);
    const second = await createPasswordRecord(password);
    assert.notEqual(first.salt, second.salt);
    assert.notEqual(first.hash, second.hash);
    assert.equal(first.iterations, 600000);
    assert.equal(first.algorithm, "PBKDF2-SHA256");
    assert.equal(JSON.stringify(first).includes(password), false);
    assert.equal(await verifyLocalPassword(password, first), true);
    assert.equal(await verifyLocalPassword("another demo password", first), false);
});

test("New accounts require a valid password and reject wrong-password login without changing storage", async () => {
    const { storage, accounts } = fixture();
    await assert.rejects(accounts.createAccount("Juan", "user"), /8–128/);
    await assert.rejects(accounts.createAccount("Juan", "user", "1234567"), /8–128/);
    await assert.rejects(accounts.createAccount("Juan", "user", "        "), /8–128/);
    assert.equal(storage.read(ACCOUNT_KEY), null);
    const profile = await accounts.createAccount("Juan", "user", password);
    assert.equal(Object.hasOwn(profile, "credential"), false);
    accounts.signOut();
    const saved = storage.read(ACCOUNT_KEY);
    assert.equal(JSON.stringify(saved).includes(password), false);
    await assert.rejects(accounts.login("Juan", "user", "incorrect password"), /Incorrect password/);
    await assert.rejects(accounts.login("Juan", "user"), /8–128/);
    await assert.rejects(accounts.login("Juan", "user", "replacement password", { enrollLegacy: true }), /already has a password/);
    await assert.rejects(accounts.login("Juan", "admin", password), /No local account/);
    assert.deepEqual(storage.read(ACCOUNT_KEY), saved);
    const restored = createPersistentAccountService(storage);
    assert.equal((await restored.login("JUAN", "user", password)).accountId, profile.accountId);
});

test("Version 2 migration retains account ID and reminder records; older users enroll explicitly", async () => {
    const { storage, accounts } = fixture();
    const ownerId = "account-original-local-id";
    const garden = { ownerId, records: [{ plantId: "eggplant", plantingDate: "2026-01-01", daysToHarvest: 75, harvestDate: "2026-03-17", readHarvestDate: null }] };
    storage.write(ACCOUNT_KEY, {
        version: 2,
        accountState: { version: 1, accounts: [{ name: "Juan", role: "user" }], active: { kind: "account", name: "Juan", role: "user" } },
        identities: [{ key: JSON.stringify(["user", "juan"]), id: ownerId }], gardens: [garden]
    });
    assert.equal(accounts.getProfile().accountId, ownerId);
    assert.deepEqual(accounts.getGarden(), garden);
    accounts.signOut();
    await assert.rejects(accounts.login("Juan", "user", password), /older local account/);
    assert.equal(accounts.getProfile().registered, false);
    assert.equal((await accounts.login("Juan", "user", password, { enrollLegacy: true })).accountId, ownerId);
    assert.deepEqual(accounts.getGarden(), garden);
    accounts.renameAccount("Jose");
    accounts.signOut();
    assert.equal((await accounts.login("Jose", "user", password)).accountId, ownerId);
    assert.deepEqual(accounts.getGarden(), garden);
    assert.equal(storage.read(ACCOUNT_KEY).version, 3);
});

test("Version 1 accounts can enroll without replacing their names or roles", async () => {
    const { storage, accounts } = fixture();
    const legacy = createAccountService(storage);
    legacy.createAccount("Juan", "user");
    legacy.createAccount("Juan", "admin");
    const previous = accounts.getProfile();
    accounts.signOut();
    const enrolled = await accounts.login("Juan", "admin", password, { enrollLegacy: true });
    assert.equal(enrolled.accountId, previous.accountId);
    assert.equal(enrolled.role, "admin");
    assert.equal(storage.read(ACCOUNT_KEY).identities.length, 2);
    assert.equal(storage.read(ACCOUNT_KEY).identities.filter(record => record.credential).length, 1);
});

test("Malformed password verification data fails closed without overwriting accounts", async () => {
    const { storage, accounts } = fixture();
    await accounts.createAccount("Juan", "user", password);
    const malformed = storage.read(ACCOUNT_KEY);
    malformed.identities[0].credential.hash = "bad";
    storage.write(ACCOUNT_KEY, malformed);
    assert.throws(() => accounts.getProfile(), /invalid/);
    await assert.rejects(accounts.login("Juan", "user", password), /invalid/);
    assert.deepEqual(storage.read(ACCOUNT_KEY), malformed);
});

test("Login and creation render labeled password controls and await password verification", () => {
    const setup = readFileSync(new URL("../js/pages/profile/profile-setup.mjs", import.meta.url), "utf8");
    const app = readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
    assert.match(setup, /id: "account-password", type: "password"/);
    assert.match(setup, /for: "account-password"/);
    assert.match(setup, /Passwords do not match/);
    assert.match(setup, /await onAction\(action, values\)/);
    assert.match(app, /accounts\.login\([\s\S]*?values\.password,[\s\S]*?\)\.then\(finishEntry\)/);
});
