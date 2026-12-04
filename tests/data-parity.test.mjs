import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

import {
  PROJECT_ROOT,
  readSnapshot,
  readText,
  sha256
} from "../tools/audit_android_assets.mjs";

const snapshot = readSnapshot();

const dataDirectory = path.join(
  PROJECT_ROOT,
  "data"
);

const androidSource = process.env.RELEAF_ANDROID_SRC
  ? path.resolve(process.env.RELEAF_ANDROID_SRC)
  : null;

const skipSource = androidSource
  ? false
  : "RELEAF_ANDROID_SRC is not set; fresh extraction skipped.";

const temporaryDirectories = [];

let freshDirectory = null;

function makeTemporaryDirectory(prefix) {
  const directory = fs.mkdtempSync(
    path.join(os.tmpdir(), prefix)
  );

  temporaryDirectories.push(directory);

  return directory;
}

after(() => {
  for (const directory of temporaryDirectories) {
    fs.rmSync(directory, {
      recursive: true,
      force: true
    });
  }
});

async function readDataset(directory, filename, metadata) {
  assert.match(filename, /^[a-z0-9_]+\.js$/);

  const source = readText(
    path.join(directory, filename)
  );

  const url =
    "data:text/javascript;base64," +
    Buffer.from(source, "utf8").toString("base64");

  const module = await import(url);

  assert.ok(
    Object.hasOwn(module, metadata.exportName),
    `Missing named export: ${filename}`
  );

  assert.ok(
    Object.hasOwn(module, "default"),
    `Missing default export: ${filename}`
  );

  const data = module[metadata.exportName];

  assert.strictEqual(
    module.default,
    data,
    `Default export differs: ${filename}`
  );

  assert.equal(
    sha256(JSON.stringify(data)),
    metadata.sha256,
    `Dataset SHA-256 differs: ${filename}`
  );

  return data;
}

function extractFresh() {
  if (freshDirectory !== null) {
    return freshDirectory;
  }

  assert.ok(
    androidSource,
    "Android source is required."
  );

  const directory = makeTemporaryDirectory(
    "releaf-parity-"
  );

  const tools = path.join(directory, "tools");

  fs.mkdirSync(tools);

  const extractor = path.join(
    tools,
    "extract_android_data.mjs"
  );

  fs.copyFileSync(
    path.join(
      PROJECT_ROOT,
      "tools",
      "extract_android_data.mjs"
    ),
    extractor
  );

  const result = spawnSync(
    process.execPath,
    [extractor, androidSource],
    {
      cwd: directory,
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024
    }
  );

  if (result.error) {
    throw result.error;
  }

  assert.equal(
    result.status,
    0,
    result.stderr || result.stdout
  );

  assert.match(
    result.stdout,
    /EXTRACTION COMPLETED/
  );

  freshDirectory = path.join(
    directory,
    "data"
  );

  return freshDirectory;
}

function freshSnapshot() {
  return JSON.parse(
    readText(
      path.join(
        extractFresh(),
        "counts-snapshot.json"
      )
    )
  );
}

async function compareDataset(filename) {
  const currentMetadata =
    snapshot.datasets[filename];

  const freshMetadata =
    freshSnapshot().datasets[filename];

  assert.ok(
    currentMetadata,
    `Current dataset missing: ${filename}`
  );

  assert.ok(
    freshMetadata,
    `Fresh dataset missing: ${filename}`
  );

  const current = await readDataset(
    dataDirectory,
    filename,
    currentMetadata
  );

  const fresh = await readDataset(
    extractFresh(),
    filename,
    freshMetadata
  );

  assert.equal(
    currentMetadata.exportName,
    freshMetadata.exportName,
    `Export name changed: ${filename}`
  );

  assert.deepEqual(
    currentMetadata.counts,
    freshMetadata.counts,
    `Record counts changed: ${filename}`
  );

  assert.equal(
    sha256(JSON.stringify(current)),
    sha256(JSON.stringify(fresh)),
    `Fresh Android content differs: ${filename}`
  );

  return current;
}

