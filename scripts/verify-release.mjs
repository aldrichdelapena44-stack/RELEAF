/**
 * RELEAF - Final Production Release Verification
 *
 * Node.js verification only.
 * Never import this module into the browser application.
 */

import assert from "node:assert/strict";

import {
    readFileSync,
    readdirSync,
    existsSync
} from "node:fs";

import {
    join,
    relative,
    resolve
} from "node:path";

import {
    fileURLToPath
} from "node:url";

import {
    createHash
} from "node:crypto";

import {
    createRequire
} from "node:module";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";

import {
    completedEducationalActivities
} from "../js/pages/educational-pages.mjs";

import {
    INFO_ROUTES
} from "../js/pages/info/info-pages.mjs";

import {
    MEDIA_ROUTES
} from "../js/pages/media/media-pages.mjs";

const require = createRequire(import.meta.url);

const sharp = require("sharp");

const {
    PROTECTED_IMAGES,
    buildInventory,
    releaseVersion,
    renderWorker
} = require("../build/release-tools.cjs");

const root = fileURLToPath(
    new URL("../", import.meta.url)
);

const dist = join(root, "dist");

function read(relativePath) {
    return readFileSync(
        join(root, relativePath)
    );
}

function readJson(relativePath) {
    return JSON.parse(
        read(relativePath).toString("utf8")
    );
}

function sha256(value, encoding = "hex") {
    return createHash("sha256")
        .update(value)
        .digest(encoding);
}

function pass(message) {
    console.log(`PASS: ${message}`);
}

function walk(directory) {
    const files = [];

    for (const entry of readdirSync(
        directory,
        { withFileTypes: true }
    )) {

        const filename = join(
            directory,
            entry.name
        );

        if (entry.isSymbolicLink()) {
            throw new Error(
                "Unexpected symbolic link in production output."
            );
        }

        if (entry.isDirectory()) {
            files.push(...walk(filename));

        } else if (entry.isFile()) {
            files.push(filename);
        }
    }

    return files;
}

async function loadDataset(filename) {

    assert.match(
        filename,
        /^[a-z0-9_]+\.js$/
    );

    const source = read(
        `data/${filename}`
    ).toString("utf8");

    return import(
        "data:text/javascript;base64," +
        Buffer.from(source, "utf8").toString("base64")
    );
}

console.log("");
console.log("RELEAF - FINAL RELEASE VERIFICATION");
console.log("===================================");

/* =========================================================
   1. ORIGINAL DATASET INTEGRITY
   ========================================================= */

const snapshot = readJson(
    "data/counts-snapshot.json"
);

const datasetEntries = Object.entries(
    snapshot.datasets
);

assert.equal(
    datasetEntries.length,
    20,
    "Unexpected original dataset inventory."
);

const datasets = new Map();

for (const [filename, metadata] of datasetEntries) {

    const module = await loadDataset(filename);

    const content = module[
        metadata.exportName
    ];

    assert.notEqual(
        content,
        undefined,
        `Missing dataset export: ${filename}`
    );

    const calculated = sha256(
        JSON.stringify(content)
    );

    assert.equal(
        calculated,
        metadata.sha256,
        `Dataset integrity mismatch: ${filename}`
    );

    datasets.set(
        filename,
        content
    );

    pass(`Original dataset: ${filename}`);
}

/* =========================================================
   2. EDUCATIONAL INVENTORY
   ========================================================= */

const plants = datasets.get("plants.js");
const pests = datasets.get("pests.js");

const seasons = datasets.get("seasons.js");

const recommendations = datasets.get(
    "recommended_plants.js"
);

const soil = datasets.get("soil.js");

const waste = datasets.get("waste.js");

const materials = datasets.get(
    "recyclable_materials.js"
);

const practices = datasets.get(
    "recycling_practices.js"
);

const guidance = datasets.get(
    "pest_guidance.js"
);

assert.equal(plants.length, 30);

assert.equal(
    plants.reduce(
        (total, plant) =>
            total + plant.careSteps.length,
        0
    ),
    90
);

assert.equal(pests.length, 30);

assert.equal(seasons.length, 3);

assert.equal(
    seasons.reduce(
        (total, season) =>
            total + season.crops.length,
        0
    ),
    18
);

assert.equal(
    recommendations.flatMap(
        group => group.plantIds
    ).length,
    30
);

assert.equal(
    soil.topics.length,
    5
);

assert.equal(waste.length, 3);

assert.equal(
    waste.reduce(
        (total, category) =>
            total + category.examples.length,
        0
    ),
    26
);

