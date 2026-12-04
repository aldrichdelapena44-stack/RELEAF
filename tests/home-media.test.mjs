import test from "node:test";
import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    buildHomeContent
} from "../js/pages/home/home-content.mjs";

import {
    buildMediaPreviewContent,
    MEDIA_SHORTCUTS
} from "../js/pages/home/media-content.mjs";

import {
    coverflowSlots
} from "../js/components/coverflow.mjs";

import {
    createIndexedCarousel
} from "../js/components/carousel.mjs";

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

const { soil } = await loadDataset("soil.js");

const { homeBannerSlides } =
    await loadDataset("home_banner_slides.js");

const home = buildHomeContent({

    plants,

    pests,

    recommendedPlants,

    soil,

    homeBannerSlides
});

const media = buildMediaPreviewContent(
    home.spotlights
);


test("Media coverflow uses three genuine educational previews", () => {

    assert.equal(
        media.previews.length,
        3
    );

    home.spotlights.forEach((record, index) => {

        const preview = media.previews[index];

        assert.equal(preview.title, record.title);

        assert.equal(
            preview.description,
            record.description
        );

        assert.equal(preview.image, record.image);

        assert.equal(
            preview.activity,
            record.activity
        );

        assert.deepEqual(
            preview.params,
            record.params
        );

        assert.equal(
            preview.source,
            "educational-preview"
        );
    });
});


test("Media preview does not fabricate captured photos or videos", () => {

    assert.equal(media.video, null);

    assert.equal(
        media.mediaLibraryConnected,
        false
    );

    assert.deepEqual(

        buildMediaPreviewContent([]).previews,

        []
    );

    assert.throws(

        () => buildMediaPreviewContent(null),

        TypeError
    );
});


test("Original media routes and preview images are valid", () => {

    assert.deepEqual(

        MEDIA_SHORTCUTS.map(
            item => item.activity
        ),

        [
            "CameraActivity",
            "ImageActivity",
            "VideoActivity"
        ]
    );

    const records = [

        ...media.previews,

        ...media.shortcuts
    ];

    for (const record of records) {

        const result = matchRoute(

            hrefFor(

                record.activity,

                record.params ?? {}
            )
        );

        assert.equal(
            result.kind,
            "route"
        );

        assert.equal(

            result.route.activity,

            record.activity
        );

        const image = record.image ??
            `img/icons/${record.icon}`;

        assert.ok(

            existsSync(

                new URL(
                    `../${image}`,
                    import.meta.url
                )
            ),

            `Missing media image: ${image}`
        );
    }
});


test("Coverflow correctly places the active item in the center", () => {

    assert.deepEqual(
        coverflowSlots(3, 0),
        [2, 0, 1]
    );

    assert.deepEqual(
        coverflowSlots(3, 1),
        [0, 1, 2]
    );

    assert.deepEqual(
        coverflowSlots(3, 2),
        [1, 2, 0]
    );

    assert.deepEqual(
        coverflowSlots(5, 4),
        [3, 4, 0]
    );

    const carousel = createIndexedCarousel(3);

    carousel.next();

    assert.deepEqual(

        coverflowSlots(
            carousel.length,
            carousel.index
        ),

        [0, 1, 2]
    );
});


test("Coverflow adapts without duplicating missing media records", () => {

    assert.deepEqual(
        coverflowSlots(0, 0),
        [null, null, null]
    );

    assert.deepEqual(
        coverflowSlots(1, 0),
        [null, 0, null]
    );

    assert.deepEqual(
        coverflowSlots(2, 0),
        [null, 0, 1]
    );

    assert.deepEqual(
        coverflowSlots(2, 1),
        [null, 1, 0]
    );

    assert.throws(
        () => coverflowSlots(-1, 0),
        RangeError
    );

    assert.throws(
        () => coverflowSlots(3, 1.5),
        TypeError
    );
});


test("Final homepage includes media in the approved section order", () => {

    const read = path => readFileSync(

        new URL(
            `../${path}`,
            import.meta.url
        ),

        "utf8"
    );

    const html = read("index.html");

    const css = read(
        "css/pages/home-media.css"
    );

    const source = read(
        "js/pages/home/home-page.mjs"
    );

    const coverflow = read(
        "js/components/coverflow.mjs"
    );

    const mediaSection = read(
        "js/pages/home/media-section.mjs"
    );

    assert.match(

        html,

        /href="\.\/css\/pages\/home-media\.css"/
    );

    const expectedOrder = [

        "hero.element",

        "marquee",

        "weatherPreview.element",

        "explore",

        "banners.element",

        "recommended.element",

        "commonPests.element",

        "wasteLearning.element",

        "seasonal",

        "statistics",

        "media.element",

        "timeline",

        "soilLearning"
    ];

    const append = source.match(
        /page\.append\(([\s\S]*?)\);/
    );

    assert.ok(append);

    const actualOrder = append[1]
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);

    assert.deepEqual(
        actualOrder,
        expectedOrder
    );

    assert.match(
        source,
        /media\.destroy\(\)/
    );

    assert.match(
        css,
        /scale\(0\.88\)/
    );

    assert.match(
        css,
        /scale\(1\)/
    );

    assert.match(
        css,
        /prefers-reduced-motion:\s*reduce/
    );

    assert.match(
        coverflow,
        /bindCarouselSwipe/
    );

    assert.match(
        coverflow,
        /handleCarouselKeys/
    );

    assert.match(
        mediaSection,
        /No video available yet/
    );

    assert.doesNotMatch(

        source,

        /about_content\.js|data\/content\.js/
    );
});
