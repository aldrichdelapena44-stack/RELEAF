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

test("Recommended Plants preserves the original duplicate and omission", async () => {
  const recommendedPlants = await loadDataset(
    "recommended_plants.js",
    "recommendedPlants"
  );

  const plants = await loadDataset(
    "plants.js",
    "plants"
  );

  assert.equal(
    recommendedPlants.length,
    3
  );

  const placements = recommendedPlants.flatMap(
    group => group.plantIds
  );

  assert.equal(
    placements.length,
    30
  );

  assert.equal(
    new Set(placements).size,
    29
  );

  assert.equal(
    placements.filter(
      id => id === "lettuce"
    ).length,
    2
  );

  assert.equal(
    placements.includes("mustard_greens"),
    false
  );

  assert.equal(
    plants.some(
      plant => plant.id === "mustard_greens"
    ),
    true
  );

  const lettuceGroups = recommendedPlants
    .filter(group =>
      group.plantIds.includes("lettuce")
    )
    .map(group => group.id)
    .sort();

  assert.deepEqual(
    lettuceGroups,
    ["cool", "dry"]
  );

  assert.deepEqual(
    plants
      .filter(
        plant => !placements.includes(plant.id)
      )
      .map(plant => plant.id),
    ["mustard_greens"]
  );
});

test("Seasonal Guide preserves its original non-clickable crop behavior", async () => {
  const seasons = await loadDataset(
    "seasons.js",
    "seasons"
  );

  assert.equal(
    seasons.length,
    3
  );

  const crops = seasons.flatMap(
    season => season.crops
  );

  assert.equal(
    crops.length,
    18
  );

  for (const crop of crops) {
    assert.equal(
      crop.opensDetail,
      false
    );

    assert.equal(
      crop.detailRoute,
      null
    );
  }
});

test("About contact information remains unauthorized for display", async () => {
  const aboutContent = await loadDataset(
    "about_content.js",
    "aboutContent"
  );

  assert.equal(
    aboutContent.displayContacts,
    false
  );

  assert.equal(
    snapshot.contactVisibility.allowedToRender,
    false
  );
});
