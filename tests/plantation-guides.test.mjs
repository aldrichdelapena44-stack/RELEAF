import test from "node:test";
import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    buildGuideContent,
    getSeasonalCropsForDisplay,
    GUIDE_ROUTES
} from "../js/pages/plantation/guide-content.mjs";

import {
    PLANTATION_ROUTES
} from "../js/pages/plantation/plant-content.mjs";

import {
    createHarvestService,
    addCalendarDays,
    displayCalendarDate
} from "../js/services/harvest-service.mjs";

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

const { plants } = await loadDataset("plants.js");

const { seasons } = await loadDataset("seasons.js");

const { recommendedPlants } =
    await loadDataset("recommended_plants.js");

const { soil } = await loadDataset("soil.js");

const { harvestData } =
    await loadDataset("harvest_data.js");

const content = buildGuideContent({
    plants,
    seasons,
    recommendedPlants,
    soil
});

const harvest = createHarvestService(
    harvestData
);


test("Seasonal recommendations preserve all original groups and placements", () => {

    assert.equal(content.recommendations.length, 3);

    assert.equal(content.recommendationCount, 30);

    assert.equal(content.distinctRecommendationCount, 29);

    assert.deepEqual(
        content.recommendations.map(group => group.id),
        ["cool", "rainy", "dry"]
    );

    content.recommendations.forEach((group, index) => {

        assert.deepEqual(
            group.entries.map(entry => entry.plant.id),
            recommendedPlants[index].plantIds
        );

        assert.equal(
            group.name,
            recommendedPlants[index].name
        );

        assert.equal(
            group.image,
            recommendedPlants[index].image
        );
    });

    const placements = content.recommendations.flatMap(
        group => group.entries
    );

    assert.deepEqual(
        placements.map(entry => entry.number),
        Array.from({ length: 30 }, (_, index) => index + 1)
    );

    assert.equal(
        placements.filter(entry => entry.plant.id === "lettuce").length,
        2
    );
});


test("Season guides preserve all 18 original non-clickable crop entries", () => {

    assert.deepEqual(
        content.seasons,
        seasons
    );

    assert.equal(content.cropCount, 18);

    assert.deepEqual(
        content.seasons.map(season => season.id),
        ["dry", "rainy", "cool"]
    );

    for (const season of seasons) {

        assert.equal(season.crops.length, 6);

        assert.deepEqual(
            content.findSeason(season.id),
            season
        );

        for (const crop of season.crops) {

            assert.equal(crop.opensDetail, false);

            assert.equal(crop.detailRoute, null);

            assert.ok(crop.name.trim());

            assert.ok(crop.description.trim());
        }
    }

    assert.equal(
        content.findSeason("unknown-season"),
        null
    );
});


test("Seasonal guide hides only the four requested crops without changing Android source data", () => {

    const expectedVisibleNames = {
        dry: ["Corn", "Tomato", "Chili Pepper", "Peanut", "Cucumber"],
        rainy: ["Rice", "Ginger", "Sweet Potato", "Pechay / Bok Choy", "Kangkong (Water Spinach)"],
        cool: ["Lettuce", "Carrot", "Broccoli", "Cabbage"]
    };

    assert.equal(content.cropCount, 18);
    assert.equal(content.displayCropCount, 14);

    for (const season of seasons) {
        const visible = getSeasonalCropsForDisplay(season);

        assert.deepEqual(
            visible.map(crop => crop.name),
            expectedVisibleNames[season.id]
        );

        assert.equal(visible.length, expectedVisibleNames[season.id].length);
    }

    assert.deepEqual(
        content.seasons,
        seasons,
        "The original auto-generated seasonal dataset must remain unchanged."
    );

    const originalNames = seasons.flatMap(
        season => season.crops.map(crop => crop.name)
    );

    for (const excluded of [
        "Watermelon",
        "Pineapple",
        "Onion",
        "Strawberry (especially in cooler highland areas)"
    ]) {
        assert.ok(originalNames.includes(excluded));
    }

    assert.deepEqual(
        getSeasonalCropsForDisplay(null),
        []
    );
});


test("All five soil details preserve original descriptions importance and tips", () => {

    assert.equal(content.soilTopics.length, 5);

    assert.deepEqual(
        content.soilTopics.map(topic => topic.id),
        ["loam", "drainage", "nutrients", "ph", "preparation"]
    );

    for (const topic of soil.topics) {

        const found = content.findSoilTopic(topic.id);

        assert.deepEqual(found, topic);

        assert.ok(found.detail.description.trim());

        assert.ok(found.detail.importance.trim());

        assert.ok(found.detail.tips.trim());
    }

    assert.equal(
        content.findSoilTopic("unknown-soil"),
        null
    );
});


