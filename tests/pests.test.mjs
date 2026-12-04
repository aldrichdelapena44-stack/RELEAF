import test from "node:test";

import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    buildPestContent,
    pestSpecifications,
    pestDetailHref,
    PEST_ROUTES,
    PEST_OVERVIEW
} from "../js/pages/pests/pest-content.mjs";

import {
    filterCatalogEntries
} from "../js/components/education-layout.mjs";

import {
    normalizeSearch
} from "../js/services/search-service.mjs";

import {
    PLANTATION_ROUTES
} from "../js/pages/plantation/plant-content.mjs";

import {
    GUIDE_ROUTES
} from "../js/pages/plantation/guide-content.mjs";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";


async function loadDataset(filename) {

    const source = readFileSync(

        new URL(
            `../data/${filename}`,
            import.meta.url
        ),

        "utf8"
    );

    return import(

        "data:text/javascript;base64," +

        Buffer.from(
            source,
            "utf8"
        ).toString("base64")
    );
}


const { pests } = await loadDataset("pests.js");

const { pestGuidance } =
    await loadDataset("pest_guidance.js");

const { pestIdentificationGuide } =
    await loadDataset("pest_identification_guide.js");

const content = buildPestContent({
    pests,
    pestGuidance,
    pestIdentificationGuide
});


test("Pest catalog preserves all 30 original profiles and source order", () => {

    assert.equal(content.entries.length, 30);

    assert.equal(content.counts.pests, 30);

    assert.deepEqual(

        content.entries.map(
            entry => entry.pest.id
        ),

        pests.map(
            pest => pest.id
        )
    );

    for (const [index, entry] of content.entries.entries()) {

        assert.equal(
            entry.number,
            index + 1
        );

        assert.equal(
            entry.category,
            pests[index].type
        );

        assert.deepEqual(
            entry.pest,
            pests[index]
        );

        assert.deepEqual(
            content.findPest(entry.pest.id),
            entry.pest
        );
    }

    assert.equal(
        content.findPest("not-a-real-pest"),
        null
    );
});


test("Pest overview retains five original destinations and identification access", () => {

    assert.deepEqual(

        PEST_OVERVIEW.map(
            entry => entry.activity
        ),

        [
            "CommonPestsActivity",
            "PestCharacteristicsActivity",
            "PestCausesActivity",
            "PestPreventionActivity",
            "PestTechniquesActivity",
            "PestIdentificationActivity"
        ]
    );

    for (const feature of PEST_OVERVIEW) {

        const result = matchRoute(
            hrefFor(feature.activity)
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            feature.activity
        );

        assert.ok(

            existsSync(

                new URL(
                    `../${feature.image}`,
                    import.meta.url
                )
            ),

            `Missing asset: ${feature.image}`
        );
    }
});


test("Pest search and filters use actual source classifications", () => {

    assert.equal(
        filterCatalogEntries(content.entries).length,
        30
    );

    const aphids = filterCatalogEntries(
        content.entries,
        "APHIDS"
    );

    assert.ok(

        aphids.some(
            entry => entry.pest.id === "aphids"
        )
    );

    const categories = [
        ...new Set(
            pests.map(pest => pest.type)
        )
    ];

    assert.deepEqual(
        content.categories,
        categories
    );

    for (const category of categories) {

        const filtered = filterCatalogEntries(
            content.entries,
            "",
            category
        );

        assert.equal(

            filtered.length,

            pests.filter(
                pest => pest.type === category
            ).length
        );

        assert.ok(

            filtered.every(
                entry => entry.category === category
            )
        );
    }

    for (const pest of pests) {

        const query = normalizeSearch(
            pest.scientificName
        );

        if (!query) continue;

        const results = filterCatalogEntries(
            content.entries,
            query
        );

        assert.ok(

            results.some(
                entry => entry.pest.id === pest.id
            ),

            pest.name
        );
    }

    assert.deepEqual(

        filterCatalogEntries(
            content.entries,
            "zzzz-unmatched-pest"
        ),

        []
    );

    assert.deepEqual(

        filterCatalogEntries(
            content.entries,
            "",
            "Nonexistent Pest Type"
        ),

        []
    );
});


test("All pest details preserve the original four specification fields", () => {

    assert.equal(
        content.counts.commonDescriptions,
        30
    );

    assert.equal(
        content.counts.characteristicsDescriptions,
        30
    );

    for (const pest of pests) {

        const specifications =
            pestSpecifications(pest);

        assert.deepEqual(

            specifications.map(
                spec => spec.label
            ),

            [
                "Scientific Name",
                "Classification",
                "Affected Plant Parts",
                "Main Problem"
            ]
        );

        assert.deepEqual(

            specifications.map(
                spec => spec.value
            ),

            [
                pest.scientificName,
                pest.type,
                pest.affects,
                pest.mainProblem
            ]
        );

        assert.ok(pest.meaning.trim());
        assert.ok(pest.commonInfo.trim());
        assert.ok(pest.characteristicsInfo.trim());
    }
});


