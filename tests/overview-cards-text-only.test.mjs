import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { WASTE_OVERVIEW } from "../js/pages/waste/waste-content.mjs";
import { PEST_OVERVIEW } from "../js/pages/pests/pest-content.mjs";
import { PLANTATION_OVERVIEW } from "../js/pages/plantation/plant-content.mjs";

const source = (path) =>
    readFileSync(new URL(path, import.meta.url), "utf8");

test("Waste overview cards omit image elements while retaining text and destinations", () => {
    const pages = source("../js/pages/waste/waste-pages.mjs");

    assert.match(
        pages,
        /createFeatureCard\(\{\s*\.\.\.feature,\s*image:\s*null\s*\}\)/
    );

    assert.equal(WASTE_OVERVIEW.length, 5);
    for (const item of WASTE_OVERVIEW) {
        assert.ok(item.title);
        assert.ok(item.description);
        assert.ok(item.activity);
        assert.ok(item.image, "Original source artwork metadata remains preserved");
    }
});

test("Pest overview cards omit image elements while retaining text and destinations", () => {
    const pages = source("../js/pages/pests/pest-pages.mjs");

    assert.match(
        pages,
        /createFeatureCard\(\{\s*\.\.\.feature,\s*image:\s*null\s*\}\)/
    );

    assert.equal(PEST_OVERVIEW.length, 6);
    for (const item of PEST_OVERVIEW) {
        assert.ok(item.title);
        assert.ok(item.description);
        assert.ok(item.activity);
        assert.ok(item.image, "Original source artwork metadata remains preserved");
    }
});

test("Plantation overview cards omit image elements while retaining text and destinations", () => {
    const pages = source("../js/pages/plantation/plantation-page.mjs");

    assert.match(
        pages,
        /createFeatureCard\(\{\s*\.\.\.feature,\s*image:\s*null\s*\}\)/
    );

    assert.equal(PLANTATION_OVERVIEW.length, 5);
    for (const item of PLANTATION_OVERVIEW) {
        assert.ok(item.title);
        assert.ok(item.description);
        assert.ok(item.activity);
        assert.ok(item.image, "Original source artwork metadata remains preserved");
    }
});
