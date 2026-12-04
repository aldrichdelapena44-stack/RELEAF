import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
    plantCardData,
    pestCardData
} from "../js/components/card.mjs";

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

test("Welcome includes the original mascot and new account entry links", () => {

    const html = readFileSync(
        new URL("../index.html", import.meta.url),
        "utf8"
    );

    assert.match(
        html,
        /href="#\/profile\/setup\?mode=create"/
    );

    assert.match(
        html,
        /href="#\/profile\/setup\?mode=login"/
    );

    assert.match(
        html,
        /src="\.\/img\/banners\/ic_greeting_bird\.png"/
    );

    assert.match(
        html,
        /id="welcome-aviary"/
    );

    assert.match(
        html,
        /id="aviary-motion-button"/
    );

    assert.doesNotMatch(
        html,
        /id="get-started-btn"/
    );

    assert.doesNotMatch(
        html,
        /Your learning journey starts here/
    );
});

test("Welcome bird mood, steady idle motion, botanical sway and reduced-motion support", () => {

    const welcome = readFileSync(
        new URL(
            "../css/pages/welcome.css",
            import.meta.url
        ),
        "utf8"
    );

    const welcomeScript = readFileSync(
        new URL(
            "../js/features/welcome.js",
            import.meta.url
        ),
        "utf8"
    );

    const motion = readFileSync(
        new URL(
            "../css/components/motion.css",
            import.meta.url
        ),
        "utf8"
    );

    for (const animation of [
        "birdBreathing",
        "birdCryingBreath",
        "tearFall",
        "leafSwaySlow",
        "leafSwayMedium",
        "leafSwayFast"
    ]) {
        assert.ok(
            welcome.includes(`@keyframes ${animation}`),
            `Missing welcome animation: ${animation}`
        );
    }

    assert.match(
        welcome,
        /animation-play-state:\s*paused/
    );

    assert.match(
        welcome,
        /prefers-reduced-motion:\s*reduce/
    );

    assert.match(welcomeScript, /releaf_last_visit/);
    assert.match(welcomeScript, /72 \* 60 \* 60 \* 1000/);
    assert.match(welcomeScript, /previewAfterHours/);
    assert.match(welcomeScript, /setLastVisitHoursAgo/);
    assert.match(welcomeScript, /welcome-foliage/);

    assert.match(
        motion,
        /prefers-reduced-motion:\s*reduce/
    );

    assert.match(
        motion,
        /reveal-pending/
    );
});

test("All plant and pest card adapters preserve real dataset information", async () => {

    const { plants } = await loadDataset("plants.js");
    const { pests } = await loadDataset("pests.js");

    assert.equal(plants.length, 30);
    assert.equal(pests.length, 30);

    plants.forEach((plant, index) => {

        const card = plantCardData(plant, {
            number: index + 1
        });

        assert.equal(card.title, plant.name);
        assert.equal(card.image, plant.image);
        assert.equal(card.description, plant.description);
        assert.equal(card.badge, plant.season);
        assert.equal(card.number, index + 1);

        assert.equal(

            matchRoute(
                hrefFor(card.activity, card.params)
            ).params.id,

            plant.id
        );
    });

    pests.forEach((pest, index) => {

        const card = pestCardData(pest, {
            number: index + 1
        });

        assert.equal(card.title, pest.name);
        assert.equal(card.image, pest.image);
        assert.equal(card.description, pest.meaning);
        assert.equal(card.badge, pest.type);

        assert.equal(

            matchRoute(
                hrefFor(card.activity, card.params)
            ).params.id,

            pest.id
        );
    });
});