assert.equal(materials.length, 5);

assert.equal(
    materials.reduce(
        (total, group) =>
            total + group.examples.length,
        0
    ),
    16
);

assert.equal(practices.steps.length, 4);

assert.equal(guidance.causes.length, 8);

assert.equal(guidance.prevention.length, 12);

assert.equal(guidance.techniques.length, 12);

assert.equal(
    datasets.get("waste_segregation.js").length,
    10
);

assert.equal(
    datasets.get("recycling_tips.js").length,
    10
);

assert.equal(
    datasets.get("faqs.js").length,
    6
);

assert.equal(
    datasets.get("terms_content.js").clauses.length,
    9
);

assert.equal(
    datasets.get("search_topics.js").length,
    84
);

assert.equal(
    datasets.get("notification_defaults.js").length,
    3
);

assert.equal(
    datasets.get("harvest_data.js").records.length,
    30
);

assert.equal(
    datasets.get(
        "pest_identification_guide.js"
    ).blocks.length,
    9
);

pass("Original educational inventory");

/* =========================================================
   3. WEBSITE ROUTE COVERAGE
   ========================================================= */

const implemented = [
    "MainActivity",
    "HomeActivity",
    "ProfileSetupActivity",

    ...completedEducationalActivities(),

    ...INFO_ROUTES,

    ...MEDIA_ROUTES
];

const manifestRoutes = snapshot.manifest.filter(
    record =>
        typeof record.route === "string" &&
        record.route.startsWith("#/")
);

assert.equal(implemented.length, 40);

assert.equal(
    new Set(implemented).size,
    40
);

assert.equal(manifestRoutes.length, 40);

assert.deepEqual(
    [...implemented].sort(),

    manifestRoutes.map(
        record => record.name
    ).sort()
);

const parameters = {
    PlantDetailActivity: {
        id: plants[0].id
    },

    PlantCareDetailActivity: {
        id: plants[0].id
    },

    PestDetailActivity: {
        id: pests[0].id
    },

    SeasonDetailActivity: {
        id: seasons[0].id
    },

    SoilDetailActivity: {
        topic: soil.topics[0].id
    },

    ImageViewerActivity: {
        id: "media-release-audit"
    },

    VideoViewerActivity: {
        id: "media-release-audit"
    }
};

for (const record of manifestRoutes) {

    const params = parameters[record.name] ?? {};

    const href = hrefFor(
        record.name,
        params
    );

    const result = matchRoute(href);

    assert.equal(
        result.kind,
        "route",
        record.name
    );

    assert.equal(
        result.route.activity,
        record.name
    );

    for (const [key, value] of Object.entries(params)) {

        assert.equal(
            result.params[key],
            value
        );
    }
}

pass("All 40 website route equivalents");

/* =========================================================
   4. ACTUAL OFFLINE RELEASE INTEGRITY
   ========================================================= */

const report = readJson(
    "dist/release-report.json"
);

assert.match(
    report.release,
    /^[a-f0-9]{24}$/
);

assert.ok(
    Array.isArray(report.offlineAssets)
);

const outputFiles = walk(dist);

const assets = new Map(
    outputFiles.map(filename => [
        relative(dist, filename)
            .split("\\")
            .join("/"),

        readFileSync(filename)
    ])
);

const actualInventory = buildInventory(
    assets,
    report.aliases
);

assert.deepEqual(
    actualInventory,
    report.offlineAssets,
    "Compiled offline inventory differs from the release report."
);

assert.equal(
    report.cachedAssetCount,
    actualInventory.length
);

assert.equal(
    report.cachedBytes,

    actualInventory.reduce(
        (total, record) =>
            total + record.bytes,
        0
    )
);

for (const asset of actualInventory) {

    const file = assets.get(
        asset.path
    );

    assert.ok(
        file,
        `Missing offline asset: ${asset.path}`
    );

    assert.equal(
        file.length,
        asset.bytes
    );

    assert.equal(
        `sha256-${sha256(file, "base64")}`,
        asset.integrity
    );
}

pass(
    `${actualInventory.length} offline asset integrity hashes`
);

/* Verify service worker matches the final release. */

const workerTemplate = read(
    "service-worker.js"
).toString("utf8");

const expectedVersion = releaseVersion(
    actualInventory,
    report.aliases,
    workerTemplate
);

assert.equal(
    report.release,
    expectedVersion
);

const expectedWorker = renderWorker(
    workerTemplate,
    expectedVersion,
    actualInventory,
    report.aliases
);

