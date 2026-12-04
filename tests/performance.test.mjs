import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { publicAsset } = require("../build/release-tools.cjs");

const read = path => readFileSync(
    new URL(`../${path}`, import.meta.url),
    "utf8"
);

test("Route-specific page modules are dynamically imported instead of bundled into the initial shell", () => {
    const shell = read("js/components/app-shell.mjs");

    for (const modulePath of [
        "../pages/profile/profile-setup.mjs",
        "../pages/home/home-page.mjs",
        "../pages/media/media-pages.mjs",
        "../pages/info/info-pages.mjs",
        "../pages/educational-pages.mjs",
        "../pages/pending-page.mjs"
    ]) {
        assert.ok(
            shell.includes(`await import(`) && shell.includes(modulePath),
            `Expected lazy import for ${modulePath}`
        );
    }

    assert.doesNotMatch(
        shell,
        /import\s*\{\s*create(?:HomePage|MediaPage|InfoPage|EducationalPage|ProfileSetup|PendingPage)\s*\}\s*from/
    );
});

test("Asynchronous route loading ignores stale results after a newer navigation", () => {
    const shell = read("js/components/app-shell.mjs");

    assert.match(shell, /let renderRevision = 0/);
    assert.match(shell, /const revision = \+\+renderRevision/);
    assert.match(shell, /const isCurrentRender = \(\) => revision === renderRevision/);
    assert.ok(
        (shell.match(/if \(!isCurrentRender\(\)\) return;/g) ?? []).length >= 4,
        "Every asynchronous page boundary should reject stale renders"
    );
});

test("Webpack emits content-hashed async chunks and enables shared chunk splitting", () => {
    const common = read("webpack.common.js");
    const production = read("webpack.config.prod.js");

    assert.match(common, /chunkFilename:\s*['"]js\/\[name\]\.\[contenthash:8\]\.js['"]/);
    assert.match(production, /splitChunks:\s*\{/);
    assert.match(production, /chunks:\s*['"]all['"]/);
    assert.match(production, /maxAsyncRequests:\s*8/);
});

test("Versioned JavaScript route chunks are eligible for the offline release inventory", () => {
    assert.equal(publicAsset("js/home-page.a1b2c3d4.js"), true);
    assert.equal(publicAsset("js/educational-pages.9f8e7d6c.js"), true);
    assert.equal(publicAsset("js/home-page.js.map"), false);
});
