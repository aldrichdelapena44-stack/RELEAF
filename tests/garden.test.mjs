import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync
} from "node:fs";

import {
    ACCOUNT_KEY,
    createAccountService
} from "../js/services/account-service.mjs";

import {
    createPersistentAccountService,
    GUEST_OWNER_ID
} from "../js/services/persistent-accounts.mjs";

import {
    createHarvestService
} from "../js/services/harvest-service.mjs";

import {
    createReminderService
} from "../js/services/reminder-service.mjs";

import {
    plants
} from "../data/plants.js";

import {
    harvestData
} from "../data/harvest_data.js";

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

function fixture() {
    const storage = memoryStorage();

    let sequence = 0;

    const idFactory = () =>
        `account-test-${++sequence}`;

    const harvestService =
        createHarvestService(harvestData);

    function restore() {
        const accounts =
            createPersistentAccountService(
                storage,
                { idFactory }
            );

        const reminders =
            createReminderService({
                accounts,
                harvestService,
                plants,

                today: () => "2026-06-01"
            });

        return {
            accounts,
            reminders
        };
    }

    return {
        storage,
        restore,
        ...restore()
    };
}

test("Existing version 1 accounts migrate without losing the active profile", () => {
    const f = fixture();

    const legacy =
        createAccountService(f.storage);

    legacy.createAccount("Juan", "user");
    legacy.createAccount("Maria", "admin");

    const profile = f.accounts.getProfile();

    assert.equal(profile.name, "Maria");
    assert.equal(profile.role, "admin");

    assert.ok(
        profile.accountId.startsWith("account-")
    );

    const saved = f.storage.read(
        ACCOUNT_KEY
    );

    assert.equal(saved.version, 3);

    assert.equal(
        saved.accountState.accounts.length,
        2
    );

    assert.equal(saved.identities.length, 2);
});

test("Stable account identity survives rename sign out and returning login", async () => {
    const f = fixture();

    const first = await f.accounts.createAccount(
        "Juan",
        "user",
        "demo-test-password"
    );

    f.reminders.save(
        first.accountId,
        "eggplant",
        "2026-01-01"
    );

    const renamed =
        f.accounts.renameAccount("Jose");

    assert.equal(
        renamed.accountId,
        first.accountId
    );

    f.accounts.signOut();

    const restored = f.restore();

    assert.equal(
        restored.accounts.getProfile().accountId,
        null
    );

    const profile = await restored.accounts.login(
        "Jose",
        "user",
        "demo-test-password"
    );

    assert.equal(
        profile.accountId,
        first.accountId
    );

    assert.equal(
        restored.reminders.snapshot().plantedCount,
        1
    );
});

test("User Admin and guest garden data remain logically separated", async () => {
    const f = fixture();

    const user = await f.accounts.createAccount(
        "Alex",
        "user",
        "demo-test-password"
    );

    f.reminders.save(
        user.accountId,
        "eggplant",
        "2026-01-01"
    );

    const admin = await f.accounts.createAccount(
        "Alex",
        "admin",
        "demo-test-password"
    );

    assert.notEqual(
        admin.accountId,
        user.accountId
    );

    assert.equal(
        f.reminders.snapshot().plantedCount,
        0
    );

    f.accounts.continueAsGuest();

    assert.equal(
        f.reminders.snapshot().ownerId,
        GUEST_OWNER_ID
    );

    assert.equal(
        f.reminders.snapshot().plantedCount,
        0
    );

    f.reminders.save(
        GUEST_OWNER_ID,
        "tomato",
        "2026-01-01"
    );

    await f.accounts.login(
        "Alex",
        "user",
        "demo-test-password"
    );

    assert.deepEqual(
        f.reminders.snapshot().records.map(
            record => record.plantId
        ),
        ["eggplant"]
    );
});

test("Garden reminders restore original harvest calculations across instances", async () => {
    const f = fixture();

    const profile =
        await f.accounts.createAccount(
            "Juan",
            "user",
            "demo-test-password"
        );

    const record = f.reminders.save(
        profile.accountId,
        "eggplant",
        "2024-02-29"
    );

    assert.equal(
        record.harvestDate,
        "2024-05-14"
    );

    assert.equal(
        record.daysToHarvest,
        75
    );

    const restored = f.restore();

    assert.equal(
        restored.reminders.snapshot()
            .records[0].harvestDate,
        "2024-05-14"
    );
});

test("Updating one plant retains a single active reminder and resets changed read dates", async () => {
    const f = fixture();

    const owner =
        (await f.accounts.createAccount(
            "Juan",
            "user",
            "demo-test-password"
        )).accountId;

    const first = f.reminders.save(
        owner,
        "eggplant",
        "2026-01-01"
    );

    f.reminders.markRead(
        owner,
        "eggplant",
        first.harvestDate
    );

    assert.equal(
        f.reminders.snapshot().unreadCount,
        0
    );

    f.reminders.save(
        owner,
        "eggplant",
        "2026-01-01"
    );

    assert.equal(
        f.reminders.snapshot().unreadCount,
        0
    );

    f.reminders.save(
        owner,
        "eggplant",
        "2026-02-01"
    );

    const snapshot =
        f.reminders.snapshot();

    assert.equal(snapshot.plantedCount, 1);
    assert.equal(snapshot.unreadCount, 1);
});

