import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);

const common = require("../webpack.common.js");

const releaseSource = readFileSync(
    new URL("../build/production-release.cjs", import.meta.url),
    "utf8"
);

test("FIX3 preserves js/app.js and uniquely names initial chunks", () => {
    assert.deepEqual(common.entry.app, {
        import: "./js/app.js",
        filename: "js/app.js"
    });

    assert.equal(
        common.output.filename,
        "js/[name].[id].[contenthash:8].js"
    );

    assert.equal(
        common.output.chunkFilename,
        "js/[name].[contenthash:8].js"
    );
});

test("Production CSP permits Firebase Authentication endpoints", () => {
    assert.match(releaseSource, /https:\/\/identitytoolkit\.googleapis\.com/);
    assert.match(releaseSource, /https:\/\/securetoken\.googleapis\.com/);
});