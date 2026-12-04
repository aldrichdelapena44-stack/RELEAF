import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync,
    existsSync
} from "node:fs";

import {
    buildPlantationContent,
    plantSpecifications,
    PLANTATION_ROUTES,
    PLANTATION_OVERVIEW
} from "../js/pages/plantation/plant-content.mjs";

import {
    filterCatalogEntries
} from "../js/components/education-layout.mjs";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";

const source = readFileSync(
    new URL("../data/plants.js", import.meta.url),
    "utf8"
);

const { plants } = await import(
    "data:text/javascript;base64," +
    Buffer.from(source, "utf8").toString("base64")
);

const content = buildPlantationContent(plants);


test("Plantation catalog preserves all 30 original plants", () => {

    assert.equal(content.plantCount, 30);

    assert.equal(content.entries.length, 30);

    assert.deepEqual(

        content.entries.map(
            entry => entry.plant.id
        ),

        plants.map(
            plant => plant.id
        )
    );

    assert.ok(
        content.findPlant("mustard_greens")
    );

    content.entries.forEach((entry, index) => {

        assert.equal(
            entry.number,
            index + 1
        );

        assert.equal(
            entry.category,
            plants[index].season
        );
    });
});


test("Plantation overview preserves all five original destinations", () => {

    assert.deepEqual(

        PLANTATION_OVERVIEW.map(
            entry => entry.activity
        ),

        [
            "SeasonalPlantingGuideActivity",
            "RecommendedPlantsActivity",
            "PlantInformationActivity",
            "PlantCareActivity",
            "SoilRequirementsActivity"
        ]
    );

    for (const feature of PLANTATION_OVERVIEW) {

        assert.equal(
            matchRoute(
                hrefFor(feature.activity)
            ).kind,
            "route"
        );

        assert.ok(

            existsSync(

                new URL(
                    `../${feature.image}`,
                    import.meta.url
                )
            )
        );
    }
});


test("Plant catalog search handles names, categories and empty results", () => {

    assert.equal(
        filterCatalogEntries(content.entries).length,
        30
    );

    const eggplant = filterCatalogEntries(
        content.entries,
        "EGGPLANT"
    );

    assert.ok(

        eggplant.some(
            entry => entry.plant.id === "eggplant"
        )
    );

    const dry = filterCatalogEntries(
        content.entries,
        "",
        "Dry Season"
    );

    assert.ok(dry.length > 0);

    assert.ok(

        dry.every(
            entry => entry.plant.season === "Dry Season"
        )
    );

    assert.equal(

        filterCatalogEntries(
            content.entries,
            "zzzz-unmatched-plant"
        ).length,

        0
    );

    assert.equal(

        filterCatalogEntries(
            content.entries,
            "",
            "Nonexistent Season"
        ).length,

        0
    );
});


test("Plant specifications preserve all four original source attributes", () => {

    for (const plant of plants) {

        const specifications = plantSpecifications(
            plant
        );

        assert.deepEqual(

            specifications.map(
                entry => entry.label
            ),

            [
                "Sunlight",
                "Watering",
                "Soil",
                "Planting Period"
            ]
        );

        assert.deepEqual(

            specifications.map(
                entry => entry.value
            ),

            [
                plant.sunlight,
                plant.watering,
                plant.soil,
                plant.plantingPeriod
            ]
        );
    }
});


test("Plant care directory preserves all 90 original care instructions", () => {

    assert.equal(
        content.careStepCount,
        90
    );

    for (const plant of plants) {

        const record = content.findPlant(
            plant.id
        );

        assert.equal(record.careSteps.length, 3);

        assert.deepEqual(
            record.careSteps,
            plant.careSteps
        );

        for (const step of record.careSteps) {

            assert.ok(step.title.trim());

            assert.ok(step.body.trim());
        }
    }
});


test("Every plant information and care route uses a genuine plant ID", () => {

    for (const plant of plants) {

        assert.ok(

            existsSync(

                new URL(
                    `../${plant.image}`,
                    import.meta.url
                )
            )
        );

        for (const activity of [
            "PlantDetailActivity",
            "PlantCareDetailActivity"
        ]) {

            const result = matchRoute(

                hrefFor(
                    activity,
                    {
                        id: plant.id
                    }
                )
            );

            assert.equal(result.kind, "route");

            assert.equal(
                result.route.activity,
                activity
            );

            assert.equal(
                result.params.id,
                plant.id
            );
        }
    }

    assert.equal(
        content.findPlant("not-a-real-plant"),
        null
    );
});


test("Five completed plantation interfaces are connected to the application shell", () => {

    assert.deepEqual(

        PLANTATION_ROUTES,

        [
            "PlantationManagementActivity",
            "PlantInformationActivity",
            "PlantDetailActivity",
            "PlantCareActivity",
            "PlantCareDetailActivity"
        ]
    );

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
        "js/pages/plantation/plantation-page.mjs"
    );

    const shell = read(
        "js/components/app-shell.mjs"
    );

    const html = read("index.html");

    assert.match(
        registry,
        /PLANTATION_ROUTES/
    );

    for (const activity of PLANTATION_ROUTES) {

        assert.ok(

            pages.includes(
                `case "${activity}"`
            ),

            activity
        );
    }

    assert.match(
        pages,
        /createSpecGrid/
    );

    assert.match(
        pages,
        /plant\.careSteps\.forEach/
    );

    assert.match(
        pages,
        /createMissingPlantPage/
    );

    assert.match(
        shell,
        /createEducationalPage\(result\)/
    );

    assert.match(
        html,
        /href="\.\/css\/pages\/education\.css"/
    );
});
