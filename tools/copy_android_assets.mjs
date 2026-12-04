/**
 * RELEAF
 * Milestone 2 - Android Asset Copy Utility
 *
 * Default mode: dry-run.
 * Explicit --apply required for writing image files.
 *
 * Requires Node.js 18+.
 * No external dependencies.
 */

import fs from "node:fs";
import path from "node:path";

import {
  PROJECT_ROOT,
  PROTECTED_IMAGES,
  auditAndroidAssets,
  imageDestination,
  printAudit,
  readText,
  sha256
} from "./audit_android_assets.mjs";

function parseArguments(args) {
  const options = {
    input: null,
    apply: false,
    choices: new Map()
  };

  for (const arg of args) {
    if (arg === "--apply") {
      options.apply = true;
      continue;
    }

    if (arg.startsWith("--choose=")) {
      const value = arg.slice("--choose=".length);

      const match = value.match(
        /^((?:drawable|mipmap):[A-Za-z0-9_]+)=(res\/[^=]+)$/
      );

      if (!match) {
        throw new Error(
          `Invalid duplicate selection: ${arg}`
        );
      }

      const key = match[1];
      const source = match[2];

      if (options.choices.has(key)) {
        throw new Error(
          `Duplicate selection supplied twice: ${key}`
        );
      }

      options.choices.set(key, source);
      continue;
    }

    if (arg.startsWith("--")) {
      throw new Error(
        `Unknown option: ${arg}`
      );
    }

    if (options.input !== null) {
      throw new Error(
        "Only one Android source path may be supplied."
      );
    }

    options.input = arg;
  }

  options.input ??= process.env.RELEAF_ANDROID_SRC;

  if (!options.input) {
    throw new Error(
      "Supply the Android source path or RELEAF_ANDROID_SRC."
    );
  }

  return options;
}

function isWithin(parent, child) {
  const relative = path.relative(parent, child);

  return relative === "" ||
    (
      !relative.startsWith(`..${path.sep}`) &&
      relative !== ".." &&
      !path.isAbsolute(relative)
    );
}

function verifySeparateRoots(androidRoot) {
  if (
    isWithin(androidRoot, PROJECT_ROOT) ||
    isWithin(PROJECT_ROOT, androidRoot)
  ) {
    throw new Error(
      "Android source and website must be separate directory trees."
    );
  }
}

function readGeneratedDataset(filename, metadata) {
  if (!/^[a-z0-9_]+\.js$/.test(filename)) {
    throw new Error(
      `Unexpected dataset filename: ${filename}`
    );
  }

  const absolute = path.join(
    PROJECT_ROOT,
    "data",
    filename
  );

  const source = readText(absolute);

  const body = source.replace(
    /^(?:\/\/[^\r\n]*\r?\n|\s+)*/,
    ""
  );

  const match = body.match(
    /^export const ([A-Za-z_$][\w$]*) = ([\s\S]+);\s*export default \1;\s*$/
  );

  if (!match) {
    throw new Error(
      `Generated dataset format not recognized: ${filename}`
    );
  }

  if (match[1] !== metadata.exportName) {
    throw new Error(
      `Export name mismatch: ${filename}`
    );
  }

  const data = JSON.parse(match[2]);

  const actualHash = sha256(
    JSON.stringify(data)
  );

  if (actualHash !== metadata.sha256) {
    throw new Error(
      `Dataset content hash mismatch: ${filename}`
    );
  }

  return data;
}

export function collectDataImagePaths(snapshot) {
  const found = new Map();

  const entries = Object.entries(
    snapshot.datasets
  );

  if (entries.length !== 20) {
    throw new Error(
      `Expected 20 generated datasets; snapshot contains ${entries.length}.`
    );
  }

  const expectedNames = entries
    .map(([filename]) => filename)
    .sort();

  const actualNames = fs.readdirSync(
    path.join(PROJECT_ROOT, "data"),
    { withFileTypes: true }
  )
    .filter(entry =>
      entry.isFile() &&
      entry.name.endsWith(".js") &&
      entry.name !== "content.js"
    )
    .map(entry => entry.name)
    .sort();

  if (
    JSON.stringify(actualNames) !==
    JSON.stringify(expectedNames)
  ) {
    throw new Error(
      "Generated data directory differs from snapshot."
    );
  }

  function visit(value, location) {
    if (
      value === null ||
      typeof value !== "object"
    ) {
      return;
    }

    if (Object.hasOwn(value, "image") && location !== "app_content.js.strings") {
      if (
        typeof value.image !== "string" ||
        !value.image.length
      ) {
        throw new Error(
          `Invalid data image path: ${location}`
        );
      }

      if (
        typeof value.drawable !== "string" ||
        !["drawable", "mipmap"].includes(
          value.androidResourceType
        ) ||
        !Array.isArray(
          value.androidResourceFiles
        )
      ) {
        throw new Error(
          `Missing image provenance: ${location}`
        );
      }

      imageDestination(value.image);

      if (!found.has(value.image)) {
        found.set(value.image, []);
      }

      found.get(value.image).push({
        location,

        drawable: value.drawable,

        androidResourceType:
        value.androidResourceType,

        androidResourceFiles:
        value.androidResourceFiles
      });
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) =>
        visit(item, `${location}[${index}]`)
      );

      return;
    }

    for (const [key, item] of Object.entries(value)) {
      visit(item, `${location}.${key}`);
    }
  }

  for (const [filename, metadata] of entries) {
    const data = readGeneratedDataset(
      filename,
      metadata
    );

    visit(data, filename);
  }

  if (found.size === 0) {
    throw new Error(
      "No data image paths found. Verification cannot pass."
    );
  }

  return found;
}