test("All 20 local dataset exports and hashes are valid", async () => {
  const entries = Object.entries(
    snapshot.datasets
  );

  assert.equal(entries.length, 20);

  const moduleDirectory =
    makeTemporaryDirectory("releaf-exports-");

  fs.writeFileSync(
    path.join(moduleDirectory, "package.json"),
    JSON.stringify({ type: "module" })
  );

  for (const [filename, metadata] of entries) {
    await readDataset(
      dataDirectory,
      filename,
      metadata
    );

    fs.copyFileSync(
      path.join(dataDirectory, filename),
      path.join(moduleDirectory, filename)
    );
  }

  fs.copyFileSync(
    path.join(dataDirectory, "content.js"),
    path.join(moduleDirectory, "content.js")
  );

  const central = await import(
    pathToFileURL(
      path.join(moduleDirectory, "content.js")
    ).href
    );

  for (const [filename, metadata] of entries) {
    assert.ok(
      Object.hasOwn(central, metadata.exportName),
      `Central export missing: ${filename}`
    );

    assert.equal(
      sha256(
        JSON.stringify(
          central[metadata.exportName]
        )
      ),
      metadata.sha256,
      `Central export differs: ${filename}`
    );
  }
});

test(
  "Plants match fresh Android extraction",
  { skip: skipSource },
  async () => {
    const plants = await compareDataset(
      "plants.js"
    );

    assert.equal(plants.length, 30);

    assert.equal(
      new Set(plants.map(plant => plant.id)).size,
      30
    );

    assert.equal(
      plants.reduce(
        (sum, plant) =>
          sum + plant.careSteps.length,
        0
      ),
      90
    );

    assert.ok(
      plants.every(
        plant => plant.careSteps.length === 3
      )
    );
  }
);

test(
  "Pests match fresh Android extraction",
  { skip: skipSource },
  async () => {
    const pests = await compareDataset(
      "pests.js"
    );

    assert.equal(pests.length, 30);

    assert.equal(
      new Set(pests.map(pest => pest.id)).size,
      30
    );

    assert.ok(
      pests.every(
        pest =>
          typeof pest.commonInfo === "string" &&
          pest.commonInfo.length > 0 &&
          typeof pest.characteristicsInfo === "string" &&
          pest.characteristicsInfo.length > 0
      )
    );
  }
);

test(
  "Waste data matches fresh Android extraction",
  { skip: skipSource },
  async () => {
    const waste = await compareDataset(
      "waste.js"
    );

    assert.equal(waste.length, 3);

    assert.deepEqual(
      waste.map(category => category.examples.length),
      [10, 8, 8]
    );

    for (const filename of [
      "waste_segregation.js",
      "recyclable_materials.js",
      "recycling_practices.js",
      "recycling_tips.js"
    ]) {
      await compareDataset(filename);
    }
  }
);

test(
  "Soil data matches fresh Android extraction",
  { skip: skipSource },
  async () => {
    const soil = await compareDataset(
      "soil.js"
    );

    assert.equal(soil.topics.length, 5);

    assert.equal(
      soil.detailBranchOrder.length,
      5
    );

    assert.equal(
      soil.fallbackTopic,
      "loam"
    );

    for (const topic of soil.topics) {
      assert.equal(topic.detail.id, topic.id);
    }
  }
);

test(
  "All 20 datasets match fresh Android extraction",
  { skip: skipSource },
  async () => {
    const fresh = freshSnapshot();

    const names = Object.keys(
      snapshot.datasets
    ).sort();

    assert.equal(names.length, 20);

    assert.deepEqual(
      Object.keys(fresh.datasets).sort(),
      names
    );

    for (const filename of names) {
      await compareDataset(filename);
    }
  }
);

test(
  "Manifest Activity inventory and routes remain unchanged",
  { skip: skipSource },
  () => {
    const fresh = freshSnapshot();

    assert.equal(
      fresh.manifest.length,
      43
    );

    assert.equal(
      fresh.manifest.filter(
        activity => !activity.legacy
      ).length,
      41
    );

    assert.deepEqual(
      fresh.manifest
        .filter(activity => activity.legacy)
        .map(activity => activity.name)
        .sort(),
      [
        "FaqDetailActivity",
        "SeasonalPlantingActivity"
      ]
    );

    const currentRoutes = new Map(
      snapshot.manifest.map(activity => [
        activity.name,
        activity.route
      ])
    );

    for (const activity of fresh.manifest) {
      assert.ok(
        currentRoutes.has(activity.name),
        `Unexpected Activity: ${activity.name}`
      );

      assert.equal(
        activity.route,
        currentRoutes.get(activity.name),
        `Route mismatch: ${activity.name}`
      );
    }

    assert.deepEqual(
      fresh.manifest,
      snapshot.manifest
    );
  }
);
