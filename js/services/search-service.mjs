/**
 * RELEAF - Global Search Service
 *
 * Preserves Android SearchRepository ranking.
 */

import { matchRoute } from "../core/router.mjs";

export function normalizeSearch(value) {

    return String(value ?? "")
        .normalize("NFD")
        .replace(/\p{M}+/gu, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .replace(/\s+/g, " ");
}

function score(record, query) {

    const title = normalizeSearch(record.title);

    if (title === query) return 1000;
    if (title.startsWith(query)) return 750;
    if (title.includes(query)) return 600;

    let result = 0;

    for (const token of query.split(" ")) {

        if (title.startsWith(token)) {
            result += 90;

        } else if (title.includes(token)) {
            result += 60;

        } else if (record.searchableText.includes(token)) {
            result += 20;
        }
    }

    return result;
}

function compareTitle(first, second) {

    if (first.title < second.title) return -1;
    if (first.title > second.title) return 1;

    return 0;
}

export function createSearchService(records) {

    if (!Array.isArray(records)) {
        throw new TypeError("Search records must be an array.");
    }

    const index = records.map(record => {

        if (
            typeof record.title !== "string" ||
            typeof record.category !== "string" ||
            typeof record.searchableText !== "string" ||
            typeof record.route !== "string" ||
            matchRoute(record.route).kind !== "route"
        ) {
            throw new Error("Invalid RELEAF search record.");
        }

        return Object.freeze({ ...record });
    });

    function search(value, limit = index.length) {

        const query = normalizeSearch(value);

        if (
            !query ||
            !Number.isInteger(limit) ||
            limit <= 0
        ) {
            return [];
        }

        const tokens = query.split(" ");

        return index
            .filter(record =>
                tokens.every(token =>
                    record.searchableText.includes(token)
                )
            )
            .sort((first, second) =>
                score(second, query) - score(first, query) ||
                compareTitle(first, second)
            )
            .slice(0, limit);
    }

    return Object.freeze({
        count: index.length,
        search
    });
}