function variantsIdentical(variants) {
  return new Set(
      variants.map(variant =>
        variant.sha256
      )
    ).size === 1 &&

    new Set(
      variants.map(variant =>
        `${variant.width}x${variant.height}`
      )
    ).size === 1;
}

function chooseVariant(resource, choices, usedChoices) {
  const variants = resource.variants;

  if (!variants.length) {
    throw new Error(
      `No source file available: ${resource.key}`
    );
  }

  const explicit = choices.get(resource.key);

  if (explicit !== undefined) {
    if (variants.length < 2) {
      throw new Error(
        `Selection supplied for a non-duplicate resource: ${resource.key}`
      );
    }

    const selected = variants.find(
      variant => variant.source === explicit
    );

    if (!selected) {
      throw new Error(
        `Selected version is not a valid candidate: ${resource.key}=${explicit}`
      );
    }

    usedChoices.add(resource.key);

    return {
      selected,
      decision: "explicit-user-choice"
    };
  }

  if (variants.length === 1) {
    return {
      selected: variants[0],
      decision: "single-source"
    };
  }

  if (variantsIdentical(variants)) {
    return {
      selected: variants[0],
      decision: "identical-duplicates"
    };
  }

  throw new Error(
    `Duplicate versions differ; user choice required: ${resource.key}`
  );
}

function readOriginalBytes(root, variant) {
  const filename = path.resolve(
    root,
    variant.source
  );

  if (!isWithin(root, filename)) {
    throw new Error(
      `Source path escapes Android project: ${variant.source}`
    );
  }

  const real = fs.realpathSync(filename);

  if (!isWithin(root, real)) {
    throw new Error(
      `Source resolves outside Android project: ${variant.source}`
    );
  }

  const bytes = fs.readFileSync(real);

  if (sha256(bytes) !== variant.sha256) {
    throw new Error(
      `Source changed during audit: ${variant.source}`
    );
  }

  return bytes;
}

function prepareBytes(result, resource, variant) {
  if (
    resource.disposition ===
    "copy-original-image"
  ) {
    return readOriginalBytes(
      result.root,
      variant
    );
  }

  if (
    resource.disposition ===
    "convert-vector-to-svg"
  ) {
    // Verify the original XML did not change after audit.
    readOriginalBytes(
      result.root,
      variant
    );

    const vector = resource.vectorReports.find(
      item =>
        item.source === variant.source &&
        item.status === "convertible"
    );

    if (!vector || typeof vector.svg !== "string") {
      throw new Error(
        `SVG conversion unavailable: ${variant.source}`
      );
    }

    return Buffer.from(vector.svg, "utf8");
  }

  throw new Error(
    `Unsupported copying disposition: ${resource.disposition}`
  );
}

function samePaths(a, b) {
  return JSON.stringify([...a].sort()) ===
    JSON.stringify([...b].sort());
}

