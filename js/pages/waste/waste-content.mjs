/**
 * RELEAF - Waste Management Educational Content
 */

export const WASTE_ROUTES = Object.freeze([
    "WasteManagementActivity",
    "WasteClassificationActivity",
    "BiodegradableActivity",
    "NonBiodegradableActivity",
    "RecyclableActivity",
    "WasteSegregationActivity",
    "RecyclableMaterialsActivity",
    "RecyclingConceptsActivity",
    "RecyclingTipsActivity"
]);

export const WASTE_CATEGORY_ACTIVITIES = Object.freeze([
    "BiodegradableActivity",
    "NonBiodegradableActivity",
    "RecyclableActivity"
]);

/*
 * Preserve the five original Waste Management overview
 * destinations, their order and their original artwork.
 */

export const WASTE_OVERVIEW = Object.freeze([
    {
        title: "Waste Classification",
        description:
            "Learn about biodegradable, non-biodegradable and recyclable waste.",
        image:
            "img/icons/overview_waste_classification_icon.png",
        activity: "WasteClassificationActivity"
    },
    {
        title: "Waste Segregation",
        description:
            "Discover practical guidance for identifying and separating waste.",
        image:
            "img/icons/overview_waste_segregation_icon.png",
        activity: "WasteSegregationActivity"
    },
    {
        title: "Recyclable Materials Guide",
        description:
            "Explore common recyclable material groups and illustrated examples.",
        image:
            "img/icons/overview_recyclable_materials_icon.png",
        activity: "RecyclableMaterialsActivity"
    },
    {
        title: "Recycling Concepts and Practices",
        description:
            "Understand recycling and explore the original four recycling practices.",
        image:
            "img/icons/overview_recycling_concepts_icon.png",
        activity: "RecyclingConceptsActivity"
    },
    {
        title: "Recycling Tips",
        description:
            "Explore practical recycling guidance for responsible everyday habits.",
        image:
            "img/icons/overview_recycling_tips_icon.png",
        activity: "RecyclingTipsActivity"
    }
]);

function requireText(value, label) {
    if (typeof value !== "string" || !value.trim()) {
        throw new Error(`Missing original content: ${label}`);
    }
}

function requireImage(record, label) {
    requireText(record.image, `${label} image`);
}

function validateInstructions(records, label) {
    if (!Array.isArray(records)) {
        throw new TypeError(`Missing ${label} records.`);
    }

    records.forEach((record, index) => {
        requireText(record.title, `${label} ${index + 1} title`);
        requireText(record.description, `${label} ${index + 1} description`);
    });

    return records;
}

export function buildWasteContent({
    waste,
    wasteSegregation,
    recyclableMaterials,
    recyclingPractices,
    recyclingTips
}) {
    if (!Array.isArray(waste) || !Array.isArray(recyclableMaterials)) {
        throw new TypeError("Waste educational repositories are missing.");
    }

    const categoriesByActivity = new Map();

    for (const category of waste) {
        requireText(category.label, "Waste category label");
        requireText(category.title, "Waste category title");
        requireText(category.description, "Waste category description");
        requireImage(category, category.title);

        if (
            !WASTE_CATEGORY_ACTIVITIES.includes(category.androidActivity) ||
            categoriesByActivity.has(category.androidActivity)
        ) {
            throw new Error(
                `Invalid waste category activity: ${category.androidActivity}`
            );
        }

        if (!Array.isArray(category.examples)) {
            throw new Error(
                `Missing examples for ${category.title}`
            );
        }

        for (const example of category.examples) {
            requireText(example.label, "Waste example label");
            requireText(example.description, "Waste example description");
            requireImage(example, example.label);
        }

        categoriesByActivity.set(
            category.androidActivity,
            category
        );
    }

    if (
        WASTE_CATEGORY_ACTIVITIES.some(
            activity => !categoriesByActivity.has(activity)
        )
    ) {
        throw new Error("One or more original waste categories are missing.");
    }

    for (const group of recyclableMaterials) {
        requireText(group.name, "Material group name");
        requireText(group.introduction, "Material group introduction");
        requireImage(group, group.name);

        if (!Array.isArray(group.examples)) {
            throw new Error(`Missing material examples: ${group.name}`);
        }

        for (const example of group.examples) {
            requireText(example.label, "Material example label");
            requireImage(example, example.label);
        }
    }

    requireText(
        recyclingPractices.definitionHeading,
        "Recycling definition heading"
    );

    requireText(
        recyclingPractices.definition,
        "Recycling definition"
    );

    requireImage(
        recyclingPractices.heroImage,
        "Recycling definition"
    );

    validateInstructions(
        recyclingPractices.steps,
        "Recycling practices"
    );

    for (const step of recyclingPractices.steps) {
        requireImage(step, step.title);
    }

    const segregation = validateInstructions(
        wasteSegregation,
        "Waste segregation"
    );

    const tips = validateInstructions(
        recyclingTips,
        "Recycling tips"
    );

    return Object.freeze({
        overview: WASTE_OVERVIEW,

        categories: waste,

        segregation,

        materials: recyclableMaterials,

        practices: recyclingPractices,

        tips,

        counts: {
            categories: waste.length,

            examples: waste.reduce(
                (total, item) => total + item.examples.length,
                0
            ),

            segregation: segregation.length,

            materialGroups: recyclableMaterials.length,

            materialExamples: recyclableMaterials.reduce(
                (total, group) => total + group.examples.length,
                0
            ),

            practices: recyclingPractices.steps.length,

            tips: tips.length
        },

        findCategory(activity) {
            return categoriesByActivity.get(activity) ?? null;
        }
    });
}
