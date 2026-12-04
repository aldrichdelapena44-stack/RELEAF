import test from "node:test";
import assert from "node:assert/strict";
import { applySharedChanges } from "../js/services/shared-account-runtime.mjs";
import { addCalendarDays } from "../js/services/harvest-service.mjs";

const credential = {
    version: 1, algorithm: "PBKDF2-SHA256", iterations: 600000,
    salt: "00".repeat(16), hash: "11".repeat(32)
};
const seed = {
    version: 3,
    accountState: {
        version: 1,
        accounts: [{ name: "Alice", role: "user" }, { name: "Bob", role: "user" }],
        active: { kind: "account", name: "Alice", role: "user" }
    },
    identities: [
        { key: '["user","alice"]', id: "account-alice", credential },
        { key: '["user","bob"]', id: "account-bob" }
    ],
    gardens: [{ ownerId: "account-bob", records: [{
        plantId: "tomato", plantingDate: "2026-11-30",
        harvestDate: addCalendarDays("2026-11-30", 70),
        daysToHarvest: 70, readHarvestDate: null
    }] }]
};
const reminder = {
    plantId: "eggplant", plantingDate: "2026-11-30",
    harvestDate: addCalendarDays("2026-11-30", 75),
    daysToHarvest: 75, readHarvestDate: null
};
const profileChange = name => ({
    entity: "profile", id: "profile", deleted: false,
    value: { name }, expectedValue: { name: "Alice" }
});
const plantChange = {
    entity: "reminder", id: "eggplant", deleted: false,
    value: reminder, expectedValue: null
};
function fixture() {
    let state = structuredClone(seed);
    let writes = 0;
    return {
        read() { return structuredClone(state); },
        write(key, value) {
            assert.equal(key, "account-state");
            writes += 1;
            state = structuredClone(value);
        },
        get writes() { return writes; },
        get state() { return state; }
    };
}
function rejectsWithoutWrite(changes, ownerId = "account-alice") {
    const storage = fixture();
    assert.throws(() => applySharedChanges(changes, ownerId, storage));
    assert.equal(storage.writes, 0);
    assert.deepEqual(storage.state, seed);
}

test("Shared profile and reminder apply in one write and preserve credentials and other owners", () => {
    const storage = fixture();
    applySharedChanges([profileChange("Alice New"), plantChange], "account-alice", storage);
    assert.equal(storage.writes, 1);
    assert.equal(storage.state.accountState.active.name, "Alice New");
    assert.equal(storage.state.identities[0].id, "account-alice");
    assert.equal(storage.state.identities[0].key, '["user","alice new"]');
    assert.deepEqual(storage.state.identities[0].credential, credential);
    assert.deepEqual(storage.state.gardens.find(item => item.ownerId === "account-bob"), seed.gardens[0]);
    assert.deepEqual(storage.state.gardens.find(item => item.ownerId === "account-alice").records, [reminder]);
});
test("Shared apply rejects the wrong active local owner without writing", () => {
    rejectsWithoutWrite([profileChange("Alice New")], "account-bob");
});
test("Shared profile-name collisions reject the complete local batch", () => {
    rejectsWithoutWrite([profileChange("Bob"), plantChange]);
});
test("Invalid shared harvest values cannot partially rename a local profile", () => {
    rejectsWithoutWrite([profileChange("Alice New"), {
        ...plantChange, value: { ...reminder, harvestDate: "2026-12-01" }
    }]);
});
test("Shared apply preserves a local value that changed after the engine snapshot", () => {
    rejectsWithoutWrite([{ ...profileChange("Alice New"), expectedValue: { name: "Outdated" } }]);
});
test("Shared reminder payloads reject undeclared credential fields", () => {
    rejectsWithoutWrite([{ ...plantChange, value: { ...reminder, credential: "forbidden" } }]);
});
test("Shared profile deletion cannot delete or sign out a local account", () => {
    rejectsWithoutWrite([{ entity: "profile", id: "profile", deleted: true, value: null }]);
});
test("An empty shared batch does not rewrite the account envelope", () => {
    const storage = fixture();
    applySharedChanges([], "account-alice", storage);
    assert.equal(storage.writes, 0);
    assert.deepEqual(storage.state, seed);
});