function createCopyPlan(result, options) {
  const blockers = [...result.errors];

  const operations = [];

  const destinations = new Set();
  const usedChoices = new Set();

  const protectedSet = new Set(
    PROTECTED_IMAGES
  );

  const dataImages = collectDataImagePaths(
    result.snapshot
  );

  const resourceByImage = new Map();

  for (const resource of result.resources) {
    if (!resource.image) {
      continue;
    }

    if (resourceByImage.has(resource.image)) {
      blockers.push(
        `Destination collision: ${resource.image}`
      );

      continue;
    }

    resourceByImage.set(
      resource.image,
      resource
    );
  }

  for (const [image, uses] of dataImages) {
    const resource = resourceByImage.get(image);

    if (!resource) {
      blockers.push(
        `Data image has no audited source: ${image}`
      );

      continue;
    }

    for (const use of uses) {
      if (
        use.drawable !== resource.drawable ||
        use.androidResourceType !==
        resource.androidResourceType ||
        !samePaths(
          use.androidResourceFiles,
          resource.androidResourceFiles
        )
      ) {
        blockers.push(
          `Data image provenance mismatch: ${use.location}`
        );
      }
    }
  }

  for (const resource of result.resources) {
    if (!resource.image) {
      continue;
    }

    if (
      ![
        "copy-original-image",
        "convert-vector-to-svg"
      ].includes(resource.disposition)
    ) {
      continue;
    }

    if (destinations.has(resource.image)) {
      blockers.push(
        `Duplicate destination: ${resource.image}`
      );

      continue;
    }

    destinations.add(resource.image);

    try {
      const destination = imageDestination(
        resource.image
      );

      const {
        selected,
        decision
      } = chooseVariant(
        resource,
        options.choices,
        usedChoices
      );

      const bytes = prepareBytes(
        result,
        resource,
        selected
      );

      const outputHash = sha256(bytes);

      if (protectedSet.has(resource.image)) {
        if (!fs.existsSync(destination)) {
          throw new Error(
            `Protected website image is missing: ${resource.image}`
          );
        }

        const existingHash = sha256(
          fs.readFileSync(destination)
        );

        operations.push({
          key: resource.key,
          source: selected.source,
          image: resource.image,
          kind: resource.kind,
          decision,

          action: "retain-protected",

          bytes: null,

          expectedHash: existingHash,

          matchesAndroid:
            existingHash === outputHash
        });

        continue;
      }

      if (fs.existsSync(destination)) {
        const existingHash = sha256(
          fs.readFileSync(destination)
        );

        if (existingHash !== outputHash) {
          throw new Error(
            `Existing destination differs; overwrite prohibited: ${resource.image}`
          );
        }

        operations.push({
          key: resource.key,
          source: selected.source,
          image: resource.image,
          kind: resource.kind,
          decision,

          action: "retain-identical",

          bytes: null,

          expectedHash: existingHash
        });

        continue;
      }

      operations.push({
        key: resource.key,
        source: selected.source,
        image: resource.image,
        kind: resource.kind,
        decision,

        action: resource.kind === "XML-vector"
          ? "convert-svg"
          : "copy-original",

        bytes,

        expectedHash: outputHash
      });

    } catch (error) {
      blockers.push(error.message);
    }
  }

  for (const key of options.choices.keys()) {
    if (!usedChoices.has(key)) {
      blockers.push(
        `Unused duplicate selection: ${key}`
      );
    }
  }

  const plannedImages = new Set(
    operations.map(operation =>
      operation.image
    )
  );

  for (const image of dataImages.keys()) {
    if (!plannedImages.has(image)) {
      blockers.push(
        `No approved copy operation for data image: ${image}`
      );
    }
  }

  const missingNow = [...dataImages.keys()]
    .filter(image =>
      !fs.existsSync(imageDestination(image))
    );

  const missingAfterPlan = [
    ...dataImages.keys()
  ].filter(image =>
    !plannedImages.has(image)
  );

  return {
    operations,
    blockers: [...new Set(blockers)],
    dataImages,
    missingNow,
    missingAfterPlan
  };
}

function summarizePlan(plan) {
  const byAction = action =>
    plan.operations.filter(operation =>
      operation.action === action
    ).length;

  const byKind = kind =>
    plan.operations.filter(operation =>
      operation.kind === kind
    ).length;

  return {
    plannedPngTargets: byKind("PNG"),

    plannedSvgTargets:
      byKind("XML-vector"),

    newPngCopies: plan.operations.filter(
      operation =>
        operation.kind === "PNG" &&
        operation.action === "copy-original"
    ).length,

    newOtherImageCopies: plan.operations.filter(
      operation =>
        operation.kind === "other-image" &&
        operation.action === "copy-original"
    ).length,

    newSvgConversions:
      byAction("convert-svg"),

    retainedProtected:
      byAction("retain-protected"),

    retainedIdentical:
      byAction("retain-identical"),

    protectedMismatches:
    plan.operations.filter(operation =>
      operation.action === "retain-protected" &&
      operation.matchesAndroid === false
    ).length,

    uniqueDataImagePaths:
    plan.dataImages.size,

    dataImagesMissingCurrently:
    plan.missingNow.length,

    dataImagesWithoutApprovedOperation:
    plan.missingAfterPlan.length,

    blockingIssues:
    plan.blockers.length
  };
}

