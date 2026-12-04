import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

import {
  PROJECT_ROOT,
  readSnapshot,
  readText,
  imageDestination,
  sha256,
  walk
} from "../tools/audit_android_assets.mjs";

const snapshot = readSnapshot();

const androidSource = process.env.RELEAF_ANDROID_SRC
  ? path.resolve(process.env.RELEAF_ANDROID_SRC)
  : null;

const skipSource = androidSource
  ? false
  : "RELEAF_ANDROID_SRC is not set; Android binary comparison skipped.";

const protectedHashes = Object.freeze({
  "img/banners/ic_greeting_bird.png":
    "f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe",

  "img/banners/releaf_logo_wordmark.png":
    "021d764d23eec2e5cf8e49029be248927e22c15dddd4bf5a413785ca97422800",

  "img/banners/splash_bottom_art.png":
    "9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6"
});

async function readDataset(filename, metadata) {
  const source = readText(
    path.join(PROJECT_ROOT, "data", filename)
  );

  const module = await import(
  "data:text/javascript;base64," +
  Buffer.from(source, "utf8").toString("base64")
    );

  const data = module[metadata.exportName];

  assert.notEqual(
    data,
    undefined,
    `Missing dataset export: ${filename}`
  );

  assert.equal(
    sha256(JSON.stringify(data)),
    metadata.sha256,
    `Dataset hash mismatch: ${filename}`
  );

  return data;
}

function samePaths(a, b) {
  return JSON.stringify([...a].sort()) ===
    JSON.stringify([...b].sort());
}

function verifyRegularFile(image) {
  const absolute = imageDestination(image);

  assert.ok(
    fs.existsSync(absolute),
    `Missing asset: ${image}`
  );

  assert.ok(
    fs.statSync(absolute).isFile(),
    `Asset is not a regular file: ${image}`
  );

  assert.ok(
    fs.statSync(absolute).size > 0,
    `Empty asset: ${image}`
  );

  return absolute;
}

test("All 137 generated data image paths exist", async () => {
  const imagePaths = new Set();

  const references = new Map(
    snapshot.assetAudit.references
      .filter(resource => resource.image)
      .map(resource => [
        resource.image,
        resource
      ])
  );

  function visit(value, location) {
    if (
      value === null ||
      typeof value !== "object"
    ) {
      return;
    }

    // The Android string dictionary contains a text
    // label named "image", not an asset record.
    if (
      Object.hasOwn(value, "image") &&
      location !== "app_content.js.strings"
    ) {
      assert.equal(
        typeof value.image,
        "string",
        `Invalid image path: ${location}`
      );

      const reference = references.get(value.image);

      assert.ok(
        reference,
        `Image has no audited resource: ${location}`
      );

      assert.equal(
        value.drawable,
        reference.drawable
      );

      assert.equal(
        value.androidResourceType,
        reference.androidResourceType
      );

      assert.ok(
        Array.isArray(value.androidResourceFiles)
      );

      assert.ok(
        samePaths(
          value.androidResourceFiles,
          reference.androidResourceFiles
        ),
        `Image source mismatch: ${location}`
      );

      verifyRegularFile(value.image);

      imagePaths.add(value.image);
    }

    if (Array.isArray(value)) {
      value.forEach(
        (item, index) =>
          visit(item, `${location}[${index}]`)
      );

      return;
    }

    for (const [key, item] of Object.entries(value)) {
      visit(item, `${location}.${key}`);
    }
  }

  const entries = Object.entries(
    snapshot.datasets
  );

  assert.equal(entries.length, 20);

  for (const [filename, metadata] of entries) {
    const data = await readDataset(
      filename,
      metadata
    );

    visit(data, filename);
  }

  assert.equal(
    imagePaths.size,
    137
  );
});

test("Approved assets exist and protected images are unchanged", () => {
  const destinations = new Set();

  for (const resource of snapshot.assetAudit.references) {
    if (
      resource.disposition !== "copy-original-image" &&
      resource.disposition !== "convert-vector-to-svg"
    ) {
      continue;
    }

    assert.ok(
      resource.image,
      `Missing destination: ${resource.drawable}`
    );

    assert.ok(
      !destinations.has(resource.image),
      `Duplicate destination: ${resource.image}`
    );

    destinations.add(resource.image);

    const absolute = verifyRegularFile(
      resource.image
    );

    if (resource.image.endsWith(".png")) {
      const bytes = fs.readFileSync(absolute);

      assert.ok(bytes.length >= 33);

      assert.equal(
        bytes.subarray(0, 8).toString("hex"),
        "89504e470d0a1a0a",
        `Invalid PNG: ${resource.image}`
      );
    }

    if (resource.image.endsWith(".svg")) {
      const svg = readText(absolute);

      assert.match(
        svg,
        /^<svg\b/
      );

      assert.match(
        svg,
        /<\/svg>\s*$/
      );
    }
  }

  assert.equal(
    [...destinations].filter(
      image => image.endsWith(".png")
    ).length,
    143
  );

  assert.equal(
    [...destinations].filter(
      image => image.endsWith(".svg")
    ).length,
    21
  );

  for (const [image, expectedHash] of Object.entries(
    protectedHashes
  )) {
    const absolute = verifyRegularFile(image);

    assert.equal(
      sha256(fs.readFileSync(absolute)),
      expectedHash,
      `Protected image changed: ${image}`
    );

    destinations.add(image);
  }

  const actualImages = walk(
    path.join(PROJECT_ROOT, "img")
  )
    .filter(filename =>
      /\.(png|svg)$/i.test(filename)
    )
    .map(filename =>
      path.relative(PROJECT_ROOT, filename)
        .split(path.sep)
        .join("/")
    )
    .sort();

  assert.deepEqual(
    actualImages,
    [...destinations].sort(),
    "Missing or unexpected PNG/SVG files."
  );
});

test(
  "Copied assets match Android source and need no additional copying",
  { skip: skipSource },
  () => {
    const result = spawnSync(
      process.execPath,
      [
        path.join(
          PROJECT_ROOT,
          "tools",
          "copy_android_assets.mjs"
        ),

        androidSource,

        "--choose=drawable:soil_loam=res/drawable-nodpi/soil_loam.png",

        "--choose=drawable:soil_nutrients=res/drawable-nodpi/soil_nutrients.png"
      ],
      {
        cwd: PROJECT_ROOT,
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
      /DRY-RUN FINISHED\. No image files written\./
    );

    const expected = {
      plannedPngTargets: 143,
      plannedSvgTargets: 21,
      newPngCopies: 0,
      newSvgConversions: 0,
      retainedProtected: 2,
      retainedIdentical: 162,
      protectedMismatches: 1,
      uniqueDataImagePaths: 137,
      dataImagesMissingCurrently: 0,
      dataImagesWithoutApprovedOperation: 0,
      blockingIssues: 0
    };

    for (const [name, count] of Object.entries(expected)) {
      const pattern = new RegExp(
        `\\b${name}[^\\r\\n]*?\\b${count}\\b`
      );

      assert.match(
        result.stdout,
        pattern,
        `Unexpected post-copy result: ${name}`
      );
    }
  }
);
