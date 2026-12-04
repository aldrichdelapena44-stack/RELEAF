/**
 * RELEAF - Complete Waste Management Pages
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createFeatureCard,
    createLearningCard
} from "../../components/card.mjs";

import {
    createEducationalLayout,
    createEducationHeading,
    createEducationImage,
    createEmptyState
} from "../../components/education-layout.mjs";

const HOME = {
    label: "Home",
    activity: "HomeActivity"
};

const WASTE = {
    label: "Waste Management",
    activity: "WasteManagementActivity"
};

const CLASSIFICATION = {
    label: "Waste Classification",
    activity: "WasteClassificationActivity"
};

function relatedActions(items) {
    const actions = element("div", {
        className: "waste-related"
    });

    for (const item of items) {
        actions.append(
            routeLink(item.activity, item.label, {
                className: item.primary
                    ? "btn btn-primary"
                    : "btn btn-secondary",
                params: item.params ?? {}
            })
        );
    }

    return actions;
}

function imageNode(image, alt = "") {
    return element("img", {
        attrs: {
            src: `./${image}`,
            alt,
            loading: "lazy",
            decoding: "async"
        }
    });
}

function note(text) {
    return element("p", {
        className: "waste-learning-note",
        text
    });
}

function numberBadge(index) {
    return element("span", {
        className: "waste-instruction__number",
        text: String(index + 1).padStart(2, "0"),
        attrs: {
            "aria-hidden": "true"
        }
    });
}

/* =========================================================
   1. WASTE MANAGEMENT OVERVIEW
   ========================================================= */

function createWasteOverviewPage(content) {
    const layout = createEducationalLayout({
        eyebrow: "MAKE EVERY RESOURCE COUNT",

        title: "Waste Management",

        description:
            "Explore responsible waste classification, segregation, recycling and resource recovery.",

        breadcrumbs: [HOME, WASTE],

        meta: [
            `${content.counts.categories} waste classifications`,
            `${content.counts.examples} illustrated examples`,
            `${content.overview.length} learning guides`
        ]
    });

    const grid = element("div", {
        className: "waste-overview-grid"
    });

    for (const feature of content.overview) {
        grid.append(
            createFeatureCard({
                ...feature,
                image: null
            })
        );
    }

    layout.body.append(
        createEducationHeading(
            "Make sustainable choices every day.",
            "Choose a waste management learning guide to begin."
        ),

        grid,

        relatedActions([
            {
                activity: "WasteClassificationActivity",
                label: "Start with Waste Classification",
                primary: true
            },
            {
                activity: "PlantationManagementActivity",
                label: "Explore Plantation Management"
            }
        ])
    );

    return layout.element;
}

/* =========================================================
   2. WASTE CLASSIFICATION DIRECTORY
   ========================================================= */

function createClassificationPage(content) {
    const layout = createEducationalLayout({
        eyebrow: "IDENTIFY YOUR WASTE",

        title: "Waste Classification",

        description:
            "Understand the three original RELEAF waste classifications and explore their illustrated examples.",

        breadcrumbs: [
            HOME,
            WASTE,
            CLASSIFICATION
        ],

        meta: [
            `${content.counts.categories} classifications`,
            `${content.counts.examples} examples`
        ]
    });

    const grid = element("div", {
        className: "waste-classification-grid"
    });

    content.categories.forEach((category, index) => {
        grid.append(
            createLearningCard({
                title: category.label,
                description: category.description,
                image: category.image,
                number: index + 1,
                badge: `${category.examples.length} examples`,
                activity: category.androidActivity,
                actionLabel: "Explore classification"
            })
        );
    });

    layout.body.append(
        createEducationHeading(
            "Know the difference.",
            "Choose a classification to see its original examples and descriptions."
        ),

        grid,

        relatedActions([
            {
                activity: "WasteManagementActivity",
                label: "Waste Management"
            },
            {
                activity: "WasteSegregationActivity",
                label: "Learn Waste Segregation",
                primary: true
            }
        ])
    );

    return layout.element;
}

/* =========================================================
   3. BIODEGRADABLE, NON-BIODEGRADABLE AND RECYCLABLE
   ========================================================= */