assert.equal(
    read("dist/service-worker.js").toString("utf8"),
    expectedWorker
);

pass("Generated service worker and release version");

/* =========================================================
   5. PROTECTED IMAGES AND OPTIMIZED DERIVATIVES
   ========================================================= */

for (const filename of PROTECTED_IMAGES) {

    assert.equal(
        sha256(read(filename)),
        sha256(read(`dist/${filename}`)),
        `Protected image changed: ${filename}`
    );
}

pass("Protected original branding and illustrations");

let actualSavings = 0;

for (const item of report.optimized) {

    assert.equal(
        report.aliases[item.original],
        item.derivative
    );

    const original = read(
        item.original
    );

    const copiedOriginal = read(
        `dist/${item.original}`
    );

    const optimized = read(
        `dist/${item.derivative}`
    );

    assert.equal(
        sha256(original),
        sha256(copiedOriginal)
    );

    assert.equal(
        original.length,
        item.originalBytes
    );

    assert.equal(
        optimized.length,
        item.optimizedBytes
    );

    assert.ok(
        optimized.length <
        original.length * 0.9
    );

    const metadata = await sharp(
        optimized
    ).metadata();

    assert.equal(
        metadata.format,
        "webp"
    );

    actualSavings +=
        original.length - optimized.length;
}

assert.equal(
    actualSavings,
    report.imageBytesSaved
);

pass(
    `${report.optimized.length} optimized images`
);

/* =========================================================
   6. MANIFEST, LOCAL FONTS AND APPLICATION ICONS
   ========================================================= */

const manifest = readJson(
    "dist/site.webmanifest"
);

assert.equal(
    manifest.scope,
    "./"
);

assert.equal(
    manifest.display,
    "standalone"
);

assert.equal(
    manifest.theme_color,
    "#273628"
);

for (const size of [192, 512]) {

    const icon = manifest.icons.find(
        record =>
            record.sizes === `${size}x${size}`
    );

    assert.ok(icon);

    const filename = icon.src.replace(
        /^\.\//,
        ""
    );

    assert.ok(
        assets.has(filename)
    );

    const metadata = await sharp(
        assets.get(filename)
    ).metadata();

    assert.equal(metadata.width, size);
    assert.equal(metadata.height, size);
    assert.equal(metadata.format, "png");
}

for (const family of ["manrope", "dm-sans"]) {

    assert.ok(
        assets.has(
            `fonts/${family}/wght.css`
        )
    );

    assert.ok(
        assets.has(
            `fonts/${family}/LICENSE.txt`
        )
    );

    assert.ok(
        actualInventory.some(
            item =>
                item.path.startsWith(
                    `fonts/${family}/files/`
                ) &&
                item.path.endsWith(".woff2")
        )
    );
}

const html = read(
    "dist/index.html"
).toString("utf8");

assert.match(
    html,
    /Content-Security-Policy/i
);

assert.match(
    html,
    /site\.webmanifest/
);

assert.match(
    html,
    /js\/pwa-client\.js/
);

assert.doesNotMatch(
    html,
    /fonts\.googleapis\.com|fonts\.gstatic\.com/
);

pass("PWA manifest, application icons and local fonts");

/* =========================================================
   7. PRODUCTION FILE BOUNDARY
   ========================================================= */

for (const filename of assets.keys()) {

    assert.doesNotMatch(
        filename,
        /^(data|tests|scripts|build|node_modules|docs)\//
    );

    assert.doesNotMatch(
        filename,
        /\.map$/i
    );

    assert.doesNotMatch(
        filename,
        /(^|\/)about_content\.js$/i
    );

    assert.doesNotMatch(
        filename,
        /(^|\/)package(?:-lock)?\.json$/i
    );
}

pass("Production source and private-data boundary");

console.log("");
console.log("FINAL RELEASE SUMMARY");
console.log("---------------------");

console.log(
    `Release ID: ${report.release}`
);

console.log(
    `Original datasets: ${datasetEntries.length}`
);

console.log(
    `Website route equivalents: ${implemented.length}`
);

console.log(
    `Offline assets: ${report.cachedAssetCount}`
);

console.log(
    `Offline cache bytes: ${report.cachedBytes}`
);

console.log(
    `Optimized images: ${report.optimized.length}`
);

console.log(
    `Image bytes saved: ${report.imageBytesSaved}`
);

console.log("");
console.log("FINAL RELEASE VERIFICATION PASSED");

console.log(
    "Browser acceptance and redistribution authorization remain separate release gates."
);
