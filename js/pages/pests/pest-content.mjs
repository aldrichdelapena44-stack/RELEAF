/**
 * RELEAF - Pest Educational Content
 */

import {
    normalizeSearch
} from "../../services/search-service.mjs";

import {
    hrefFor
} from "../../core/router.mjs";

export const PEST_ROUTES = Object.freeze([
    "PestControlActivity",
    "CommonPestsActivity",
    "PestDetailActivity",
    "PestCharacteristicsActivity",
    "PestIdentificationActivity",
    "PestCausesActivity",
    "PestPreventionActivity",
    "PestTechniquesActivity"
]);


/*
 * Preserve the five original Pest Control overview
 * destinations and expose Pest Identification as a
 * sixth website navigation card.
 */

export const PEST_OVERVIEW = Object.freeze([

    {
        title: "Common Plant Pest Information",

        description:
            "Explore common pests that may affect garden plants.",

        image:
            "img/icons/overview_common_pests_icon.png",

        activity: "CommonPestsActivity",

        actionLabel: "Browse Pests"
    },

    {
        title: "Pest Characteristics and Descriptions",

        description:
            "Review key traits to support pest identification.",

        image:
            "img/icons/overview_pest_characteristics_icon.png",

        activity: "PestCharacteristicsActivity",

        actionLabel: "Explore Characteristics"
    },

    {
        title: "Causes of Pest Problems",

        description:
            "Learn about conditions that contribute to pest problems.",

        image:
            "img/icons/overview_pest_causes_icon.png",

        activity: "PestCausesActivity",

        actionLabel: "Explore Causes"
    },

    {
        title: "Pest Prevention Methods",

        description:
            "Discover practical ways to reduce the risk of pest infestation.",

        image:
            "img/icons/overview_pest_prevention_icon.png",

        activity: "PestPreventionActivity",

        actionLabel: "Explore Prevention"
    },

    {
        title: "Basic Pest-Control Techniques",

        description:
            "Explore the original RELEAF pest management techniques.",

        image:
            "img/icons/overview_pest_techniques_icon.png",

        activity: "PestTechniquesActivity",

        actionLabel: "Explore Techniques"
    },

    {
        title: "Pest Identification",

        description:
            "Observe plant damage and visible pest activity before choosing a management method.",

        image:
            "img/icons/ic_search_18.svg",

        activity: "PestIdentificationActivity",

        actionLabel: "Identify Pests"
    }
]);


export const PEST_GUIDE_DEFINITIONS = Object.freeze({

    causes: {
        title: "Causes of Pest Problems",

        eyebrow: "UNDERSTAND THE PROBLEM",

        description:
            "Explore the original educational guidance on factors that contribute to pest problems.",

        activity: "PestCausesActivity"
    },

    prevention: {
        title: "Pest Prevention Methods",

        eyebrow: "PROTECT YOUR PLANTS",

        description:
            "Learn practical preventive measures that support healthier plants and gardens.",

        activity: "PestPreventionActivity"
    },

    techniques: {
        title: "Basic Pest-Control Techniques",

        eyebrow: "MANAGE PEST PROBLEMS",

        description:
            "Explore practical pest-control techniques from the original RELEAF repository.",

        activity: "PestTechniquesActivity"
    }
});


export function pestSpecifications(pest) {

    return [
        {
            label: "Scientific Name",
            value: pest.scientificName
        },
        {
            label: "Classification",
            value: pest.type
        },
        {
            label: "Affected Plant Parts",
            value: pest.affects
        },
        {
            label: "Main Problem",
            value: pest.mainProblem
        }
    ];
}


/*
 * Android's characteristics Intent flag is represented
 * by a query parameter on the existing detail route.
 */

export function pestDetailHref(id, characteristics = false) {

    const href = hrefFor(
        "PestDetailActivity",
        { id }
    );

    return characteristics
        ? `${href}?mode=characteristics`
        : href;
}


export function buildPestContent({
    pests,
    pestGuidance,
    pestIdentificationGuide
}) {

    if (!Array.isArray(pests)) {
        throw new TypeError("Pest repository is missing.");
    }

    const byId = new Map();

    const entries = pests.map((pest, index) => {

        if (byId.has(pest.id)) {
            throw new Error(`Duplicate pest ID: ${pest.id}`);
        }

        byId.set(pest.id, pest);

        return {

            pest,

            number: index + 1,

            category: pest.type,

            searchableText: normalizeSearch([
                pest.name,
                pest.meaning,
                pest.scientificName,
                pest.type,
                pest.affects,
                pest.mainProblem,
                pest.commonInfo,
                pest.characteristicsInfo
            ].join(" "))
        };
    });

    const guidance = {};

    for (const [key, definition] of Object.entries(
        PEST_GUIDE_DEFINITIONS
    )) {

        const records = pestGuidance[key];

        if (!Array.isArray(records)) {
            throw new Error(`Missing pest guidance: ${key}`);
        }

        guidance[key] = {
            ...definition,
            records
        };
    }

    const identification = pestIdentificationGuide;

    if (
        !identification ||
        typeof identification.title !== "string" ||
        typeof identification.introduction !== "string" ||
        !Array.isArray(identification.blocks)
    ) {
        throw new Error("Pest identification guide is invalid.");
    }

    for (const block of identification.blocks) {

        if (
            !Array.isArray(block.texts) ||
            !block.texts.length ||
            !block.texts.every(text =>
                typeof text === "string" &&
                text.trim()
            )
        ) {
            throw new Error("Invalid pest identification block.");
        }
    }

    return Object.freeze({

        entries,

        overview: PEST_OVERVIEW,

        identification,

        guidance,

        categories: [
            ...new Set(
                entries.map(entry => entry.category)
            )
        ],

        counts: {

            pests: pests.length,

            commonDescriptions: pests.filter(
                pest => Boolean(pest.commonInfo)
            ).length,

            characteristicsDescriptions: pests.filter(
                pest => Boolean(pest.characteristicsInfo)
            ).length,

            identificationBlocks:
                identification.blocks.length,

            causes:
                guidance.causes.records.length,

            prevention:
                guidance.prevention.records.length,

            techniques:
                guidance.techniques.records.length
        },

        findPest(id) {
            return byId.get(id) ?? null;
        }
    });
}
