import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync,
    existsSync
} from "node:fs";

import {
    createSessionMediaLibrary,
    mediaAccept,
    formatMediaSize
} from "../js/services/session-media.mjs";

import {
    MEDIA_ROUTES,
    MEDIA_DESTINATIONS,
    mediaViewerHref,
    createMediaPage
} from "../js/pages/media/media-pages.mjs";

import {
    buildNotificationContent
} from "../js/pages/media/notifications-page.mjs";

import {
    INFO_ROUTES
} from "../js/pages/info/info-pages.mjs";

import {
    completedEducationalActivities
} from "../js/pages/educational-pages.mjs";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";

import {
    notificationDefaults
} from "../data/notification_defaults.js";

function fakeUrlApi() {
    let sequence = 0;

    const revoked = [];

    return {
        revoked,

        createObjectURL() {
            return `blob:test-${++sequence}`;
        },

        revokeObjectURL(url) {
            revoked.push(url);
        }
    };
}

/*
 * Test files below are synthetic fixtures for testing
 * metadata, limits and storage behavior only.
 */

function photo(name = "test.png") {
    return new File(
        ["test-image-bytes"],
        name,
        {
            type: "image/png"
        }
    );
}

function video(name = "test.mp4") {
    return new File(
        ["test-video-bytes"],
        name,
        {
            type: "video/mp4"
        }
    );
}

test("Temporary media library stores selected files separately by category", () => {
    const library = createSessionMediaLibrary({
        urlApi: fakeUrlApi()
    });

    assert.deepEqual(
        library.list("photo"),
        []
    );

    assert.deepEqual(
        library.list("video"),
        []
    );

    const image = library.add(
        "photo",
        photo()
    );

    const movie = library.add(
        "video",
        video()
    );

    assert.equal(image.name, "test.png");
    assert.equal(movie.name, "test.mp4");

    assert.equal(image.persistent, false);
    assert.equal(movie.persistent, false);

    assert.equal(image.source, "selected-file");

    assert.equal(library.list("photo").length, 1);
    assert.equal(library.list("video").length, 1);

    assert.equal(
        library.get("photo", image.id),
        image
    );

    assert.equal(
        library.get("video", image.id),
        null
    );

    assert.equal(
        library.totalBytes(),
        image.size + movie.size
    );
});

test("Temporary media selection rejects invalid and unsupported files", () => {
    const library = createSessionMediaLibrary({
        urlApi: fakeUrlApi()
    });

    const unsupported = new File(
        ["text"],
        "example.txt",
        {
            type: "text/plain"
        }
    );

    const empty = new File(
        [],
        "empty.png",
        {
            type: "image/png"
        }
    );

    assert.throws(
        () => library.add("photo", unsupported),
        /Unsupported file format/
    );

    assert.throws(
        () => library.add("photo", video()),
        /Unsupported file format/
    );

    assert.throws(
        () => library.add("photo", empty),
        /empty/
    );

    assert.throws(
        () => library.add("unknown", photo()),
        /Unsupported media category/
    );

    assert.throws(
        () => library.add("photo", {}),
        TypeError
    );

    assert.equal(
        library.totalBytes(),
        0
    );

    assert.match(
        mediaAccept("photo"),
        /image\/png/
    );

    assert.match(
        mediaAccept("video"),
        /video\/mp4/
    );

    assert.doesNotMatch(
        mediaAccept("photo"),
        /image\/svg/
    );
});

