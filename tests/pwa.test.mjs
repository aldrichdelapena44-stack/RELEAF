import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync,
    existsSync
} from "node:fs";

import vm from "node:vm";

import {
    createRequire
} from "node:module";

const require = createRequire(
    import.meta.url
);

const {
    PROTECTED_IMAGES,
    publicAsset,
    buildInventory,
    releaseVersion,
    renderWorker
} = require("../build/release-tools.cjs");

const {
    productionHtml,
    CSP
} = require("../build/production-release.cjs");

const {
    localFontPatterns
} = require("../build/local-assets.cjs");

const read = path => readFileSync(
    new URL(`../${path}`, import.meta.url),
    "utf8"
);

const template = read(
    "service-worker.js"
);

function fixture() {
    return new Map([
        ["index.html", Buffer.from("<html></html>")],

        ["js/app.js", Buffer.from("console.log(1)")],

        ["img/soil/example.png", Buffer.from("original")],

        ["img/soil/example.optimized.webp", Buffer.from("optimized")],

        ["data/about_content.js", Buffer.from("private fixture")],

        ["js/app.js.map", Buffer.from("source map fixture")]
    ]);
}

function workerHarness() {
    const scope = "https://example.test/releaf/";

    const aliases = {
        "img/soil/example.png":
            "img/soil/example.optimized.webp"
    };

    const inventory = buildInventory(
        fixture(),
        aliases
    );

    const version = releaseVersion(
        inventory,
        aliases,
        template
    );

    const worker = renderWorker(
        template,
        version,
        inventory,
        aliases
    );

    const handlers = new Map();

    const installed = [];

    const deleted = [];

    const cache = {
        async addAll(requests) {
            installed.push(...requests);
        },

        async match(url) {
            return new Response(
                `Cached ${url}`
            );
        }
    };

    const prefix =
        `releaf-static:${scope}:`;

    vm.runInNewContext(
        worker,

        {
            URL,
            Request,
            Response,
            Map,

            self: {
                registration: { scope },

                addEventListener(name, handler) {
                    handlers.set(name, handler);
                }
            },

            caches: {
                async open() {
                    return cache;
                },

                async keys() {
                    return [
                        `${prefix}${version}`,
                        `${prefix}old-release`,
                        "unrelated-application-cache"
                    ];
                },

                async delete(name) {
                    deleted.push(name);
                    return true;
                }
            }
        }
    );

    return {
        scope,
        version,
        handlers,
        installed,
        deleted
    };
}

test("PWA manifest uses relative routes and approved application colors", () => {
    const manifest = JSON.parse(
        read("site.webmanifest")
    );

    assert.equal(manifest.name.includes("RELEAF"), true);

    assert.equal(manifest.scope, "./");

    assert.equal(manifest.start_url, "./#/welcome");

    assert.equal(manifest.display, "standalone");

    assert.equal(manifest.theme_color, "#273628");

    assert.deepEqual(
        manifest.icons.map(icon => icon.sizes),
        ["192x192", "512x512"]
    );

    assert.equal(
        manifest.shortcuts.length,
        4
    );
});

test("Offline inventory excludes private source and nonpublic files", () => {
    assert.equal(publicAsset("index.html"), true);

    assert.equal(publicAsset("js/app.js"), true);

    assert.equal(publicAsset("fonts/manrope/files/font.woff2"), true);

    assert.equal(publicAsset("data/about_content.js"), false);

    assert.equal(publicAsset("scripts/audit-public-bundle.mjs"), false);

    assert.equal(publicAsset("js/app.js.map"), false);

    assert.equal(publicAsset("../private.js"), false);

    assert.equal(publicAsset("img/../private.js"), false);

    const inventory = buildInventory(
        fixture()
    );

    assert.ok(
        inventory.every(item =>
            item.integrity.startsWith("sha256-")
        )
    );

    assert.ok(
        !inventory.some(item =>
            item.path.startsWith("data/")
        )
    );
});

test("Release versions are deterministic and change when assets change", () => {
    const first = buildInventory(
        fixture()
    );

    const reordered = buildInventory(
        new Map(
            [...fixture()].reverse()
        )
    );

    assert.deepEqual(
        first,
        reordered
    );

    const version = releaseVersion(
        first,
        {},
        template
    );

    assert.equal(
        version,
        releaseVersion(
            reordered,
            {},
            template
        )
    );

    const modified = fixture();

    modified.set(
        "js/app.js",
        Buffer.from("console.log(2)")
    );

    assert.notEqual(
        version,

        releaseVersion(
            buildInventory(modified),
            {},
            template
        )
    );
});

