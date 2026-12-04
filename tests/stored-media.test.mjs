import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync
} from "node:fs";

import {
    createMediaLibrary,
    createIndexedMediaRepository,
    MEDIA_DB_NAME,
    MEDIA_STORE
} from "../js/services/indexed-media.mjs";

import {
    chooseRecordingType,
    stopMediaTracks,
    MAX_RECORDING_SECONDS
} from "../js/components/camera-capture.mjs";

import {
    mediaViewerHref
} from "../js/pages/media/media-pages.mjs";

import {
    matchRoute
} from "../js/core/router.mjs";

function memoryRepository() {
    const records = new Map();

    return {
        async run(ownerId, write, operation) {
            const working = new Map(records);

            const ownerRecords =
                [...working.values()]
                    .filter(
                        record =>
                            record.ownerId === ownerId
                    );

            const store = {
                add(record) {
                    if (!write) {
                        throw new Error("Readonly transaction.");
                    }

                    const key = JSON.stringify([
                        record.ownerId,
                        record.id
                    ]);

                    if (working.has(key)) {
                        throw new Error("Duplicate record.");
                    }

                    working.set(key, record);
                },

                remove(id) {
                    if (!write) {
                        throw new Error("Readonly transaction.");
                    }

                    working.delete(
                        JSON.stringify([
                            ownerId,
                            id
                        ])
                    );
                }
            };

            const result =
                operation(ownerRecords, store);

            if (write) {
                records.clear();

                for (const [key, value] of working) {
                    records.set(key, value);
                }
            }

            return result;
        }
    };
}

function fixture(limits) {
    const repository = memoryRepository();

    let owner = "account-user";

    let sequence = 0;

    function restore() {
        return createMediaLibrary({
            repository,

            getOwner: () => owner,

            idFactory: () =>
                `media-test-${++sequence}`,

            now: () =>
                new Date(
                    Date.UTC(2026, 0, 1, 0, 0, sequence)
                ).toISOString(),

            ...(limits ? { limits } : {})
        });
    }

    return {
        library: restore(),
        restore,

        setOwner(value) {
            owner = value;
        }
    };
}

function photo() {
    return new File(
        ["photo-fixture"],
        "garden.png",
        {
            type: "image/png"
        }
    );
}

function video() {
    return new File(
        ["video-fixture"],
        "garden.webm",
        {
            type: "video/webm"
        }
    );
}

test("Persistent media records restore through a new library instance", async () => {
    const f = fixture();

    const saved = await f.library.add(
        "account-user",
        "photo",
        photo()
    );

    const restored = f.restore();

    const record = await restored.get(
        "account-user",
        "photo",
        saved.id
    );

    assert.ok(record);

    assert.equal(
        record.name,
        "garden.png"
    );

    assert.equal(
        record.ownerId,
        "account-user"
    );

    assert.equal(
        await record.blob.text(),
        "photo-fixture"
    );
});

test("Photo and video collections remain separate and newest records come first", async () => {
    const f = fixture();

    const first = await f.library.add(
        "account-user",
        "photo",
        photo()
    );

    const movie = await f.library.add(
        "account-user",
        "video",
        video()
    );

    const latest = await f.library.add(
        "account-user",
        "photo",
        photo()
    );

    const photos = await f.library.list(
        "account-user",
        "photo"
    );

    const videos = await f.library.list(
        "account-user",
        "video"
    );

    assert.deepEqual(
        photos.map(record => record.id),
        [latest.id, first.id]
    );

    assert.equal(
        videos[0].id,
        movie.id
    );
});

test("Persistent media is associated with the active local account or guest", async () => {
    const f = fixture();

    const saved = await f.library.add(
        "account-user",
        "photo",
        photo()
    );

    f.setOwner("account-admin");

    assert.deepEqual(
        await f.library.list("account-admin"),
        []
    );

    await assert.rejects(
        f.library.list("account-user"),
        /active media profile/
    );

    await assert.rejects(
        f.library.remove(
            "account-user",
            "photo",
            saved.id
        )
    );

    f.setOwner("guest");

    assert.deepEqual(
        await f.library.list("guest"),
        []
    );

    await f.library.add(
        "guest",
        "video",
        video()
    );

    f.setOwner("account-user");

    assert.equal(
        (await f.library.list("account-user")).length,
        1
    );
});

test("Persistent media rejects unsupported empty and mismatched files", async () => {
    const f = fixture();

    await assert.rejects(
        f.library.add(
            "account-user",
            "photo",
            video()
        ),
        /Unsupported media/
    );

    await assert.rejects(
        f.library.add(
            "account-user",
            "photo",

            new Blob(
                [],
                { type: "image/png" }
            )
        ),
        /empty/
    );

    await assert.rejects(
        f.library.add(
            "account-user",
            "photo",

            new Blob(
                ["svg"],
                { type: "image/svg+xml" }
            )
        ),
        /Unsupported media/
    );

    assert.equal(
        (await f.library.list("account-user")).length,
        0
    );
});