test("Harvest service preserves all 30 plant mappings and original fallback", () => {

    assert.equal(harvest.count, 30);

    for (const plant of plants) {

        const original = harvestData.records.find(
            record => record.id === plant.id
        );

        assert.ok(original);

        const info = harvest.getHarvestInfo(plant.id);

        assert.equal(
            info.daysToHarvest,
            original.daysToHarvest
        );

        assert.equal(
            info.harvestDescription,
            original.harvestDescription
        );

        assert.equal(info.usedFallback, false);
    }

    const fallback = harvest.getHarvestInfo("unknown-plant");

    assert.equal(fallback.daysToHarvest, 60);

    assert.equal(fallback.usedFallback, true);

    assert.equal(
        fallback.harvestDescription,
        harvestData.fallback.harvestDescription
    );
});


test("Calendar calculations handle leap years month boundaries and year rollover", () => {

    assert.equal(
        addCalendarDays("2024-02-28", 1),
        "2024-02-29"
    );

    assert.equal(
        addCalendarDays("2023-02-28", 1),
        "2023-03-01"
    );

    assert.equal(
        addCalendarDays("2026-12-31", 1),
        "2027-01-01"
    );

    assert.equal(
        addCalendarDays("2026-03-08", 1),
        "2026-03-09"
    );

    assert.equal(
        addCalendarDays("2024-02-29", 75),
        "2024-05-14"
    );

    assert.equal(
        addCalendarDays("2026-06-01", 0),
        "2026-06-01"
    );

    assert.ok(
        displayCalendarDate("2024-02-29").includes("2024")
    );
});


test("Harvest reminder estimates reject invalid inputs and use original periods", () => {

    const estimate = harvest.estimate(
        "eggplant",
        "2024-02-29"
    );

    assert.equal(estimate.daysToHarvest, 75);

    assert.equal(
        estimate.harvestDate,
        "2024-05-14"
    );

    assert.equal(
        estimate.plantingDate,
        "2024-02-29"
    );

    assert.equal(estimate.usedFallback, false);

    for (const invalid of [
        "",
        "not-a-date",
        "2026-02-30",
        "2025-02-29",
        "2026-13-01",
        "2026-00-05",
        "2026-01-00"
    ]) {

        assert.throws(
            () => harvest.estimate("eggplant", invalid)
        );
    }

    assert.throws(
        () => addCalendarDays("2026-01-01", -1),
        RangeError
    );

    assert.throws(
        () => addCalendarDays("9999-12-31", 1),
        RangeError
    );
});


test("Seasonal recommendation and soil assets and route destinations exist", () => {

    const images = [
        ...seasons.map(season => season.image),
        ...recommendedPlants.map(group => group.image),
        ...soil.topics.map(topic => topic.image)
    ];

    for (const image of images) {

        assert.ok(
            existsSync(new URL(`../${image}`, import.meta.url)),
            `Missing asset: ${image}`
        );
    }

    for (const season of seasons) {

        const result = matchRoute(

            hrefFor("SeasonDetailActivity", {
                id: season.id
            })
        );

        assert.equal(result.kind, "route");

        assert.equal(result.params.id, season.id);
    }

    for (const topic of soil.topics) {

        const result = matchRoute(

            hrefFor("SoilDetailActivity", {
                topic: topic.id
            })
        );

        assert.equal(result.kind, "route");

        assert.equal(result.params.topic, topic.id);
    }

    for (const group of content.recommendations) {

        for (const entry of group.entries) {

            assert.equal(

                matchRoute(

                    hrefFor("PlantDetailActivity", {
                        id: entry.plant.id
                    })

                ).kind,

                "route"
            );
        }
    }
});


test("All ten plantation route equivalents and harvest planner are integrated", () => {

    assert.equal(GUIDE_ROUTES.length, 5);

    assert.equal(
        new Set([...PLANTATION_ROUTES, ...GUIDE_ROUTES]).size,
        10
    );

    const read = path => readFileSync(
        new URL(`../${path}`, import.meta.url),
        "utf8"
    );

    const registry = read(
        "js/pages/educational-pages.mjs"
    );

    const guides = read(
        "js/pages/plantation/guide-pages.mjs"
    );

    const guideContent = read(
        "js/pages/plantation/guide-content.mjs"
    );

    const plantation = read(
        "js/pages/plantation/plantation-page.mjs"
    );

    const planner = read(
        "js/components/harvest-planner.mjs"
    );

    const html = read("index.html");

    assert.match(registry, /PLANTATION_ROUTES/);

    assert.match(registry, /GUIDE_ROUTES/);

    assert.match(guideContent, /getSeasonalCropsForDisplay/);
    assert.match(guides, /getSeasonalCropsForDisplay\(season\)/);
    assert.match(guides, /displayedCrops\.forEach/);

    for (const activity of GUIDE_ROUTES) {

        assert.ok(
            guides.includes(`case "${activity}"`),
            activity
        );
    }

    assert.match(
        plantation,
        /layout\.body\.append\(detail, createHarvestPlanner\(plant\)\)/
    );

    assert.match(
        planner,
        /type:\s*"date"/
    );

    assert.match(
        planner,
        /harvestService\.estimate/
    );

    assert.match(
        planner,
        /HARVEST DATE PREVIEW/
    );

    assert.match(
        html,
        /href="\.\/css\/pages\/plantation-guides\.css"/
    );
});
