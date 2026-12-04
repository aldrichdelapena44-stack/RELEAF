import test from "node:test";
import assert from "node:assert/strict";

import { readFileSync } from "node:fs";

import {
    createSearchService,
    normalizeSearch
} from "../js/services/search-service.mjs";

import {
    matchRoute
} from "../js/core/router.mjs";

const source = readFileSync(
    new URL("../data/search_topics.js", import.meta.url),
    "utf8"
);

const { searchTopics } = await import(

    "data:text/javascript;base64," +

    Buffer.from(
        source,
        "utf8"
    ).toString("base64")

);

const service = createSearchService(
    searchTopics
);

test("Global search indexes all 84 verified Android records", () => {

    assert.equal(service.count, 84);

    for (const record of searchTopics) {

        assert.equal(
            matchRoute(record.route).kind,
            "route"
        );

        const results = service.search(
            record.title
        );

        assert.ok(

            results.some(result =>
                result.title === record.title &&
                result.route === record.route
            ),

            record.title
        );
    }
});

test("Search normalization and exact title ranking match Android", () => {

    assert.equal(
        normalizeSearch("  WASTE--Management  "),
        "waste management"
    );

    assert.equal(
        normalizeSearch("  Éggplant "),
        "eggplant"
    );

    assert.equal(
        service.search("EGGPLANT")[0].title,
        "Eggplant"
    );

    assert.equal(
        service.search("Waste Management")[0].route,
        "#/waste"
    );
});

test("Search applies all query tokens and respects the result limit", () => {

    const matches = service.search(
        "garbage environment"
    );

    assert.ok(matches.length > 0);

    for (const record of matches) {

        assert.ok(
            record.searchableText.includes("garbage")
        );

        assert.ok(
            record.searchableText.includes("environment")
        );
    }

    const limited = service.search(
        "plant",
        3
    );

    assert.equal(limited.length, 3);
});

test("Search handles blank, invalid and unmatched queries", () => {

    assert.deepEqual(service.search(""), []);
    assert.deepEqual(service.search("   "), []);
    assert.deepEqual(service.search(null), []);
    assert.deepEqual(service.search("plant", 0), []);

    assert.deepEqual(
        service.search("zzzzzz-unmatched-topic"),
        []
    );
});
