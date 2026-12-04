import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync,
    existsSync
} from "node:fs";

import {
    buildShowcaseContent
} from "../js/pages/home/showcase-content.mjs";

import {

    clampScroll,

    nearestSnapIndex,

    adjacentSnap

} from "../js/components/scroll-carousel.mjs";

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

const { plants } = await loadDataset("plants.js");

const { pests } = await loadDataset("pests.js");

const { recommendedPlants } =
    await loadDataset("recommended_plants.js");

const { waste } = await loadDataset("waste.js");



const content = buildShowcaseContent({

    plants,
    pests,
    recommendedPlants,
    waste,
});

test("Recommended showcase preserves every original seasonal placement", () => {

    const expected = recommendedPlants.flatMap(

        group => group.plantIds.map(
            id => [group.id, id]
        )
    );

    assert.deepEqual(

        content.recommended.map(
            record => [
                record.groupId,
                record.sourceId
            ]
        ),

        expected
    );

    assert.equal(
        content.counts.recommendedPlacements,
        30
    );

    assert.equal(
        content.counts.distinctRecommendedPlants,
        29
    );

    assert.equal(
        content.counts.recommendationGroups,
        3
    );

    assert.equal(

        content.recommended.filter(
            record => record.sourceId === "lettuce"
        ).length,

        2
    );

    assert.ok(

        !content.recommended.some(
            record =>
                record.sourceId === "mustard_greens"
        )
    );

    for (const record of content.recommended) {

        const plant = plants.find(
            item => item.id === record.sourceId
        );

        assert.equal(record.title, plant.name);

        assert.equal(record.description, plant.description);

        assert.equal(record.image, plant.image);
    }
});

test("Common pest showcase preserves all 30 original profiles", () => {

    assert.equal(content.commonPests.length, 30);

    pests.forEach((pest, index) => {

        const card = content.commonPests[index];

        assert.equal(card.sourceId, pest.id);
        assert.equal(card.title, pest.name);
        assert.equal(card.description, pest.meaning);
        assert.equal(card.image, pest.image);
        assert.equal(card.badge, pest.type);
        assert.equal(card.number, index + 1);
    });
});

test("Waste carousel displays only the three original classifications", () => {

    assert.equal(content.wasteLearning.length, 3);

    assert.equal(content.counts.wasteCategories, 3);

    assert.equal(content.counts.wasteExamples, 26);

    assert.deepEqual(
        waste.map(record => record.examples.length),
        [10, 8, 8]
    );

    waste.forEach((record, index) => {

        const card = content.wasteLearning[index];

        assert.equal(card.title, record.label);
        assert.equal(card.image, record.image);
        assert.equal(card.description, record.description);
        assert.equal(card.activity, record.androidActivity);
        assert.equal(hrefFor(card.activity), record.route);
        assert.equal(card.kind, "classification");
        assert.equal(card.number, index + 1);
    });

    assert.deepEqual(
        content.wasteLearning.map(record => record.number),
        [1, 2, 3]
    );

    // Removing the two homepage carousel cards does not delete their routes.
    for (const activity of [
        "WasteSegregationActivity",
        "RecyclingTipsActivity"
    ]) {
        const result = matchRoute(hrefFor(activity));
        assert.equal(result.kind, "route");
        assert.equal(result.route.activity, activity);
    }
});

test("Every showcase image and educational destination exists", () => {

    const records = [

        ...content.recommended,

        ...content.commonPests,

        ...content.wasteLearning
    ];

    for (const record of records) {

        assert.ok(

            existsSync(

                new URL(
                    `../${record.image}`,
                    import.meta.url
                )
            ),

            `Missing image: ${record.image}`
        );

        const result = matchRoute(

            hrefFor(
                record.activity,
                record.params ?? {}
            )
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            record.activity
        );

        if (record.params) {

            assert.deepEqual(
                result.params,
                record.params
            );
        }
    }
});

test("Carousel snap calculations handle boundaries and duplicate targets", () => {

    const targets = [
        0, 100, 200, 300, 300
    ];

    assert.equal(clampScroll(-10, 300), 0);

    assert.equal(clampScroll(400, 300), 300);

    assert.equal(clampScroll(NaN, 300), 0);

    assert.equal(clampScroll(100, 0), 0);

    assert.equal(
        adjacentSnap(targets, 0, 1, 300),
        100
    );

    assert.equal(
        adjacentSnap(targets, 200, -1, 300),
        100
    );

    assert.equal(
        adjacentSnap(targets, 300, 1, 300),
        300
    );

    assert.equal(
        adjacentSnap(targets, 0, -1, 300),
        0
    );

    assert.equal(
        nearestSnapIndex(targets, 190),
        2
    );

    assert.equal(
        nearestSnapIndex(targets, 300, 4),
        4
    );

    assert.equal(
        nearestSnapIndex([], 0),
        -1
    );
});

test("Homepage integrates all showcases with responsive and accessible controls", () => {

    const read = path => readFileSync(

        new URL(
            `../${path}`,
            import.meta.url
        ),

        "utf8"
    );

    const html = read("index.html");

    const home = read(
        "js/pages/home/home-page.mjs"
    );

    const carouselCss = read(
        "css/components/carousel.css"
    );

    const showcaseCss = read(
        "css/pages/home-showcase.css"
    );

    assert.match(

        html,

        /href="\.\/css\/components\/carousel\.css"/
    );

    assert.match(

        html,

        /href="\.\/css\/pages\/home-showcase\.css"/
    );

    for (const component of [

        "createRecommendedPlantsSection",

        "createCommonPestsSection",

        "createWasteSection"

    ]) {

        assert.ok(home.includes(component));
    }

    assert.match(
        home,
        /recommended\.destroy\(\)/
    );

    assert.match(
        home,
        /commonPests\.destroy\(\)/
    );

    assert.match(
        home,
        /wasteLearning\.destroy\(\)/
    );

    assert.match(
        carouselCss,
        /scroll-snap-type:\s*x mandatory/
    );

    assert.match(
        carouselCss,
        /overflow-x:\s*auto/
    );

    assert.match(
        carouselCss,
        /4\.2/
    );

    assert.match(
        showcaseCss,
        /rotate\(var\(--fan-angle/
    );

    assert.match(
        showcaseCss,
        /prefers-reduced-motion:\s*reduce/
    );
});

test("Waste classification carousel centers its three cards responsively", () => {
    const css = readFileSync(
        new URL("../css/components/carousel.css", import.meta.url),
        "utf8"
    );

    assert.match(
        css,
        /\.fan-carousel__track\s*\{[^}]*justify-content:\s*center/s
    );

    assert.match(
        css,
        /\.fan-carousel__item\s*\{[^}]*flex:\s*0 0 min\(260px,\s*calc\(\(100% - 36px\) \/ 3\)\)/s
    );

    assert.match(
        css,
        /@media\s*\(max-width:\s*1100px\)[\s\S]*?\.fan-carousel__item\s*\{[^}]*flex-basis:\s*min\(240px,\s*calc\(\(100% - 36px\) \/ 3\)\)/s
    );

    assert.match(
        css,
        /@media\s*\(max-width:\s*800px\)[\s\S]*?\.fan-carousel__item\s*\{[^}]*flex-basis:\s*min\(220px,\s*calc\(\(100% - 36px\) \/ 3\)\)/s
    );

    assert.match(
        css,
        /@media\s*\(max-width:\s*550px\)[\s\S]*?\.fan-carousel__track\s*\{[^}]*justify-content:\s*flex-start/s
    );

    assert.match(
        css,
        /flex-basis:\s*min\(78%,\s*260px\)/
    );
});
