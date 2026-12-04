/**
 * RELEAF - Complete Educational Page Registry
 */

/* Public educational datasets */

import { plants } from "../../data/plants.js";
import { seasons } from "../../data/seasons.js";
import { recommendedPlants } from "../../data/recommended_plants.js";
import { soil } from "../../data/soil.js";

import { pests } from "../../data/pests.js";
import { pestGuidance } from "../../data/pest_guidance.js";
import {
    pestIdentificationGuide
} from "../../data/pest_identification_guide.js";

import { waste } from "../../data/waste.js";
import { wasteSegregation } from "../../data/waste_segregation.js";
import { recyclableMaterials } from "../../data/recyclable_materials.js";
import { recyclingPractices } from "../../data/recycling_practices.js";
import { recyclingTips } from "../../data/recycling_tips.js";

/* Plantation Management */

import {
    buildPlantationContent,
    PLANTATION_ROUTES
} from "./plantation/plant-content.mjs";

import {
    createPlantationPage
} from "./plantation/plantation-page.mjs";

/* Recommended Plants, Seasonal Guides and Soil */

import {
    buildGuideContent,
    GUIDE_ROUTES
} from "./plantation/guide-content.mjs";

import {
    createGuidePage
} from "./plantation/guide-pages.mjs";

/* Pest Control */

import {
    buildPestContent,
    PEST_ROUTES
} from "./pests/pest-content.mjs";

import {
    createPestPage
} from "./pests/pest-pages.mjs";

/* Waste Management */

import {
    buildWasteContent,
    WASTE_ROUTES
} from "./waste/waste-content.mjs";

import {
    createWastePage
} from "./waste/waste-pages.mjs";

/* Prepare verified content once. */

const plantationContent = buildPlantationContent(plants);

const guideContent = buildGuideContent({
    plants,
    seasons,
    recommendedPlants,
    soil
});

const pestContent = buildPestContent({
    pests,
    pestGuidance,
    pestIdentificationGuide
});

const wasteContent = buildWasteContent({
    waste,
    wasteSegregation,
    recyclableMaterials,
    recyclingPractices,
    recyclingTips
});

const handlers = new Map();

function registerModule(activities, renderer, content) {
    for (const activity of activities) {
        if (handlers.has(activity)) {
            throw new Error(
                `Duplicate educational route handler: ${activity}`
            );
        }

        handlers.set(
            activity,
            result => renderer(result, content)
        );
    }
}

registerModule(
    PLANTATION_ROUTES,
    createPlantationPage,
    plantationContent
);

registerModule(
    GUIDE_ROUTES,
    createGuidePage,
    guideContent
);

registerModule(
    PEST_ROUTES,
    createPestPage,
    pestContent
);

registerModule(
    WASTE_ROUTES,
    createWastePage,
    wasteContent
);

export function createEducationalPage(result) {
    if (result.kind !== "route") {
        return null;
    }

    const handler = handlers.get(
        result.route.activity
    );

    return handler
        ? handler(result)
        : null;
}

export function completedEducationalActivities() {
    return Object.freeze(
        [...handlers.keys()]
    );
}
