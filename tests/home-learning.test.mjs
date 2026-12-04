import test from "node:test";

import assert from "node:assert/strict";

import {

    readFileSync,

    existsSync

} from "node:fs";

import {
    buildLearningContent
} from "../js/pages/home/learning-content.mjs";

import { getSeasonalCropsForDisplay } from "../js/pages/plantation/guide-content.mjs";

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

const { seasons } = await loadDataset("seasons.js");

const { harvestData } =
    await loadDataset("harvest_data.js");

const { faqs } = await loadDataset("faqs.js");

const { recyclingPractices } =
    await loadDataset("recycling_practices.js");

const { soil } = await loadDataset("soil.js");


const content = buildLearningContent({

    plants,

    pests,

    seasons,

    harvestData,

    faqs,

    recyclingPractices,

    soil
});


test("Seasonal switcher preserves all 18 original crop entries", () => {

    assert.equal(content.seasonal.length, 3);

    assert.deepEqual(

        content.seasonal.map(
            season => season.id
        ),

        ["dry", "rainy", "cool"]
    );

    assert.equal(
        content.counts.cropEntries,
        18
    );

    seasons.forEach((original, index) => {

        const adapted = content.seasonal[index];

        assert.equal(
            adapted.name,
            original.name
        );

        assert.equal(
            adapted.dates,
            original.dates
        );

        assert.equal(
            adapted.image,
            original.image
        );

        assert.equal(
            adapted.crops.length,
            original.crops.length
        );

        original.crops.forEach((crop, position) => {

            const result = adapted.crops[position];

            assert.equal(
                result.name,
                crop.name
            );

            assert.equal(
                result.description,
                crop.description
            );

            assert.equal(
                result.opensDetail,
                false
            );

            assert.equal(
                result.detailRoute,
                null
            );
        });
    });
});


test("Homepage seasonal display shares the guide exclusions and updates visible counts", () => {
    const expected = {
        dry: ["Corn", "Tomato", "Chili Pepper", "Peanut", "Cucumber"],
        rainy: ["Rice", "Ginger", "Sweet Potato", "Pechay / Bok Choy", "Kangkong (Water Spinach)"],
        cool: ["Lettuce", "Carrot", "Broccoli", "Cabbage"]
    };
    for (const season of content.seasonal) {
        assert.deepEqual(getSeasonalCropsForDisplay(season).map(crop => crop.name), expected[season.id]);
    }
    assert.equal(content.counts.cropEntries, 18);
    assert.equal(content.counts.displayCropEntries, 14);
    assert.match(content.statistics.find(item => item.title === "Planting Seasons").description, /14 displayed seasonal crop entries/);
    const source = readFileSync(new URL("../js/pages/home/seasonal-section.mjs", import.meta.url), "utf8");
    assert.match(source, /const displayedCrops = getSeasonalCropsForDisplay\(season\)/);
    assert.match(source, /for \(const crop of displayedCrops\)/);
    assert.ok(source.includes("${displayedCrops.length} seasonal crops"));
    assert.ok(source.includes("${content.counts.displayCropEntries} crop recommendations"));
    assert.doesNotMatch(source, /for \(const crop of season\.crops\)/);
});


test("Seasonal harvest estimates use only verified matching records", () => {

    const crops = content.seasonal.flatMap(
        season => season.crops
    );

    const matched = crops.filter(
        crop => crop.harvest !== null
    );

    const unmatched = crops.filter(
        crop => crop.harvest === null
    );

    assert.equal(matched.length, 13);

    assert.equal(unmatched.length, 5);

    for (const crop of matched) {

        const original = harvestData.records.find(

            record => record.id === crop.plantId
        );

        assert.ok(original);

        assert.deepEqual(

            crop.harvest,

            original
        );
    }

    assert.deepEqual(

        unmatched.map(crop => crop.name),

        [

            "Watermelon",

            "Ginger",

            "Pineapple",

            "Onion",

            "Strawberry (especially in cooler highland areas)"
        ]
    );

    const pechay = crops.find(

        crop => crop.name === "Pechay / Bok Choy"
    );

    assert.equal(
        pechay.plantId,
        "pechay"
    );

    const kangkong = crops.find(

        crop => crop.name === "Kangkong (Water Spinach)"
    );

    assert.equal(
        kangkong.plantId,
        "kangkong"
    );

    for (const crop of unmatched) {

        assert.equal(crop.plantId, null);

        assert.equal(crop.image, null);
    }
});