function printCopyPlan(plan) {
  console.log("\nASSET COPY PLAN");

  for (const operation of plan.operations) {
    console.log(
      [
        operation.action.toUpperCase(),
        operation.source,
        "->",
        operation.image,
        `decision=${operation.decision}`
      ].join(" ")
    );

    if (operation.action === "retain-protected") {
      console.log(
        `  Android SHA-256 matches website: ${
          operation.matchesAndroid ? "YES" : "NO"
        }`
      );
    }
  }

  console.log("\nCOPY PLAN SUMMARY");

  console.table(summarizePlan(plan));

  console.log(
    "\nDATA IMAGE PATHS CURRENTLY MISSING"
  );

  if (plan.missingNow.length === 0) {
    console.log("None");
  }

  for (const image of plan.missingNow) {
    console.log(image);
  }

  console.log("\nBLOCKING ISSUES");

  if (plan.blockers.length === 0) {
    console.log("None");
  }

  for (const blocker of plan.blockers) {
    console.log(`BLOCKED: ${blocker}`);
  }
}

export function verifyDataImages(snapshot) {
  const dataImages = collectDataImagePaths(
    snapshot
  );

  const missing = [];

  for (const image of dataImages.keys()) {
    const absolute = imageDestination(image);

    if (
      !fs.existsSync(absolute) ||
      !fs.statSync(absolute).isFile()
    ) {
      missing.push(image);
    }
  }

  return {
    checked: dataImages.size,
    missing
  };
}

function applyCopyPlan(result, plan) {
  if (plan.blockers.length > 0) {
    throw new Error(
      "Copying refused because blocking issues remain."
    );
  }

  let written = 0;

  for (const operation of plan.operations) {
    const destination = imageDestination(
      operation.image
    );

    if (
      operation.action === "retain-protected" ||
      operation.action === "retain-identical"
    ) {
      if (
        !fs.existsSync(destination) ||
        sha256(fs.readFileSync(destination)) !==
        operation.expectedHash
      ) {
        throw new Error(
          `Retained asset changed after audit: ${operation.image}`
        );
      }

      continue;
    }

    if (fs.existsSync(destination)) {
      throw new Error(
        `Destination appeared after dry-run: ${operation.image}`
      );
    }

    fs.mkdirSync(
      path.dirname(destination),
      { recursive: true }
    );

    // Recheck destination safety after directory creation.
    imageDestination(operation.image);

    if (!operation.bytes) {
      throw new Error(
        `Missing prepared image bytes: ${operation.image}`
      );
    }

    // Exclusive creation: never overwrite any existing file.
    fs.writeFileSync(
      destination,
      operation.bytes,
      { flag: "wx" }
    );

    const actualHash = sha256(
      fs.readFileSync(destination)
    );

    if (actualHash !== operation.expectedHash) {
      throw new Error(
        `Written asset hash verification failed: ${operation.image}`
      );
    }

    written++;

    console.log(
      `WRITTEN: ${operation.image}`
    );
  }

  const verification = verifyDataImages(
    result.snapshot
  );

  console.log("\nPOST-COPY DATA IMAGE VERIFICATION");

  console.log(
    `Unique data image paths checked: ${verification.checked}`
  );

  console.log(
    `Missing data image paths: ${verification.missing.length}`
  );

  for (const image of verification.missing) {
    console.log(`MISSING: ${image}`);
  }

  if (verification.missing.length > 0) {
    throw new Error(
      "Post-copy data image verification failed."
    );
  }

  console.log(
    `New website image files written: ${written}`
  );

  console.log("Existing website images overwritten: 0");
  console.log("Unreferenced PNGs copied: 0");
  console.log("Android source files written: 0");
  console.log("PNG recompression operations: 0");
  console.log("PNG resizing operations: 0");
}

function main() {
  if (Number(process.versions.node.split(".")[0]) < 18) {
    throw new Error("Node.js 18+ is required.");
  }

  const options = parseArguments(
    process.argv.slice(2)
  );

  console.log(
    options.apply
      ? "RELEAF ASSET COPY - APPLY MODE"
      : "RELEAF ASSET COPY - DRY-RUN MODE"
  );

  const result = auditAndroidAssets(
    options.input
  );

  verifySeparateRoots(result.root);

  printAudit(result, false);

  const plan = createCopyPlan(
    result,
    options
  );

  printCopyPlan(plan);

  if (plan.blockers.length > 0) {
    console.log(
      "\nCOPY BLOCKED. No image files written."
    );

    process.exitCode = 1;

    return;
  }

  if (!options.apply) {
    console.log(
      "\nDRY-RUN FINISHED. No image files written."
    );

    return;
  }

  applyCopyPlan(result, plan);

  console.log("\nASSET COPY FINISHED");
}

try {
  main();
} catch (error) {
  console.error("\nASSET COPY FAILED");
  console.error(error.message);
  process.exitCode = 1;
}