test("Optimized aliases avoid duplicate offline image transfers and preserve protected originals", () => {
    const inventory = buildInventory(
        fixture(),

        {
            "img/soil/example.png":
                "img/soil/example.optimized.webp"
        }
    );

    assert.ok(
        !inventory.some(item =>
            item.path === "img/soil/example.png"
        )
    );

    assert.ok(
        inventory.some(item =>
            item.path === "img/soil/example.optimized.webp"
        )
    );

    assert.ok(
        PROTECTED_IMAGES.has(
            "img/banners/ic_greeting_bird.png"
        )
    );

    assert.ok(
        PROTECTED_IMAGES.has(
            "img/banners/releaf_logo_wordmark.png"
        )
    );

    assert.throws(
        () => buildInventory(
            fixture(),
            {
                "img/soil/example.png":
                    "img/soil/missing.webp"
            }
        )
    );
});

test("Service worker installs the complete versioned inventory with integrity checks", async () => {
    const h = workerHarness();

    let pending;

    h.handlers.get("install")({
        waitUntil(promise) {
            pending = promise;
        }
    });

    await pending;

    assert.ok(
        h.installed.length > 0
    );

    for (const request of h.installed) {
        assert.ok(
            request.integrity.startsWith("sha256-")
        );

        assert.equal(
            request.credentials,
            "same-origin"
        );

        assert.ok(
            request.url.startsWith(h.scope)
        );
    }
});

test("Service worker activation removes only older caches within the same application scope", async () => {
    const h = workerHarness();

    let pending;

    h.handlers.get("activate")({
        waitUntil(promise) {
            pending = promise;
        }
    });

    await pending;

    assert.deepEqual(
        h.deleted,

        [
            `releaf-static:${h.scope}:old-release`
        ]
    );
});

test("Service worker serves the application shell and optimized assets without caching unrelated requests", async () => {
    const h = workerHarness();

    function request(url, options = {}) {
        let pending = null;

        h.handlers.get("fetch")({
            request: {
                url,
                method: "GET",
                mode: "same-origin",
                headers: new Headers(),
                ...options
            },

            respondWith(promise) {
                pending = promise;
            }
        });

        return pending;
    }

    const navigation = await request(
        h.scope,

        {
            mode: "navigate"
        }
    );

    assert.match(
        await navigation.text(),
        /index\.html/
    );

    const optimized = await request(
        `${h.scope}img/soil/example.png`
    );

    assert.match(
        await optimized.text(),
        /example\.optimized\.webp/
    );

    assert.equal(
        request(
            "https://another-site.test/resource"
        ),
        null
    );

    assert.equal(
        request(
            `${h.scope}data/about_content.js`
        ),
        null
    );

    assert.equal(
        request(
            `${h.scope}js/app.js`,
            {
                method: "POST"
            }
        ),
        null
    );
});

test("Production HTML receives a restricted Content Security Policy and PWA client", () => {
    const html = productionHtml(
        '<html><head></head><body><script src="./js/app.js"></script></body></html>'
    );

    assert.match(
        html,
        /Content-Security-Policy/
    );

    assert.match(
        html,
        /js\/pwa-client\.js/
    );

    assert.match(
        CSP,
        /script-src 'self'/
    );

    assert.match(
        CSP,
        /object-src 'none'/
    );

    assert.doesNotMatch(
        CSP,
        /unsafe-eval/
    );

    assert.throws(
        () => productionHtml(
            "<html><head></head><body><script>alert(1)</script></body></html>"
        )
    );
});

test("Local font build includes licensed font files and both local font families", () => {
    const patterns = localFontPatterns();

    for (const family of ["manrope", "dm-sans"]) {
        assert.ok(
            patterns.some(item =>
                item.to === `fonts/${family}/wght.css`
            )
        );

        assert.ok(
            patterns.some(item =>
                item.to === `fonts/${family}/LICENSE.txt`
            )
        );

        assert.ok(
            patterns.some(item =>
                item.to.startsWith(`fonts/${family}/files/`) &&
                item.to.endsWith(".woff2")
            )
        );
    }

    for (const item of patterns) {
        assert.ok(
            existsSync(item.from)
        );
    }
});

test("Production and development remain separated with accessible PWA integration", () => {
    const dev = read(
        "webpack.config.dev.js"
    );

    const prod = read(
        "webpack.config.prod.js"
    );

    const html = read(
        "index.html"
    );

    const css = read(
        "css/components/pwa.css"
    );

    assert.match(
        dev,
        /localFontPatterns/
    );

    assert.doesNotMatch(
        dev,
        /ProductionReleasePlugin/
    );

    assert.match(
        prod,
        /new ProductionReleasePlugin/
    );

    assert.match(
        prod,
        /new ReleafIconsPlugin/
    );

    assert.match(
        html,
        /fonts\/manrope\/wght\.css/
    );

    assert.match(
        html,
        /fonts\/dm-sans\/wght\.css/
    );

    assert.match(
        html,
        /css\/components\/pwa\.css/
    );

    assert.doesNotMatch(
        html,
        /fonts\.googleapis\.com|fonts\.gstatic\.com/
    );

    assert.match(css, /:focus-visible/);

    assert.match(
        css,
        /prefers-reduced-motion/
    );

    assert.match(
        css,
        /\[hidden\]/
    );

    assert.match(
        css,
        /repeat\(4, minmax\(0, 1fr\)\)/
    );
});