test("Statistics use actual educational inventory counts", () => {

    assert.deepEqual(

        content.statistics.map(
            record => record.value
        ),

        [30, 30, 3, 6]
    );

    assert.equal(
        content.counts.careSteps,
        90
    );

    assert.equal(
        content.counts.cropEntries,
        18
    );

    for (const statistic of content.statistics) {

        const result = matchRoute(

            hrefFor(statistic.activity)
        );

        assert.equal(
            result.kind,
            "route"
        );

        assert.equal(

            result.route.activity,

            statistic.activity
        );
    }
});


test("Recycling timeline preserves all four original steps", () => {

    assert.equal(
        content.timeline.length,
        4
    );

    assert.deepEqual(

        content.timeline.map(
            step => step.title
        ),

        [

            "Separate",

            "Prepare",

            "Reuse",

            "Recycle"
        ]
    );

    recyclingPractices.steps.forEach((step, index) => {

        const result = content.timeline[index];

        assert.equal(
            result.number,
            index + 1
        );

        assert.equal(
            result.title,
            step.title
        );

        assert.equal(
            result.description,
            step.description
        );

        assert.equal(
            result.image,
            step.image
        );
    });
});


test("Soil collage, five soil topics and learning images are valid", () => {

    assert.equal(
        content.soilTopics.length,
        5
    );

    assert.deepEqual(

        content.soilTopics.map(
            topic => topic.id
        ),

        soil.topics.map(
            topic => topic.id
        )
    );

    assert.deepEqual(

        content.soilCollage.map(
            topic => topic.id
        ),

        ["loam", "nutrients"]
    );

    for (const topic of content.soilTopics) {

        const original = soil.topics.find(

            record => record.id === topic.id
        );

        assert.equal(

            topic.name,

            original.name
        );

        assert.equal(

            topic.description,

            original.detail.description
        );

        const result = matchRoute(

            hrefFor(

                topic.activity,

                topic.params
            )
        );

        assert.equal(
            result.kind,
            "route"
        );

        assert.equal(

            result.params.topic,

            topic.id
        );
    }

    const imagePaths = [

        ...content.seasonal.map(
            season => season.image
        ),

        ...content.seasonal.flatMap(

            season => season.crops

                .filter(crop => crop.image)

                .map(crop => crop.image)
        ),

        ...content.timeline.map(
            step => step.image
        ),

        ...content.soilTopics.map(
            topic => topic.image
        ),

        ...content.statistics.map(

            record => record.icon

                ? `img/icons/${record.icon}`

                : record.image
        )
    ];

    for (const image of imagePaths) {

        assert.ok(

            existsSync(

                new URL(

                    `../${image}`,

                    import.meta.url
                )
            ),

            `Missing educational image: ${image}`
        );
    }
});


test("New learning sections are integrated with accessible responsive styling", () => {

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

    const seasonal = read(
        "js/pages/home/seasonal-section.mjs"
    );

    const timeline = read(
        "js/pages/home/timeline-section.mjs"
    );

    const css = read(
        "css/pages/home-learning.css"
    );

    assert.match(

        html,

        /href="\.\/css\/pages\/home-learning\.css"/
    );

    for (const component of [

        "createSeasonalSection",

        "createStatisticsSection",

        "createTimelineSection",

        "createSoilSection"

    ]) {

        assert.ok(
            home.includes(component)
        );
    }

    assert.match(

        seasonal,

        /role:\s*"tablist"/
    );

    assert.match(

        seasonal,

        /role:\s*"tabpanel"/
    );

    assert.match(

        seasonal,

        /aria-selected/
    );

    assert.match(

        seasonal,

        /ArrowRight/
    );

    assert.match(

        timeline,

        /element\("ol"/
    );

    assert.match(

        css,

        /backdrop-filter:\s*blur/
    );

    assert.match(

        css,

        /border-top:\s*1px dashed/
    );

    assert.match(

        css,

        /prefers-reduced-motion:\s*reduce/
    );
});
