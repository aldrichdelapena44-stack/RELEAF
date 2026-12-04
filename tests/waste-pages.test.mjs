import test from "node:test";
import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    buildWasteContent,
    WASTE_ROUTES,
    WASTE_OVERVIEW,
    WASTE_CATEGORY_ACTIVITIES
} from "../js/pages/waste/waste-content.mjs";

import {
    PLANTATION_ROUTES
} from "../js/pages/plantation/plant-content.mjs";

import {
    GUIDE_ROUTES
} from "../js/pages/plantation/guide-content.mjs";

import {
    PEST_ROUTES
} from "../js/pages/pests/pest-content.mjs";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";

async function loadDataset(filename) {
    const source = readFileSync(
        new URL(`../data/${filename}`, import.meta.url),
        "utf8"
    );

    return import(
        "data:text/javascript;base64," +
        Buffer.from(source, "utf8").toString("base64")
    );
}

const { waste } = await loadDataset("waste.js");

const { wasteSegregation } =
    await loadDataset("waste_segregation.js");

const { recyclableMaterials } =
    await loadDataset("recyclable_materials.js");

const { recyclingPractices } =
    await loadDataset("recycling_practices.js");

const { recyclingTips } =
    await loadDataset("recycling_tips.js");

const content = buildWasteContent({
    waste,
    wasteSegregation,
    recyclableMaterials,
    recyclingPractices,
    recyclingTips
});

test("Waste overview preserves the five original destinations", () => {
    assert.deepEqual(
        WASTE_OVERVIEW.map(record => record.activity),
        [
            "WasteClassificationActivity",
            "WasteSegregationActivity",
            "RecyclableMaterialsActivity",
            "RecyclingConceptsActivity",
            "RecyclingTipsActivity"
        ]
    );

    for (const record of WASTE_OVERVIEW) {
        const result = matchRoute(
            hrefFor(record.activity)
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            record.activity
        );

        assert.ok(
            existsSync(
                new URL(`../${record.image}`, import.meta.url)
            ),
            record.image
        );
    }
});

test("Waste classifications preserve all 26 original examples", () => {
    assert.equal(content.counts.categories, 3);

    assert.equal(content.counts.examples, 26);

    assert.deepEqual(
        content.categories.map(category => category.title),
        [
            "BIODEGRADABLE",
            "NON-BIODEGRADABLE",
            "RECYCLABLE"
        ]
    );

    assert.deepEqual(
        content.categories.map(category => category.examples.length),
        [10, 8, 8]
    );

    assert.deepEqual(
        content.categories,
        waste
    );

    for (const category of waste) {
        assert.deepEqual(
            content.findCategory(category.androidActivity),
            category
        );

        assert.equal(
            hrefFor(category.androidActivity),
            category.route
        );

        assert.ok(category.description.trim());

        for (const example of category.examples) {
            assert.ok(example.label.trim());
            assert.ok(example.description.trim());
        }
    }

    assert.equal(
        content.findCategory("UnknownWasteActivity"),
        null
    );
});

test("Waste segregation preserves all ten original instructional entries", () => {
    assert.equal(content.counts.segregation, 10);

    assert.deepEqual(
        content.segregation,
        wasteSegregation
    );

    for (const record of content.segregation) {
        assert.ok(record.title.trim());
        assert.ok(record.description.trim());
    }
});

test("Material guide preserves five groups and sixteen illustrated examples", () => {
    assert.equal(content.counts.materialGroups, 5);

    assert.equal(content.counts.materialExamples, 16);

    assert.deepEqual(
        content.materials,
        recyclableMaterials
    );

    for (const group of content.materials) {
        assert.ok(group.name.trim());

        assert.ok(group.introduction.trim());

        assert.ok(group.examples.length > 0);

        for (const example of group.examples) {
            assert.ok(example.label.trim());
            assert.ok(example.image);
        }
    }
});

