import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

import {
  PROJECT_ROOT,
  readSnapshot,
  readText,
  sha256
} from "../tools/audit_android_assets.mjs";

const snapshot = readSnapshot();

async function loadDataset(filename, exportName) {
  const source = readText(
    path.join(PROJECT_ROOT, "data", filename)
  );

  const module = await import(
  "data:text/javascript;base64," +
  Buffer.from(source, "utf8").toString("base64")
    );

  assert.ok(
    Object.hasOwn(module, exportName)
  );

  const data = module[exportName];

  assert.equal(
    sha256(JSON.stringify(data)),
    snapshot.datasets[filename].sha256,
    `Hash mismatch: ${filename}`
  );

  return data;
}

const expectedDays = Object.freeze({
  eggplant: 75,
  tomato: 70,
  string_beans: 55,
  okra: 50,
  pechay: 30,
  chili_pepper: 80,
  bell_pepper: 75,
  bitter_gourd: 60,
  mustard_greens: 40,
  peanut: 120,

  squash: 50,
  cucumber: 55,
  kangkong: 25,
  rice: 120,
  corn: 75,
  alugbati: 35,
  bottle_gourd: 65,
  ridge_gourd: 60,
  sweet_potato: 120,
  taro: 240,

  lettuce: 45,
  broccoli: 70,
  radish: 30,
  cabbage: 75,
  carrot: 70,
  chinese_cabbage: 60,
  cauliflower: 80,
  celery: 90,
  snow_pea: 60,
  potato: 90
});

test("All 30 Android harvest-day mappings are preserved", async () => {
  const harvestData = await loadDataset(
    "harvest_data.js",
    "harvestData"
  );

  const plants = await loadDataset(
    "plants.js",
    "plants"
  );

  assert.equal(
    harvestData.records.length,
    30
  );

  const records = new Map();

  for (const record of harvestData.records) {
    assert.ok(
      !records.has(record.id),
      `Duplicate harvest ID: ${record.id}`
    );

    assert.ok(
      Number.isInteger(record.daysToHarvest) &&
      record.daysToHarvest > 0,
      `Invalid harvest days: ${record.id}`
    );

    assert.ok(
      typeof record.harvestDescription === "string" &&
      record.harvestDescription.trim().length > 0,
      `Missing harvest description: ${record.id}`
    );

    records.set(
      record.id,
      record.daysToHarvest
    );
  }

  assert.deepEqual(
    [...records.keys()].sort(),
    Object.keys(expectedDays).sort()
  );

  assert.deepEqual(
    [...records.keys()].sort(),
    plants.map(plant => plant.id).sort()
  );

  for (const [id, days] of Object.entries(expectedDays)) {
    assert.equal(
      records.get(id),
      days,
      `Incorrect harvest days: ${id}`
    );
  }
});

test("Unknown plant harvest fallback remains 60 days", async () => {
  const harvestData = await loadDataset(
    "harvest_data.js",
    "harvestData"
  );

  assert.equal(
    harvestData.fallback.daysToHarvest,
    60
  );

  assert.ok(
    typeof harvestData.fallback.harvestDescription === "string" &&
    harvestData.fallback.harvestDescription.trim().length > 0
  );

  assert.equal(
    harvestData.records.some(
      record => record.id === "__unknown_test_plant__"
    ),
    false
  );

  const selected =
    harvestData.records.find(
      record => record.id === "__unknown_test_plant__"
    ) ?? harvestData.fallback;

  assert.equal(
    selected.daysToHarvest,
    60
  );
});
