/**
 * RELEAF - Persistent IndexedDB Media Library
 */

import {
    MEDIA_TYPES,
    MEDIA_LIMITS
} from "./session-media.mjs";

export const MEDIA_DB_NAME = "releaf-media";
export const MEDIA_DB_VERSION = 1;
export const MEDIA_STORE = "media";

function validOwner(ownerId) {
    return typeof ownerId === "string" &&
        /^(guest|account-[a-zA-Z0-9_-]+)$/.test(ownerId);
}

function mediaId() {
    const bytes = new Uint8Array(16);

    globalThis.crypto.getRandomValues(bytes);

    return "media-" + Array.from(
        bytes,
        byte => byte.toString(16).padStart(2, "0")
    ).join("");
}

function baseType(value) {
    return String(value)
        .split(";")[0]
        .trim()
        .toLowerCase();
}

export function createIndexedMediaRepository({
    getIndexedDB = () => globalThis.indexedDB
} = {}) {
    let connection = null;

    function open() {
        if (connection) {
            return connection;
        }

        connection = new Promise((resolve, reject) => {
            let request;

            try {
                const indexedDB = getIndexedDB();

                if (!indexedDB) {
                    throw new Error(
                        "Persistent browser media storage is unavailable."
                    );
                }

                request = indexedDB.open(
                    MEDIA_DB_NAME,
                    MEDIA_DB_VERSION
                );
            } catch (cause) {
                reject(cause);
                return;
            }

            let rejected = false;

            request.onupgradeneeded = () => {
                const db = request.result;

                if (!db.objectStoreNames.contains(MEDIA_STORE)) {
                    const store = db.createObjectStore(
                        MEDIA_STORE,
                        {
                            keyPath: ["ownerId", "id"]
                        }
                    );

                    store.createIndex(
                        "ownerId",
                        "ownerId",
                        { unique: false }
                    );
                }
            };

            request.onerror = () => {
                rejected = true;

                reject(
                    request.error ??
                    new Error("Unable to open media storage.")
                );
            };

            request.onblocked = () => {
                rejected = true;

                reject(new Error(
                    "Media storage is blocked by another open tab."
                ));
            };

            request.onsuccess = () => {
                const db = request.result;

                if (rejected) {
                    db.close();
                    return;
                }

                db.onversionchange = () => {
                    db.close();
                    connection = null;
                };

                resolve(db);
            };
        }).catch(cause => {
            connection = null;
            throw cause;
        });

        return connection;
    }

    async function run(ownerId, write, operation) {
        if (!validOwner(ownerId)) {
            throw new Error("Invalid media owner.");
        }

        const db = await open();

        return new Promise((resolve, reject) => {
            let transaction;

            try {
                transaction = db.transaction(
                    MEDIA_STORE,
                    write ? "readwrite" : "readonly"
                );
            } catch (cause) {
                reject(cause);
                return;
            }

            const store = transaction.objectStore(
                MEDIA_STORE
            );

            let result;
            let operationError;

            transaction.oncomplete = () => {
                resolve(result);
            };

            transaction.onabort = () => {
                reject(
                    operationError ??
                    transaction.error ??
                    new Error("Media transaction was aborted.")
                );
            };

            const request = store
                .index("ownerId")
                .getAll(ownerId);

            request.onsuccess = () => {
                try {
                    /*
                     * Run synchronously inside the transaction.
                     * Avoid awaiting unrelated asynchronous work.
                     */

                    result = operation(
                        request.result,
                        {
                            add(record) {
                                store.add(record);
                            },

                            remove(id) {
                                store.delete([
                                    ownerId,
                                    id
                                ]);
                            }
                        }
                    );
                } catch (cause) {
                    operationError = cause;
                    transaction.abort();
                }
            };
        });
    }

    return Object.freeze({
        run
    });
}