test("Both pest detail modes preserve the existing registered route", () => {

    for (const pest of pests) {

        const common = matchRoute(

            pestDetailHref(
                pest.id,
                false
            )
        );

        const characteristics = matchRoute(

            pestDetailHref(
                pest.id,
                true
            )
        );

        assert.equal(common.kind, "route");

        assert.equal(
            characteristics.kind,
            "route"
        );

        assert.equal(
            common.route.activity,
            "PestDetailActivity"
        );

        assert.equal(
            characteristics.route.activity,
            "PestDetailActivity"
        );

        assert.equal(
            common.params.id,
            pest.id
        );

        assert.equal(
            characteristics.params.id,
            pest.id
        );

        assert.equal(
            common.query.get("mode"),
            null
        );

        assert.equal(
            characteristics.query.get("mode"),
            "characteristics"
        );

        assert.ok(

            existsSync(

                new URL(
                    `../${pest.image}`,
                    import.meta.url
                )
            ),

            `Missing pest image: ${pest.image}`
        );
    }
});


test("Identification guide preserves all nine original XML content blocks", () => {

    assert.equal(
        content.counts.identificationBlocks,
        9
    );

    assert.deepEqual(

        content.identification,

        pestIdentificationGuide
    );

    assert.equal(
        content.identification.blocks[0].texts[1],
        "Why Identify Pests?"
    );

    assert.equal(
        content.identification.blocks.at(-1).texts[0],
        "Remember"
    );

    for (const block of content.identification.blocks) {

        assert.ok(block.texts.length > 0);

        assert.ok(

            block.texts.every(
                text => text.trim()
            )
        );
    }
});


test("Pest guidance retains all eight causes twelve prevention methods and twelve techniques", () => {

    assert.equal(
        content.counts.causes,
        8
    );

    assert.equal(
        content.counts.prevention,
        12
    );

    assert.equal(
        content.counts.techniques,
        12
    );

    for (const key of [
        "causes",
        "prevention",
        "techniques"
    ]) {

        const adapted = content.guidance[key];

        assert.deepEqual(

            adapted.records,

            pestGuidance[key]
        );

        assert.equal(

            matchRoute(
                hrefFor(adapted.activity)
            ).kind,

            "route"
        );

        for (const record of adapted.records) {

            assert.ok(record.title.trim());

            assert.ok(record.description.trim());
        }
    }
});


test("All 18 completed educational routes are connected without changing route definitions", () => {

    assert.deepEqual(

        PEST_ROUTES,

        [
            "PestControlActivity",
            "CommonPestsActivity",
            "PestDetailActivity",
            "PestCharacteristicsActivity",
            "PestIdentificationActivity",
            "PestCausesActivity",
            "PestPreventionActivity",
            "PestTechniquesActivity"
        ]
    );

    assert.equal(

        new Set([
            ...PLANTATION_ROUTES,
            ...GUIDE_ROUTES,
            ...PEST_ROUTES
        ]).size,

        18
    );

    for (const activity of PEST_ROUTES) {

        const params = activity === "PestDetailActivity"
            ? { id: pests[0].id }
            : {};

        const result = matchRoute(
            hrefFor(activity, params)
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            activity
        );
    }

    const read = path => readFileSync(

        new URL(
            `../${path}`,
            import.meta.url
        ),

        "utf8"
    );

    const registry = read(
        "js/pages/educational-pages.mjs"
    );

    const pages = read(
        "js/pages/pests/pest-pages.mjs"
    );

    const html = read("index.html");

    assert.match(registry, /PLANTATION_ROUTES/);

    assert.match(registry, /GUIDE_ROUTES/);

    assert.match(registry, /PEST_ROUTES/);

    assert.match(registry, /createPestPage/);

    for (const activity of PEST_ROUTES) {

        assert.ok(

            pages.includes(
                `case "${activity}"`
            ),

            activity
        );
    }

    assert.match(pages, /createSpecGrid/);

    assert.match(pages, /createRecordCatalog/);

    assert.match(pages, /createMissingPestPage/);

    assert.match(pages, /block\.texts/);

    assert.match(pages, /record\.description/);

    assert.match(

        html,

        /href="\.\/css\/pages\/pests\.css"/
    );
});
