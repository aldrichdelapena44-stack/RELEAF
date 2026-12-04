import test from "node:test";
import assert from "node:assert/strict";

import {

  createStorage,
  STORAGE_PREFIX,
  StorageError

} from "../js/core/storage.mjs";


/**
 * Independent in-memory implementation of the Storage API.
 */

function createMemoryStorage() {

  const values = new Map();

  return {

    get length() {

      return values.size;

    },

    key(index) {

      return [...values.keys()][index] ?? null;

    },

    getItem(key) {

      return values.get(key) ?? null;

    },

    setItem(key, value) {

      values.set(
        String(key),
        String(value)
      );

    },

    removeItem(key) {

      values.delete(key);

    }

  };

}


test("Storage saves and restores namespaced JSON records", () => {

  const memory = createMemoryStorage();

  const storage = createStorage(
    () => memory
  );

  assert.equal(
    storage.read("profile"),
    null
  );

  assert.deepEqual(

    storage.read("profile", {}),

    {}

  );

  const profile = {

    name: "Juan",
    registered: true

  };

  storage.write(
    "profile",
    profile
  );

  assert.deepEqual(
    storage.read("profile"),
    profile
  );

  assert.equal(

    memory.getItem(
      `${STORAGE_PREFIX}profile`
    ),

    JSON.stringify(profile)

  );

  storage.remove("profile");

  assert.equal(
    storage.read("profile"),
    null
  );

});


test("Storage clear preserves unrelated records", () => {

  const memory = createMemoryStorage();

  memory.setItem(
    "other-application",
    "preserve this"
  );

  const storage = createStorage(
    () => memory
  );

  storage.write(
    "profile",
    { name: "Juan" }
  );

  storage.write(
    "preferences",
    { example: true }
  );

  assert.equal(
    storage.clear(),
    2
  );

  assert.equal(
    storage.read("profile"),
    null
  );

  assert.equal(
    storage.read("preferences"),
    null
  );

  assert.equal(

    memory.getItem("other-application"),

    "preserve this"

  );

});


test("Storage reports unavailable and corrupted data", () => {

  const memory = createMemoryStorage();

  const storage = createStorage(
    () => memory
  );

  memory.setItem(

    `${STORAGE_PREFIX}profile`,

    "{invalid json"

  );

  assert.throws(

    () => storage.read("profile"),

    StorageError

  );

  const unavailable = createStorage(() => {

    throw new Error("Access denied");

  });

  assert.throws(

    () => unavailable.read("profile"),

    StorageError

  );

  assert.throws(

    () => storage.write(
      "profile",
      undefined
    ),

    StorageError

  );

  const circular = {};

  circular.self = circular;

  assert.throws(

    () => storage.write(
      "profile",
      circular
    ),

    StorageError

  );

});


test("Storage rejects malformed keys", () => {

  const storage = createStorage(
    () => createMemoryStorage()
  );

  for (const key of [

    "",
    "../profile",
    "invalid key",
    null

  ]) {

    assert.throws(

      () => storage.read(key),

      TypeError

    );

  }

});