function createCategoryPage(content, activity) {
    const category = content.findCategory(activity);

    if (!category) {
        const missing = createEducationalLayout({
            eyebrow: "WASTE MANAGEMENT",
            title: "Waste classification not found",
            breadcrumbs: [
                HOME,
                WASTE,
                CLASSIFICATION,
                { label: "Not found" }
            ]
        });

        missing.body.append(
            createEmptyState({
                title: "Choose another classification",
                description:
                    "Return to the waste classification collection.",
                activity: "WasteClassificationActivity",
                actionLabel: "Return to classifications"
            })
        );

        return missing.element;
    }

    const layout = createEducationalLayout({
        eyebrow: "WASTE CLASSIFICATION",

        title: category.title,

        description:
            `Explore ${category.examples.length} original illustrated waste examples.`,

        breadcrumbs: [
            HOME,
            WASTE,
            CLASSIFICATION,
            { label: category.label }
        ],

        meta: [
            `${category.examples.length} examples`
        ]
    });

    const intro = element("div", {
        className: "waste-category-intro"
    });

    const information = element("div", {
        className: "waste-category-intro__content"
    });

    information.append(
        element("h2", {
            text: "About this classification"
        }),

        element("p", {
            text: category.description
        }),

        routeLink(
            "WasteSegregationActivity",
            "Explore Waste Segregation",
            {
                className: "btn btn-primary"
            }
        )
    );

    intro.append(
        createEducationImage({
            image: category.image,
            name: category.label
        }),

        information
    );

    const grid = element("div", {
        className: "waste-example-grid"
    });

    category.examples.forEach((example, index) => {
        /*
         * These are educational example cards, not
         * invented standalone detail routes.
         */

        grid.append(
            createLearningCard({
                title: example.label,
                description: example.description,
                image: example.image,
                number: index + 1
            })
        );
    });

    const otherCategories = content.categories
        .filter(item => item.androidActivity !== activity)
        .map(item => ({
            activity: item.androidActivity,
            label: item.label
        }));

    layout.body.append(
        intro,

        createEducationHeading(
            "Examples and descriptions",
            "Explore the original RELEAF examples for this waste classification."
        ),

        grid,

        relatedActions([
            {
                activity: "WasteClassificationActivity",
                label: "All Waste Classifications"
            },

            ...otherCategories
        ])
    );

    return layout.element;
}

/* =========================================================
   4. WASTE SEGREGATION AND RECYCLING TIPS
   ========================================================= */

function createInstructionCard(record, index) {
    const item = element("li", {
        className: "waste-instruction",
        attrs: {
            "data-reveal": ""
        }
    });

    item.append(
        numberBadge(index),

        element("h3", {
            text: record.title
        }),

        element("p", {
            text: record.description
        })
    );

    return item;
}

function createInstructionPage(content, mode) {
    const isSegregation = mode === "segregation";

    const records = isSegregation
        ? content.segregation
        : content.tips;

    const title = isSegregation
        ? "Waste Segregation"
        : "Recycling Tips";

    const layout = createEducationalLayout({
        eyebrow: isSegregation
            ? "SORT WASTE RESPONSIBLY"
            : "RECYCLE WITH PURPOSE",

        title,

        description: isSegregation
            ? "Explore practical ways to identify and separate waste."
            : "Discover the original RELEAF guidance for responsible recycling.",

        breadcrumbs: [
            HOME,
            WASTE,
            { label: title }
        ],

        meta: [
            `${records.length} original learning entries`
        ]
    });

    const grid = element("ol", {
        className: "waste-instruction-grid"
    });

    records.forEach((record, index) => {
        grid.append(
            createInstructionCard(record, index)
        );
    });

    layout.body.append(
        createEducationHeading(
            isSegregation
                ? "Practical segregation guidance"
                : "Practical recycling guidance",

            "Read the original educational entries in their source order."
        ),

        grid,

        note(
            "Follow applicable local waste collection and segregation requirements when putting these educational practices into action."
        ),

        relatedActions([
            {
                activity: "WasteManagementActivity",
                label: "Waste Management"
            },
            {
                activity: isSegregation
                    ? "WasteClassificationActivity"
                    : "RecyclableMaterialsActivity",

                label: isSegregation
                    ? "Waste Classification"
                    : "Recyclable Materials Guide"
            },
            {
                activity: isSegregation
                    ? "RecyclingTipsActivity"
                    : "RecyclingConceptsActivity",

                label: isSegregation
                    ? "Explore Recycling Tips"
                    : "Explore Recycling Practices",

                primary: true
            }
        ])
    );

    return layout.element;
}

/* =========================================================
   5. RECYCLABLE MATERIALS GUIDE
   ========================================================= */

function createMaterialGroup(group, index) {
    const section = element("section", {
        className: "material-group",
        attrs: {
            "aria-labelledby": `material-group-${index}`,
            "data-reveal": ""
        }
    });

    const header = element("div", {
        className: "material-group__header"
    });

    const visual = element("div", {
        className: "material-group__image"
    });

    visual.append(
        imageNode(group.image)
    );

    const heading = element("div", {
        className: "material-group__heading"
    });

    heading.append(
        element("h2", {
            text: group.name,
            attrs: {
                id: `material-group-${index}`
            }
        }),

        element("p", {
            text: group.introduction
        }),

        element("span", {
            className: "education-pill",
            text: `${group.examples.length} examples`
        })
    );

    header.append(visual, heading);

    const examples = element("ul", {
        className: "material-examples"
    });

    for (const example of group.examples) {
        const item = element("li", {
            className: "material-example"
        });

        item.append(
            imageNode(example.image),

            element("span", {
                text: example.label
            })
        );

        examples.append(item);
    }

    section.append(
        header,
        examples
    );

    return section;
}