test("Garden counts use actual saved records and harvest dates", async () => {
    const f = fixture();

    const owner =
        (await f.accounts.createAccount(
            "Juan",
            "user",
            "demo-test-password"
        )).accountId;

    f.reminders.save(
        owner,
        "eggplant",
        "2026-01-01"
    );

    f.reminders.save(
        owner,
        "tomato",
        "2026-06-01"
    );

    const snapshot =
        f.reminders.snapshot();

    assert.equal(snapshot.plantedCount, 2);
    assert.equal(snapshot.harvestDueCount, 1);
    assert.equal(snapshot.unreadCount, 2);

    assert.equal(
        snapshot.records[0].plantId,
        "eggplant"
    );
});

test("Mark all as read and reminder removal are persistent", async () => {
    const f = fixture();

    const owner =
        (await f.accounts.createAccount(
            "Juan",
            "user",
            "demo-test-password"
        )).accountId;

    const eggplant = f.reminders.save(
        owner,
        "eggplant",
        "2026-01-01"
    );

    f.reminders.save(
        owner,
        "tomato",
        "2026-01-01"
    );

    f.reminders.markAllRead(owner);

    const restored = f.restore();

    assert.equal(
        restored.reminders.snapshot().unreadCount,
        0
    );

    restored.reminders.remove(
        owner,
        "eggplant",
        eggplant.harvestDate
    );

    assert.equal(
        f.reminders.snapshot().plantedCount,
        1
    );
});

test("Reminder mutations reject invalid dates unknown plants and stale account identities", async () => {
    const f = fixture();

    const first =
        (await f.accounts.createAccount(
            "Juan",
            "user",
            "demo-test-password"
        )).accountId;

    assert.throws(
        () => f.reminders.save(
            first,
            "unknown-plant",
            "2026-01-01"
        )
    );

    assert.throws(
        () => f.reminders.save(
            first,
            "eggplant",
            "2026-02-30"
        )
    );

    await f.accounts.createAccount(
        "Maria",
        "user",
        "demo-test-password"
    );

    assert.throws(
        () => f.reminders.save(
            first,
            "eggplant",
            "2026-01-01"
        ),
        /active profile has changed/
    );

    assert.equal(
        f.reminders.snapshot().plantedCount,
        0
    );
});

test("Profile reset removes only the active owner and preserves unrelated storage", async () => {
    const f = fixture();

    f.storage.write(
        "unrelated-data",
        { preserved: true }
    );

    const first =
        (await f.accounts.createAccount(
            "Juan",
            "user",
            "demo-test-password"
        )).accountId;

    f.reminders.save(
        first,
        "eggplant",
        "2026-01-01"
    );

    const second =
        (await f.accounts.createAccount(
            "Maria",
            "user",
            "demo-test-password"
        )).accountId;

    f.reminders.save(
        second,
        "tomato",
        "2026-01-01"
    );

    f.accounts.resetActive(second);

    assert.equal(
        f.accounts.getProfile().accountId,
        null
    );

    await assert.rejects(
        () => f.accounts.login("Maria", "user", "demo-test-password")
    );

    await f.accounts.login(
        "Juan",
        "user",
        "demo-test-password"
    );

    assert.equal(
        f.reminders.snapshot().plantedCount,
        1
    );

    assert.deepEqual(
        f.storage.read("unrelated-data"),
        { preserved: true }
    );
});

test("Corrupted storage fails closed and persistent garden interfaces are integrated", () => {
    const f = fixture();

    const malformed = {
        version: 2,
        accountState: null,
        identities: [],
        gardens: []
    };

    f.storage.write(
        ACCOUNT_KEY,
        malformed
    );

    assert.throws(
        () => f.accounts.getProfile()
    );

    assert.deepEqual(
        f.storage.read(ACCOUNT_KEY),
        malformed
    );

    const read = path => readFileSync(
        new URL(`../${path}`, import.meta.url),
        "utf8"
    );

    assert.match(
        read("js/app.js"),
        /const accounts = gardenAccounts;/
    );

    assert.match(
        read("js/components/harvest-planner.mjs"),
        /createReminderControls\(/
    );

    assert.match(
        read("js/pages/profile/profile-page.mjs"),
        /createProfileReset\(profile\)/
    );

    assert.match(
        read("js/pages/media/notifications-page.mjs"),
        /createHarvestSchedulePanel\(/
    );

    assert.match(
        read("js/components/app-shell.mjs"),
        /panel\.gardenDestroy/
    );

    assert.match(
        read("index.html"),
        /href="\.\/css\/pages\/garden\.css"/
    );
});