test("Persistent media enforces file item and combined-size limits", async () => {
    const one = photo();

    const perFile = fixture({
        maxItems: 20,
        maxFileBytes: 1,
        maxTotalBytes: 100
    });

    await assert.rejects(
        perFile.library.add(
            "account-user",
            "photo",
            one
        ),
        /individual size limit/
    );

    const count = fixture({
        maxItems: 1,
        maxFileBytes: 100,
        maxTotalBytes: 100
    });

    await count.library.add(
        "account-user",
        "photo",
        one
    );

    await assert.rejects(
        count.library.add(
            "account-user",
            "photo",
            one
        ),
        /library is full/
    );

    const total = fixture({
        maxItems: 20,
        maxFileBytes: 100,
        maxTotalBytes: one.size
    });

    await total.library.add(
        "account-user",
        "photo",
        one
    );

    await assert.rejects(
        total.library.add(
            "account-user",
            "photo",
            one
        ),
        /total size limit/
    );
});

test("Deleting one media record does not affect other saved records", async () => {
    const f = fixture();

    const image = await f.library.add(
        "account-user",
        "photo",
        photo()
    );

    const movie = await f.library.add(
        "account-user",
        "video",
        video()
    );

    assert.equal(
        await f.library.remove(
            "account-user",
            "video",
            image.id
        ),
        false
    );

    assert.equal(
        await f.library.remove(
            "account-user",
            "photo",
            image.id
        ),
        true
    );

    assert.equal(
        await f.library.get(
            "account-user",
            "photo",
            image.id
        ),
        null
    );

    assert.ok(
        await f.library.get(
            "account-user",
            "video",
            movie.id
        )
    );
});

test("Profile media reset deletes only the active owner's records", async () => {
    const f = fixture();

    await f.library.add(
        "account-user",
        "photo",
        photo()
    );

    f.setOwner("account-admin");

    await f.library.add(
        "account-admin",
        "video",
        video()
    );

    await f.library.clearOwner(
        "account-admin"
    );

    assert.deepEqual(
        await f.library.list("account-admin"),
        []
    );

    f.setOwner("account-user");

    assert.equal(
        (await f.library.list("account-user")).length,
        1
    );
});

test("IndexedDB unavailability is reported without fabricating saved records", async () => {
    const repository =
        createIndexedMediaRepository({
            getIndexedDB: () => undefined
        });

    await assert.rejects(
        repository.run(
            "account-user",
            false,
            records => records
        ),
        /storage is unavailable/
    );

    assert.equal(
        MEDIA_DB_NAME,
        "releaf-media"
    );

    assert.equal(
        MEDIA_STORE,
        "media"
    );
});

test("Camera recording type selection and track cleanup are supported", () => {
    const Recorder = {
        isTypeSupported(type) {
            return type === "video/mp4";
        }
    };

    assert.equal(
        chooseRecordingType(Recorder),
        "video/mp4"
    );

    assert.equal(
        chooseRecordingType(null),
        ""
    );

    let stopped = 0;

    stopMediaTracks({
        getTracks() {
            return [
                {
                    stop() {
                        stopped++;
                    }
                },
                {
                    stop() {
                        stopped++;
                    }
                }
            ];
        }
    });

    assert.equal(
        stopped,
        2
    );

    assert.equal(
        MAX_RECORDING_SECONDS,
        60
    );
});

test("Persistent media routes homepage and profile reset integrations remain connected", () => {
    for (const kind of ["photo", "video"]) {
        const result = matchRoute(
            mediaViewerHref(
                kind,
                "media-test-1"
            )
        );

        assert.equal(
            result.kind,
            "route"
        );

        assert.equal(
            result.params.id,
            "media-test-1"
        );
    }

    const read = path =>
        readFileSync(
            new URL(`../${path}`, import.meta.url),
            "utf8"
        );

    assert.match(
        read("js/pages/media/media-pages.mjs"),
        /mediaLibrary\.add/
    );

    assert.match(
        read("js/pages/media/media-pages.mjs"),
        /createCameraCapture/
    );

    assert.match(
        read("js/pages/home/media-section.mjs"),
        /spotlight\.destroy/
    );

    assert.match(
        read("js/pages/home/saved-media-spotlight.mjs"),
        /mediaLibrary\.list/
    );

    assert.match(
        read("js/components/stored-media-view.mjs"),
        /revokeObjectURL/
    );

    assert.match(
        read("js/components/camera-capture.mjs"),
        /getUserMedia/
    );

    assert.match(
        read("js/components/camera-capture.mjs"),
        /MediaRecorder/
    );

    assert.match(
        read("js/components/garden-panels.mjs"),
        /await mediaLibrary\.clearOwner/
    );

    assert.match(
        read("index.html"),
        /href="\.\/css\/pages\/capture\.css"/
    );
});