export function createMediaLibrary({
    repository,
    getOwner,
    idFactory = mediaId,
    now = () => new Date().toISOString(),
    limits = MEDIA_LIMITS
}) {
    function requireOwner(ownerId) {
        if (
            !validOwner(ownerId) ||
            getOwner() !== ownerId
        ) {
            throw new Error(
                "The active media profile has changed or is unavailable."
            );
        }
    }

    function validateKind(kind) {
        if (!Array.isArray(MEDIA_TYPES[kind])) {
            throw new Error("Unsupported media category.");
        }
    }

    function validateBlob(kind, blob) {
        validateKind(kind);

        if (!(blob instanceof Blob)) {
            throw new TypeError("A valid media file is required.");
        }

        const type = baseType(blob.type);

        if (!MEDIA_TYPES[kind].includes(type)) {
            throw new Error(
                "Unsupported media format."
            );
        }

        if (blob.size <= 0) {
            throw new Error("The selected media file is empty.");
        }

        if (blob.size > limits.maxFileBytes) {
            throw new Error(
                "The media file exceeds the individual size limit."
            );
        }

        return type;
    }

    function validateRecords(ownerId, records) {
        const ids = new Set();

        for (const record of records) {
            if (
                record.ownerId !== ownerId ||
                typeof record.id !== "string" ||
                !/^media-[a-zA-Z0-9_-]+$/.test(record.id) ||
                ids.has(record.id) ||
                typeof record.name !== "string" ||
                typeof record.createdAt !== "string" ||
                !Number.isFinite(Date.parse(record.createdAt)) ||
                !(record.blob instanceof Blob) ||
                record.size !== record.blob.size ||
                record.type !== baseType(record.blob.type) ||
                !MEDIA_TYPES[record.kind]?.includes(record.type)
            ) {
                throw new Error(
                    "Saved media data is invalid."
                );
            }

            ids.add(record.id);
        }
    }

    async function add(
        ownerId,
        kind,
        blob,
        {
            name = blob?.name ?? "RELEAF media",
            source = "selected-file"
        } = {}
    ) {
        requireOwner(ownerId);

        const type = validateBlob(kind, blob);

        const id = idFactory();

        if (!/^media-[a-zA-Z0-9_-]+$/.test(id)) {
            throw new Error("Invalid generated media ID.");
        }

        const record = {
            ownerId,
            id,
            kind,

            name: String(name)
                .trim()
                .slice(0, 200) || "RELEAF media",

            type,

            size: blob.size,

            createdAt: now(),

            source,

            blob
        };

        const saved = await repository.run(
            ownerId,
            true,
            (records, store) => {
                requireOwner(ownerId);

                validateRecords(ownerId, records);

                validateRecords(ownerId, [
                    ...records,
                    record
                ]);

                if (records.length >= limits.maxItems) {
                    throw new Error(
                        "Your media library is full."
                    );
                }

                const total = records.reduce(
                    (sum, item) => sum + item.size,
                    0
                );

                if (total + record.size > limits.maxTotalBytes) {
                    throw new Error(
                        "Your media library has reached its total size limit."
                    );
                }

                store.add(record);

                return record;
            }
        );

        requireOwner(ownerId);

        return saved;
    }

    async function list(ownerId, kind = null) {
        requireOwner(ownerId);

        if (kind !== null) {
            validateKind(kind);
        }

        const records = await repository.run(
            ownerId,
            false,
            items => {
                requireOwner(ownerId);

                validateRecords(ownerId, items);

                return items
                    .filter(item =>
                        kind === null || item.kind === kind
                    )
                    .sort((a, b) =>
                        b.createdAt.localeCompare(a.createdAt) ||
                        b.id.localeCompare(a.id)
                    );
            }
        );

        requireOwner(ownerId);

        return records;
    }

    async function get(ownerId, kind, id) {
        validateKind(kind);

        const records = await list(
            ownerId,
            kind
        );

        return records.find(
            item => item.id === id
        ) ?? null;
    }

    async function remove(ownerId, kind, id) {
        requireOwner(ownerId);
        validateKind(kind);

        const removed = await repository.run(
            ownerId,
            true,
            (records, store) => {
                requireOwner(ownerId);

                validateRecords(ownerId, records);

                const record = records.find(
                    item =>
                        item.kind === kind &&
                        item.id === id
                );

                if (!record) {
                    return false;
                }

                store.remove(record.id);

                return true;
            }
        );

        requireOwner(ownerId);

        return removed;
    }

    async function clearOwner(ownerId) {
        requireOwner(ownerId);

        await repository.run(
            ownerId,
            true,
            (records, store) => {
                requireOwner(ownerId);

                for (const record of records) {
                    if (record.ownerId !== ownerId) {
                        throw new Error(
                            "Unexpected media owner."
                        );
                    }

                    store.remove(record.id);
                }
            }
        );

        requireOwner(ownerId);
    }

    return Object.freeze({
        add,
        list,
        get,
        remove,
        clearOwner
    });
}