test("Temporary media enforces individual combined and item-count limits", () => {
    const fixture = photo();

    const library = createSessionMediaLibrary({
        urlApi: fakeUrlApi(),

        limits: {
            maxItems: 1,
            maxFileBytes: 100,
            maxTotalBytes: 100
        }
    });

    library.add("photo", fixture);

    assert.throws(
        () => library.add("photo", fixture),
        /gallery is full/
    );

    const perFile = createSessionMediaLibrary({
        urlApi: fakeUrlApi(),

        limits: {
            maxItems: 10,
            maxFileBytes: 1,
            maxTotalBytes: 100
        }
    });

    assert.throws(
        () => perFile.add("photo", fixture),
        /preview size limit/
    );

    const combined = createSessionMediaLibrary({
        urlApi: fakeUrlApi(),

        limits: {
            maxItems: 10,
            maxFileBytes: 100,
            maxTotalBytes: fixture.size
        }
    });

    combined.add("photo", fixture);

    assert.throws(
        () => combined.add("photo", fixture),
        /total size limit/
    );

    assert.equal(
        formatMediaSize(1024),
        "1.0 KB"
    );

    assert.equal(
        formatMediaSize(1024 * 1024),
        "1.0 MB"
    );
});

test("Removing and clearing media revokes object URLs without reusing IDs", () => {
    const urlApi = fakeUrlApi();

    const library = createSessionMediaLibrary({
        urlApi
    });

    const image = library.add("photo", photo());

    const movie = library.add("video", video());

    assert.equal(
        library.remove("video", image.id),
        false
    );

    assert.equal(
        library.remove("photo", image.id),
        true
    );

    assert.deepEqual(
        urlApi.revoked,
        [image.url]
    );

    assert.equal(
        library.get("photo", image.id),
        null
    );

    library.clear();

    assert.deepEqual(
        urlApi.revoked,
        [image.url, movie.url]
    );

    assert.equal(
        library.totalBytes(),
        0
    );

    const replacement = library.add(
        "photo",
        photo()
    );

    assert.notEqual(
        replacement.id,
        image.id
    );

    assert.notEqual(
        replacement.id,
        movie.id
    );
});

test("All six media activities retain their original registered routes", () => {
    assert.equal(MEDIA_ROUTES.length, 6);

    const expected = [
        ["CameraActivity", "#/camera"],
        ["ImageActivity", "#/gallery/photos"],
        ["VideoActivity", "#/gallery/videos"],
        ["ImageViewerActivity", "#/gallery/photos/session-1"],
        ["VideoViewerActivity", "#/gallery/videos/session-1"],
        ["NotificationActivity", "#/notifications"]
    ];

    for (const [activity, path] of expected) {
        const params = activity.endsWith("ViewerActivity")
            ? { id: "session-1" }
            : {};

        assert.equal(
            hrefFor(activity, params),
            path
        );

        const result = matchRoute(path);

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            activity
        );
    }

    assert.equal(
        mediaViewerHref("photo", "session-1"),
        "#/gallery/photos/session-1"
    );

    assert.equal(
        mediaViewerHref("video", "session-1"),
        "#/gallery/videos/session-1"
    );

    assert.equal(
        MEDIA_DESTINATIONS.photo.gallery,
        "ImageActivity"
    );

    assert.equal(
        createMediaPage(
            matchRoute("#/home")
        ),
        null
    );
});

