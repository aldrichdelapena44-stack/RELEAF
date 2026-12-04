import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";

import {
  PROJECT_ROOT,
  readText,
  sha256
} from "../tools/audit_android_assets.mjs";

const androidSource = process.env.RELEAF_ANDROID_SRC
  ? path.resolve(process.env.RELEAF_ANDROID_SRC)
  : null;

const skipSource = androidSource
  ? false
  : "RELEAF_ANDROID_SRC is not set; reproducibility test skipped.";

test(
  "Two independent extraction runs produce identical hashes",
  { skip: skipSource },
  () => {
    const temporaryRoot = fs.mkdtempSync(
      path.join(os.tmpdir(), "releaf-repro-")
    );

    function runExtraction(name) {
      const directory = path.join(
        temporaryRoot,
        name
      );

      const tools = path.join(
        directory,
        "tools"
      );

      fs.mkdirSync(tools, {
        recursive: true
      });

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

      const dataDirectory = path.join(
        directory,
        "data"
      );

      const snapshotPath = path.join(
        dataDirectory,
        "counts-snapshot.json"
      );

      const snapshot = JSON.parse(
        readText(snapshotPath)
      );

      const names = Object.keys(
        snapshot.datasets
      ).sort();

      assert.equal(
        names.length,
        20
      );

      const hashes = {};

      for (const filename of names) {
        assert.match(
          filename,
          /^[a-z0-9_]+\.js$/
        );

        hashes[filename] = sha256(
          fs.readFileSync(
            path.join(dataDirectory, filename)
          )
        );
      }

      hashes["counts-snapshot.json"] = sha256(
        fs.readFileSync(snapshotPath)
      );

      return {
        hashes,
        datasets: snapshot.datasets
      };
    }

    try {
      const first = runExtraction("first");

      const second = runExtraction("second");

      assert.equal(
        Object.keys(first.hashes).length,
        21
      );

      assert.deepEqual(
        first.hashes,
        second.hashes,
        "Generated files are not reproducible."
      );

      assert.deepEqual(
        first.datasets,
        second.datasets,
        "Dataset metadata is not reproducible."
      );

    } finally {
      fs.rmSync(temporaryRoot, {
        recursive: true,
        force: true
      });
    }
  }
);
