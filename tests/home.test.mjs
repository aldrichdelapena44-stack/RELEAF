import test from "node:test";

import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    buildHomeContent,
    MARQUEE_TOPICS
} from "../js/pages/home/home-content.mjs";

import {
    createIndexedCarousel,
    swipeDirection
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


test("Homepage spotlights use genuine Android educational records", () => {

    assert.equal(home.spotlights.length, 3);

    const [plant, pest, soilTopic] = home.spotlights;

    const group = recommendedPlants.find(
        entry => entry.plantIds.length > 0
    );

    const originalPlant = plants.find(
        entry => entry.id === group.plantIds[0]
    );

    assert.equal(plant.title, originalPlant.name);
    assert.equal(plant.image, originalPlant.image);
    assert.equal(plant.description, originalPlant.description);
    assert.equal(plant.badge, group.name);

    assert.equal(pest.title, pests[0].name);
    assert.equal(pest.image, pests[0].image);
    assert.equal(pest.description, pests[0].meaning);

    assert.equal(soilTopic.title, soil.topics[0].name);
    assert.equal(soilTopic.image, soil.topics[0].image);

    assert.equal(
        soilTopic.description,
        soil.topics[0].detail.description
    );

    for (const record of home.spotlights) {

        const result = matchRoute(

            hrefFor(
                record.activity,
                record.params
            )
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            record.activity
        );

        assert.deepEqual(
            result.params,
            record.params
        );
    }
});


test("Exploring bento preserves the core modules and soil-season links", () => {

    assert.equal(home.features.length, 4);

    assert.deepEqual(

        home.features.map(
            record => record.activity
        ),

        [
            "PlantationManagementActivity",
            "PestControlActivity",
            "WasteManagementActivity",
            "SoilRequirementsActivity"
        ]
    );

    assert.equal(

        home.features[3].secondaryActivity,

        "SeasonalPlantingGuideActivity"
    );

    for (const feature of home.features) {

        assert.equal(

            matchRoute(
                hrefFor(feature.activity)
            ).kind,

            "route"
        );

        if (feature.secondaryActivity) {

            assert.equal(

                matchRoute(
                    hrefFor(feature.secondaryActivity)
                ).kind,

                "route"
            );
        }
    }

    assert.deepEqual(
        home.marquee,
        MARQUEE_TOPICS
    );

    assert.equal(
        home.marquee.length,
        20
    );
});


test("Original banner slides and homepage image assets are preserved", () => {

    assert.equal(home.banners.slides.length, 4);

    assert.equal(home.banners.intervalMs, 2400);

    assert.deepEqual(

        home.banners.slides,

        homeBannerSlides.slides
    );

    const images = [

        ...home.spotlights,

        ...home.features,

        ...home.banners.slides
    ];

    for (const record of images) {

        assert.ok(

            existsSync(

                new URL(
                    `../${record.image}`,
                    import.meta.url
                )
            ),

            `Missing homepage image: ${record.image}`
        );
    }
});


test("Shared carousel supports indexed selection and seamless wrapping", () => {

    const changes = [];

    const carousel = createIndexedCarousel(

        3,

        index => changes.push(index)
    );

    assert.equal(carousel.index, 0);

    assert.equal(carousel.previous(), 2);

    assert.equal(carousel.next(), 0);

    assert.equal(carousel.select(1), 1);

    assert.equal(carousel.select(1), 1);

    assert.equal(carousel.select(4), 1);

    assert.deepEqual(
        changes,
        [2, 0, 1]
    );

    assert.throws(
        () => carousel.select(1.5),
        TypeError
    );

    assert.throws(
        () => createIndexedCarousel(0),
        RangeError
    );
});


test("Swipe detection distinguishes horizontal and vertical gestures", () => {

    assert.equal(
        swipeDirection(-100, 10),
        1
    );

    assert.equal(
        swipeDirection(100, 10),
        -1
    );

    assert.equal(
        swipeDirection(10, 100),
        0
    );

    assert.equal(
        swipeDirection(20, 2),
        0
    );

    assert.equal(
        swipeDirection(50, 50),
        0
    );

    assert.equal(
        swipeDirection(NaN, 20),
        0
    );
});


test("Featured Learning is a single autoplay carousel with synchronized images and descriptions", () => {

    const hero = readFileSync(
        new URL(
            "../js/pages/home/hero-section.mjs",
            import.meta.url
        ),
        "utf8"
    );

    const homePage = readFileSync(
        new URL(
            "../js/pages/home/home-page.mjs",
            import.meta.url
        ),
        "utf8"
    );

    const css = readFileSync(
        new URL(
            "../css/pages/home.css",
            import.meta.url
        ),
        "utf8"
    );

    assert.match(hero, /AUTOPLAY_INTERVAL_MS\s*=\s*6000/);
    assert.match(hero, /image\.src\s*=\s*`\.\/\$\{record\.image\}`/);
    assert.match(hero, /description\.textContent\s*=\s*record\.description/);
    assert.match(hero, /title\.textContent\s*=\s*record\.title/);
    assert.match(hero, /controller\.next\(\)/);
    assert.match(hero, /IntersectionObserver/);
    assert.match(hero, /prefers-reduced-motion/);
    assert.match(hero, /hero-spotlight__pagination/);
    assert.match(hero, /hero-spotlight__rotation/);

    assert.doesNotMatch(hero, /hero-spotlight__thumbnails|spotlight-thumb/);
    assert.match(homePage, /hero\.start\(\)/);

    assert.match(css, /\.hero-spotlight__controls/);
    assert.match(css, /\.hero-spotlight__dot\[aria-pressed="true"\]/);
    assert.match(css, /@keyframes spotlightImageEnter/);
    assert.doesNotMatch(css, /spotlight-thumb|hero-spotlight__thumbnails/);
    assert.doesNotMatch(
        css,
        /\.hero-spotlight__media:hover\s+img\s*\{[^}]*transform\s*:/s
    );
});


test("Homepage is connected to the shell and supports accessible motion", () => {

    const html = readFileSync(

        new URL(
            "../index.html",
            import.meta.url
        ),

        "utf8"
    );

    const css = readFileSync(

        new URL(
            "../css/pages/home.css",
            import.meta.url
        ),

        "utf8"
    );

    const shell = readFileSync(

        new URL(
            "../js/components/app-shell.mjs",
            import.meta.url
        ),

        "utf8"
    );

    const source = readFileSync(

        new URL(
            "../js/pages/home/home-page.mjs",
            import.meta.url
        ),

        "utf8"
    );

    assert.match(
        html,
        /href="\.\/css\/pages\/home\.css"/
    );

    assert.match(
        shell,
        /activity === "HomeActivity"/
    );

    assert.match(
        shell,
        /createHomePage/
    );

    assert.match(
        shell,
        /cleanupPage\(\)/
    );

    assert.match(
        css,
        /@keyframes homeMarqueeLeft/
    );

    assert.match(
        css,
        /translateX\(-50%\)/
    );

    assert.match(
        css,
        /min-width:\s*200%/
    );

    assert.match(
        css,
        /prefers-reduced-motion:\s*reduce/
    );

    assert.match(
        source,
        /createHeroSection/
    );

    assert.match(
        source,
        /createMarqueeSection/
    );

    assert.match(
        source,
        /createExploreSection/
    );

    assert.match(
        source,
        /createBannerSection/
    );
});
test("Homepage hero imports its live-search dependency", () => {
    const hero = readFileSync(
        new URL("../js/pages/home/hero-section.mjs", import.meta.url),
        "utf8"
    );

    assert.match(
        hero,
        /import\s*\{\s*createLiveSearch\s*\}\s*from\s*["']\.\.\/\.\.\/components\/search-bar\.mjs["']/
    );

    assert.match(hero, /createLiveSearch\s*\(/);
});


test("Homepage ticker presents twenty distinct plant facts", () => {
    assert.equal(MARQUEE_TOPICS.length, 20);
    assert.ok(MARQUEE_TOPICS.every(item => typeof item === "string" && item.length > 30));
    assert.match(MARQUEE_TOPICS[0], /Eggplant/i);
    assert.match(MARQUEE_TOPICS.at(-1), /Taro/i);
});


test("Plant-facts marquee remains accessible and uses a slower reading pace", () => {
    const marquee = readFileSync(new URL("../js/pages/home/marquee-section.mjs", import.meta.url), "utf8");
    const css = readFileSync(new URL("../css/pages/home.css", import.meta.url), "utf8");
    assert.match(marquee, /Plant facts and growing tips/);
    assert.match(marquee, /Pause plant facts ticker/);
    assert.match(css, /homeMarqueeLeft 64s linear infinite/);
});