test("Photo Gallery navigation omits Reminders while the notification route remains available", () => {
    const media = readFileSync(
        new URL("../js/pages/media/media-pages.mjs", import.meta.url),
        "utf8"
    );

    const header = readFileSync(
        new URL("../js/components/header.mjs", import.meta.url),
        "utf8"
    );

    assert.doesNotMatch(
        media,
        /\["NotificationActivity",\s*"Reminders"/
    );

    assert.match(
        media,
        /"NotificationActivity"/
    );

    assert.match(
        header,
        /routeLink\(\s*"NotificationActivity"/
    );
});

test("Notifications preserve three fixed informational cards without fabricated read states", () => {
    const content = buildNotificationContent(
        notificationDefaults
    );

    assert.equal(
        content.informationalCount,
        3
    );

    assert.deepEqual(
        content.informational,
        notificationDefaults
    );

    assert.equal(
        content.harvestConnected,
        false
    );

    for (const record of content.informational) {
        assert.equal(record.clickable, false);
        assert.equal(record.supportsReadState, false);
        assert.ok(record.title.trim());
        assert.ok(record.message.trim());
    }

    assert.throws(
        () => buildNotificationContent([
            {
                title: "Invalid",
                message: "Invalid",
                clickable: true,
                supportsReadState: true
            }
        ])
    );
});

test("All forty website route equivalents are represented in completed frontend modules", () => {
    const activities = [
        "MainActivity",
        "HomeActivity",
        "ProfileSetupActivity",
        ...completedEducationalActivities(),
        ...INFO_ROUTES,
        ...MEDIA_ROUTES
    ];

    assert.equal(
        completedEducationalActivities().length,
        27
    );

    assert.equal(
        INFO_ROUTES.length,
        4
    );

    assert.equal(
        activities.length,
        40
    );

    assert.equal(
        new Set(activities).size,
        40
    );

    const snapshot = JSON.parse(
        readFileSync(
            new URL(
                "../data/counts-snapshot.json",
                import.meta.url
            ),
            "utf8"
        )
    );

    const originalRoutes = snapshot.manifest
        .filter(record =>
            typeof record.route === "string" &&
            record.route.startsWith("#/")
        )
        .map(record => record.name);

    assert.equal(
        originalRoutes.length,
        40
    );

    assert.deepEqual(
        [...activities].sort(),
        originalRoutes.sort()
    );
});

test("Media pages are integrated with cleanup privacy controls and original assets", () => {
    const read = path => readFileSync(
        new URL(`../${path}`, import.meta.url),
        "utf8"
    );

    const html = read("index.html");

    const shell = read(
        "js/components/app-shell.mjs"
    );

    const app = read(
        "js/app.js"
    );

    const media = read(
        "js/pages/media/media-pages.mjs"
    );

    const notifications = read(
        "js/pages/media/notifications-page.mjs"
    );

    const service = read(
        "js/services/session-media.mjs"
    );

    const css = read(
        "css/pages/media.css"
    );

    assert.match(
        html,
        /href="\.\/css\/pages\/media\.css"/
    );

    assert.match(shell, /createMediaPage\(result\)/);

    assert.match(
        shell,
        /cleanupPage = mediaPage\.destroy/
    );

    assert.match(
        shell,
        /createInfoPage\(result,/
    );

    assert.match(
        shell,
        /createEducationalPage\(result\)/
    );

    assert.equal(
        [...app.matchAll(/sessionMedia\.clear\(\);/g)].length,
        2
    );

    for (const activity of MEDIA_ROUTES) {
        assert.ok(
            media.includes(`case "${activity}"`),
            activity
        );
    }

    assert.match(media, /type: "file"/);
    const preview = read(
        "js/components/stored-media-view.mjs"
    );

    const camera = read(
        "js/components/camera-capture.mjs"
    );

    assert.match(
        media,
        /createStoredPreview/
    );

    assert.match(
        preview,
        /element\("video"/
    );

    assert.match(
        camera,
        /getUserMedia/
    );

    assert.match(
        camera,
        /MediaRecorder/
    );
    assert.match(preview, /controls: controls/);
    assert.match(preview, /player\.pause\(\)/);
    assert.match(media, /Media unavailable/);

    assert.doesNotMatch(
        media,
        /getUserMedia|MediaRecorder/
    );

    assert.match(
        service,
        /revokeObjectURL/
    );

    assert.match(
        notifications,
        /record\.message/
    );

    assert.match(
        notifications,
        /harvestConnected: false/
    );

    assert.match(
        css,
        /grid-template-columns:\s*repeat\(4/
    );

    for (const filename of [
        "ic_camera_24.svg",
        "ic_camera_white_24.svg",
        "ic_photo_library_24.svg",
        "ic_video_camera_24.svg",
        "ic_notifications_24.svg",
        "ic_plant_24.svg",
        "ic_recycling_24.svg",
        "ic_bug_24.svg"
    ]) {
        assert.ok(
            existsSync(
                new URL(
                    `../img/icons/${filename}`,
                    import.meta.url
                )
            ),
            filename
        );
    }
});