function createMaterialsPage(content) {
    const layout = createEducationalLayout({
        eyebrow: "RECOVER VALUABLE RESOURCES",

        title: "Recyclable Materials Guide",

        description:
            "Recognize common material groups and explore the original illustrated examples.",

        breadcrumbs: [
            HOME,
            WASTE,
            { label: "Recyclable Materials Guide" }
        ],

        meta: [
            `${content.counts.materialGroups} material groups`,
            `${content.counts.materialExamples} illustrated examples`
        ]
    });

    const groups = element("div", {
        className: "material-groups"
    });

    content.materials.forEach((group, index) => {
        groups.append(
            createMaterialGroup(group, index)
        );
    });

    layout.body.append(
        createEducationHeading(
            "Recognize recyclable materials.",
            "Explore each original material group and its examples."
        ),

        groups,

        note(
            "Acceptance of recyclable materials may vary by collection facility. Check the requirements of your local collection or recycling service."
        ),

        relatedActions([
            {
                activity: "WasteManagementActivity",
                label: "Waste Management"
            },
            {
                activity: "RecyclableActivity",
                label: "Recyclable Waste"
            },
            {
                activity: "RecyclingTipsActivity",
                label: "Explore Recycling Tips",
                primary: true
            }
        ])
    );

    return layout.element;
}

/* =========================================================
   6. RECYCLING CONCEPTS AND PRACTICES
   ========================================================= */

function createRecyclingConceptsPage(content) {
    const practices = content.practices;

    const layout = createEducationalLayout({
        eyebrow: "GIVE MATERIALS ANOTHER PURPOSE",

        title: "Recycling Concepts and Practices",

        description:
            "Understand the original RELEAF recycling concept and its practical applications.",

        breadcrumbs: [
            HOME,
            WASTE,
            { label: "Recycling Concepts and Practices" }
        ],

        meta: [
            `${content.counts.practices} recycling practices`
        ]
    });

    const definition = element("section", {
        className: "recycling-definition",
        attrs: {
            "data-reveal": ""
        }
    });

    const image = element("div", {
        className: "recycling-definition__image"
    });

    image.append(
        imageNode(practices.heroImage.image)
    );

    const body = element("div", {
        className: "recycling-definition__content"
    });

    body.append(
        element("span", {
            className: "education-pill",
            text: "RECYCLING CONCEPTS"
        }),

        element("h2", {
            text: practices.definitionHeading
        }),

        element("p", {
            text: practices.definition
        })
    );

    definition.append(
        image,
        body
    );

    const stepsSection = element("section", {
        className: "recycling-practice-section",
        attrs: {
            "aria-label": "Original recycling practices"
        }
    });

    const steps = element("ol", {
        className: "recycling-practice-grid"
    });

    practices.steps.forEach((step, index) => {
        const item = element("li", {
            className: "recycling-practice",
            attrs: {
                "data-reveal": ""
            }
        });

        const visual = imageNode(step.image);
        visual.className = "recycling-practice__image";

        item.append(
            numberBadge(index),

            visual,

            element("h3", {
                text: step.title
            }),

            element("p", {
                text: step.description
            })
        );

        steps.append(item);
    });

    stepsSection.append(
        createEducationHeading(
            "Recycling practices",
            "Follow the four original practices in their source order."
        ),

        steps
    );

    layout.body.append(
        definition,

        stepsSection,

        relatedActions([
            {
                activity: "WasteManagementActivity",
                label: "Waste Management"
            },
            {
                activity: "RecyclableMaterialsActivity",
                label: "Recyclable Materials Guide"
            },
            {
                activity: "RecyclingTipsActivity",
                label: "Explore Recycling Tips",
                primary: true
            }
        ])
    );

    return layout.element;
}

/* =========================================================
   7. REGISTERED ROUTE DISPATCH
   ========================================================= */

export function createWastePage(result, content) {
    if (result.kind !== "route") {
        return null;
    }

    switch (result.route.activity) {
        case "WasteManagementActivity":
            return createWasteOverviewPage(content);

        case "WasteClassificationActivity":
            return createClassificationPage(content);

        case "BiodegradableActivity":
        case "NonBiodegradableActivity":
        case "RecyclableActivity":
            return createCategoryPage(
                content,
                result.route.activity
            );

        case "WasteSegregationActivity":
            return createInstructionPage(
                content,
                "segregation"
            );

        case "RecyclableMaterialsActivity":
            return createMaterialsPage(content);

        case "RecyclingConceptsActivity":
            return createRecyclingConceptsPage(content);

        case "RecyclingTipsActivity":
            return createInstructionPage(
                content,
                "tips"
            );

        default:
            return null;
    }
}
