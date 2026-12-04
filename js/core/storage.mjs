/**
 * RELEAF
 * Namespaced LocalStorage Service
 *
 * Stores JSON-compatible application preferences and records.
 */

export const STORAGE_PREFIX = "releaf:v1:";


/**
 * Application-specific storage exception.
 */

export class StorageError extends Error {

  constructor(operation, cause) {

    super(
      `RELEAF storage operation failed: ${operation}`,
      { cause }
    );

    this.name = "StorageError";

    this.operation = operation;

  }

}


/**
 * Validate and namespace storage keys.
 */

function createKey(key) {

  if (
    typeof key !== "string" ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(key)
  ) {

    throw new TypeError(
      "Invalid RELEAF storage key."
    );
  }

  return `${STORAGE_PREFIX}${key}`;

}


/**
 * Create a storage controller.
 *
 * The provider is evaluated only when storage is accessed.
 */

export function createStorage(

  provider = () => globalThis.localStorage

) {

  if (typeof provider !== "function") {

    throw new TypeError(
      "Storage provider must be a function."
    );
  }


  function execute(operation, callback) {

    try {

      const storage = provider();

      if (!storage) {

        throw new Error(
          "LocalStorage is unavailable."
        );
      }

      return callback(storage);

    } catch (cause) {

      throw new StorageError(
        operation,
        cause
      );
    }

  }


  /**
   * Retrieve a stored JSON value.
   *
   * Missing values return the supplied fallback.
   * Corrupted JSON is reported instead of silently ignored.
   */

  function read(key, fallback = null) {

    const storageKey = createKey(key);

    return execute("read", storage => {

      const value = storage.getItem(storageKey);

      if (value === null) {
        return fallback;
      }

      return JSON.parse(value);

    });

  }


  /**
   * Save a JSON-compatible value.
   */

  function write(key, value) {

    const storageKey = createKey(key);

    return execute("write", storage => {

      const serialized = JSON.stringify(value);

      if (serialized === undefined) {

        throw new TypeError(
          "Value cannot be serialized as JSON."
        );
      }

      storage.setItem(
        storageKey,
        serialized
      );

    });

  }


  /**
   * Remove one application record.
   */

  function remove(key) {

    const storageKey = createKey(key);

    return execute("remove", storage => {

      storage.removeItem(storageKey);

    });

  }


  /**
   * Clear RELEAF records only.
   *
   * Never invoke localStorage.clear(), because unrelated
   * storage belonging to the same origin must be preserved.
   */

  function clear() {

    return execute("clear", storage => {

      const keys = [];

      for (
        let index = 0;
        index < storage.length;
        index++
      ) {

        const key = storage.key(index);

        if (
          typeof key === "string" &&
          key.startsWith(STORAGE_PREFIX)
        ) {

          keys.push(key);
        }
      }

      for (const key of keys) {

        storage.removeItem(key);

      }

      return keys.length;

    });

  }


  return Object.freeze({

    read,
    write,
    remove,
    clear

  });

}