test("Recycling concepts preserve the original definition and four practices", () => {
    assert.equal(content.counts.practices, 4);

    assert.deepEqual(
        content.practices,
        recyclingPractices
    );

    assert.deepEqual(
        content.practices.steps.map(step => step.title),
        [
            "Separate",
            "Prepare",
            "Reuse",
            "Recycle"
        ]
    );

    assert.ok(content.practices.definitionHeading.trim());

    assert.ok(content.practices.definition.trim());

    for (const step of content.practices.steps) {
        assert.ok(step.description.trim());
        assert.ok(step.image);
    }
});

test("Recycling tips retain ten original records in source order", () => {
    assert.equal(content.counts.tips, 10);

    assert.deepEqual(
        content.tips,
        recyclingTips
    );

    for (const record of content.tips) {
        assert.ok(record.title.trim());
        assert.ok(record.description.trim());
    }
});

test("All waste category, material and recycling illustrations exist", () => {
    const records = [
        ...content.overview,

        ...content.categories,

        ...content.categories.flatMap(
            category => category.examples
        ),

        ...content.materials,

        ...content.materials.flatMap(
            group => group.examples
        ),

        content.practices.heroImage,

        ...content.practices.steps
    ];

    for (const record of records) {
        assert.ok(
            existsSync(
                new URL(`../${record.image}`, import.meta.url)
            ),
            `Missing image: ${record.image}`
        );
    }
});

test("All twenty-seven educational routes are registered without duplication", () => {
    assert.equal(WASTE_ROUTES.length, 9);

    assert.deepEqual(
        WASTE_CATEGORY_ACTIVITIES,
        [
            "BiodegradableActivity",
            "NonBiodegradableActivity",
            "RecyclableActivity"
        ]
    );

    const all = [
        ...PLANTATION_ROUTES,
        ...GUIDE_ROUTES,
        ...PEST_ROUTES,
        ...WASTE_ROUTES
    ];

    assert.equal(all.length, 27);

    assert.equal(new Set(all).size, 27);

    for (const activity of WASTE_ROUTES) {
        const result = matchRoute(
            hrefFor(activity)
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            activity
        );
    }

    const read = path => readFileSync(
        new URL(`../${path}`, import.meta.url),
        "utf8"
    );

    const registry = read(
        "js/pages/educational-pages.mjs"
    );

    const pages = read(
        "js/pages/waste/waste-pages.mjs"
    );

    const css = read(
        "css/pages/waste.css"
    );

    const html = read("index.html");

    for (const module of [
        "PLANTATION_ROUTES",
        "GUIDE_ROUTES",
        "PEST_ROUTES",
        "WASTE_ROUTES"
    ]) {
        assert.match(
            registry,
            new RegExp(`registerModule\\(\\s*${module}`)
        );
    }

    for (const activity of WASTE_ROUTES) {
        assert.ok(
            pages.includes(`case "${activity}"`),
            activity
        );
    }

    assert.match(pages, /category\.examples\.forEach/);

    assert.match(pages, /group\.examples/);

    assert.match(pages, /practices\.steps\.forEach/);

    assert.match(pages, /record\.description/);

    assert.match(
        css,
        /grid-template-columns:\s*repeat\(4/
    );

    assert.match(
        css,
        /@media \(max-width:/
    );

    assert.match(
        html,
        /href="\.\/css\/pages\/waste\.css"/
    );

    assert.doesNotMatch(
        registry,
        /about_content\.js|data\/content\.js/
    );
});


test("Waste overview card images use a consistent integrated media layout", () => {
    const styles = readFileSync(
        new URL("../css/components/uat-polish.css", import.meta.url),
        "utf8"
    );

    assert.match(
        styles,
        /\.waste-overview-grid \.learning-card__media/
    );

    assert.match(
        styles,
        /height:\s*clamp\(156px,\s*14vw,\s*190px\)/
    );

    assert.match(
        styles,
        /object-fit:\s*contain/
    );

    assert.match(
        styles,
        /mix-blend-mode:\s*multiply/
    );
});
