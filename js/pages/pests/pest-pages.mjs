/**
 * RELEAF - Complete Pest Control Pages
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createFeatureCard,
    createLearningCard,
    pestCardData,
    createSpecGrid
} from "../../components/card.mjs";

import {
    createEducationalLayout,
    createEducationHeading,
    createEducationImage,
    createEmptyState,
    createRecordCatalog
} from "../../components/education-layout.mjs";

import {
    pestSpecifications,
    pestDetailHref
} from "./pest-content.mjs";


const HOME = {
    label: "Home",
    activity: "HomeActivity"
};

const PESTS = {
    label: "Pest Control",
    activity: "PestControlActivity"
};

const COMMON = {
    label: "Common Plant Pests",
    activity: "CommonPestsActivity"
};

const CHARACTERISTICS = {
    label: "Pest Characteristics",
    activity: "PestCharacteristicsActivity"
};


function createRelatedActions(items) {

    const actions = element("div", {
        className: "pest-learning-links"
    });

    for (const item of items) {

        actions.append(

            routeLink(
                item.activity,
                item.label,
                {
                    className: item.primary
                        ? "btn btn-primary"
                        : "btn btn-secondary",

                    params: item.params ?? {}
                }
            )
        );
    }

    return actions;
}


/* =========================================================
   1. PEST CONTROL OVERVIEW
   ========================================================= */

function createPestOverviewPage(content) {

    const layout = createEducationalLayout({

        eyebrow: "PROTECT YOUR GARDEN",

        title: "Pest Control",

        description:
            "Understand common plant pests, recognize signs of damage and discover practical prevention and control guidance.",

        breadcrumbs: [
            HOME,
            PESTS
        ],

        meta: [
            `${content.counts.pests} pest profiles`,

            `${content.counts.prevention} prevention methods`,

            `${content.counts.techniques} control techniques`
        ]
    });

    const grid = element("div", {
        className: "pest-overview-grid"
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
            "Understand, prevent and manage.",
            "Choose a pest learning guide to explore."
        ),

        grid,

        createRelatedActions([
            {
                activity: "PlantationManagementActivity",
                label: "Explore Plantation Management"
            },
            {
                activity: "PestIdentificationActivity",
                label: "Start with Pest Identification",
                primary: true
            }
        ])
    );

    return layout.element;
}


/* =========================================================
   2. COMMON PESTS AND CHARACTERISTICS CATALOGS
   ========================================================= */

function createPestCatalogPage(
    content,
    characteristics = false
) {

    const current = characteristics
        ? CHARACTERISTICS
        : COMMON;

    const layout = createEducationalLayout({

        eyebrow: characteristics
            ? "RECOGNIZE PEST CHARACTERISTICS"
            : "KNOW YOUR GARDEN PESTS",

        title: characteristics
            ? "Pest Characteristics and Descriptions"
            : "Common Plant Pest Information",

        description: characteristics
            ? "Review key traits to support pest identification."
            : "Explore common pests that may affect garden plants.",

        breadcrumbs: [
            HOME,
            PESTS,
            current
        ],

        meta: [
            `${content.counts.pests} pest profiles`,

            `${content.categories.length} pest classifications`
        ]
    });

    const catalog = createRecordCatalog({

        entries: content.entries,

        searchLabel: "Search pests",

        searchHint:
            "Try aphids, whiteflies or leaf damage",

        filterLabel: "Pest classification",

        itemLabel: "pests",

        renderCard(entry) {

            const pest = entry.pest;

            const data = pestCardData(
                pest,
                {
                    number: entry.number
                }
            );

            const card = createLearningCard({

                ...data,

                description: characteristics
                    ? pest.characteristicsInfo
                    : pest.meaning,

                actionLabel: characteristics
                    ? "View characteristics"
                    : "View details",

                reveal: false
            });

            /*
             * Preserve the original characteristics mode
             * without introducing a new route definition.
             */

            const action = card.querySelector(
                ".learning-card__action"
            );

            action.setAttribute(
                "href",
                pestDetailHref(
                    pest.id,
                    characteristics
                )
            );

            return card;
        }
    });

    catalog.classList.add("pest-catalog");

    layout.body.append(

        createEducationHeading(

            characteristics
                ? "Explore pest characteristics."
                : "Browse common plant pests.",

            "Search by name, scientific name, classification or descriptive information. Filter using the original pest types."
        ),

        catalog,

        createRelatedActions([
            {
                activity: "PestControlActivity",
                label: "Pest Control"
            },
            {
                activity: characteristics
                    ? "CommonPestsActivity"
                    : "PestCharacteristicsActivity",

                label: characteristics
                    ? "Common Plant Pest Information"
                    : "Explore Pest Characteristics",

                primary: true
            },
            {
                activity: "PestIdentificationActivity",
                label: "Pest Identification Guide"
            }
        ])
    );

    return layout.element;
}


/* =========================================================
   3. PEST DETAIL HELPERS
   ========================================================= */

function createMissingPestPage(characteristics) {

    const parent = characteristics
        ? CHARACTERISTICS
        : COMMON;

    const layout = createEducationalLayout({

        eyebrow: "PEST CONTROL",

        title: "Pest not found",

        description:
            "The requested pest does not exist in the RELEAF repository.",

        breadcrumbs: [
            HOME,
            PESTS,
            parent,
            {
                label: "Not found"
            }
        ]
    });

    layout.body.append(

        createEmptyState({
            title: "Choose another pest",

            description:
                "Return to the pest collection to browse available educational profiles.",

            activity: parent.activity,

            actionLabel: "Return to pest catalog"
        })
    );

    return layout.element;
}


function createDetailPanel(title, text, dark = false) {

    const panel = element("section", {

        className: dark
            ? "pest-detail-panel pest-detail-panel--dark"
            : "pest-detail-panel"
    });

    panel.append(

        element("h2", {
            text: title
        }),

        element("p", {
            text
        })
    );

    return panel;
}


function createDetailSwitcher(pest, characteristics) {

    const nav = element("nav", {

        className: "pest-detail-switcher",

        attrs: {
            "aria-label": "Pest detail view"
        }
    });

    for (const option of [
        {
            label: "Common Pest Information",
            characteristics: false
        },
        {
            label: "Characteristics and Identification",
            characteristics: true
        }
    ]) {

        nav.append(

            element("a", {

                text: option.label,

                attrs: {

                    href: pestDetailHref(
                        pest.id,
                        option.characteristics
                    ),

                    "aria-current":
                        option.characteristics === characteristics
                            ? "page"
                            : null
                }
            })
        );
    }

    return nav;
}


/* =========================================================
   4. INDIVIDUAL PEST DETAIL
   ========================================================= */

function createPestDetailPage(
    content,
    id,
    characteristics
) {

    const pest = content.findPest(id);

    if (!pest) {
        return createMissingPestPage(characteristics);
    }

    const parent = characteristics
        ? CHARACTERISTICS
        : COMMON;

    const layout = createEducationalLayout({

        eyebrow: characteristics
            ? "PEST CHARACTERISTICS"
            : "COMMON PLANT PEST INFORMATION",

        title: pest.name,

        description: pest.scientificName,

        breadcrumbs: [
            HOME,
            PESTS,
            parent,
            {
                label: pest.name
            }
        ],

        meta: [
            pest.type
        ]
    });

    const detail = element("div", {
        className: "education-detail pest-detail"
    });

    const info = element("div", {
        className: "education-detail__content"
    });

    info.append(

        element("h2", {
            text: characteristics
                ? "Description"
                : "Meaning"
        }),

        element("p", {

            className: "education-detail__description",

            text: characteristics
                ? pest.characteristicsInfo
                : pest.meaning
        }),

        element("h2", {
            text: "Pest specifications"
        }),

        createSpecGrid(
            pestSpecifications(pest)
        )
    );

    /*
     * Both modes retain access to every original field.
     * The selected mode determines the primary description.
     */

    if (characteristics) {

        info.append(

            createDetailPanel(
                "How to Identify",
                pest.commonInfo,
                true
            ),

            createDetailPanel(
                "Meaning",
                pest.meaning
            )
        );

    } else {

        info.append(

            createDetailPanel(
                "How to Identify",
                pest.commonInfo
            ),

            createDetailPanel(
                "Characteristics and Description",
                pest.characteristicsInfo,
                true
            )
        );
    }

    detail.append(

        createEducationImage({
            image: pest.image,
            name: pest.name,
            caption: pest.type
        }),

        info
    );

    layout.body.append(

        createDetailSwitcher(
            pest,
            characteristics
        ),

        detail,

        createRelatedActions([
            {
                activity: parent.activity,
                label: "Back to Pest Catalog"
            },
            {
                activity: "PestIdentificationActivity",
                label: "Identification Guide"
            },
            {
                activity: "PestPreventionActivity",
                label: "Prevention Methods"
            },
            {
                activity: "PestTechniquesActivity",
                label: "Control Techniques",
                primary: true
            }
        ])
    );

    return layout.element;
}


/* =========================================================
   5. ORIGINAL PEST IDENTIFICATION GUIDE
   ========================================================= */

function createIdentificationBlock(block, index) {

    const section = element("section", {

        className: "pest-identification-card",

        attrs: {
            "data-reveal": ""
        }
    });

    /*
     * The first original XML block has a separate
     * magnifying-glass icon followed by its heading.
     * All other blocks begin with their heading.
     */

    const headingIndex = index === 0
        ? 1
        : 0;

    const heading = element("div", {
        className: "pest-identification-card__heading"
    });

    heading.append(

        element("span", {

            className: "pest-identification-card__number",

            text: String(index + 1).padStart(2, "0"),

            attrs: {
                "aria-hidden": "true"
            }
        })
    );

    if (index === 0) {

        heading.append(

            element("span", {
                text: block.texts[0],
                attrs: {
                    "aria-hidden": "true"
                }
            })
        );
    }

    heading.append(

        element("h2", {
            text: block.texts[headingIndex]
        })
    );

    section.append(heading);

    const remaining = block.texts.slice(
        headingIndex + 1
    );

    remaining.forEach((text, position) => {

        /*
         * Inspection blocks contain description,
         * a short subheading, and the original list.
         * Preserve their exact source strings.
         */

        const tag =
            remaining.length === 3 &&
            position === 1

                ? "h3"

                : "p";

        section.append(

            element(tag, {
                text
            })
        );
    });

    return section;
}


function createIdentificationPage(content) {

    const guide = content.identification;

    const layout = createEducationalLayout({

        eyebrow: "OBSERVE BEFORE YOU ACT",

        title: guide.title,

        description: guide.introduction,

        breadcrumbs: [
            HOME,
            PESTS,
            {
                label: "Pest Identification"
            }
        ],

        meta: [
            `${guide.blocks.length} learning sections`
        ]
    });

    const grid = element("div", {
        className: "pest-identification-grid"
    });

    guide.blocks.forEach((block, index) => {

        grid.append(
            createIdentificationBlock(
                block,
                index
            )
        );
    });

    layout.body.append(

        grid,

        createRelatedActions([
            {
                activity: "PestControlActivity",
                label: "Pest Control"
            },
            {
                activity: "CommonPestsActivity",
                label: "Browse Common Pests",
                primary: true
            },
            {
                activity: "PestCharacteristicsActivity",
                label: "Pest Characteristics"
            }
        ])
    );

    return layout.element;
}


/* =========================================================
   6. CAUSES, PREVENTION AND CONTROL TECHNIQUES
   ========================================================= */

function createGuidancePage(content, key) {

    const guide = content.guidance[key];

    const layout = createEducationalLayout({

        eyebrow: guide.eyebrow,

        title: guide.title,

        description: guide.description,

        breadcrumbs: [
            HOME,
            PESTS,
            {
                label: guide.title
            }
        ],

        meta: [
            `${guide.records.length} learning entries`
        ]
    });

    const grid = element("ol", {
        className: "pest-guidance-grid"
    });

    guide.records.forEach((record, index) => {

        const card = element("li", {

            className: "pest-guidance-card",

            attrs: {
                "data-reveal": ""
            }
        });

        card.append(

            element("span", {

                className: "pest-guidance-card__number",

                text: String(index + 1).padStart(2, "0"),

                attrs: {
                    "aria-hidden": "true"
                }
            }),

            element("h3", {
                text: record.title
            }),

            element("p", {
                text: record.description
            })
        );

        grid.append(card);
    });

    layout.body.append(

        createEducationHeading(
            "Explore practical guidance.",
            "Read the original RELEAF learning entries."
        ),

        grid
    );

    if (key === "techniques") {

        layout.body.append(

            element("p", {

                className: "pest-education-note",

                text:
                    "Before applying pest-control products, follow the approved product label and applicable local safety requirements."
            })
        );
    }

    const related = [

        {
            activity: "PestControlActivity",
            label: "Pest Control"
        },

        {
            activity: "PestIdentificationActivity",
            label: "Identification Guide"
        }
    ];

    for (const [otherKey, other] of Object.entries(
        content.guidance
    )) {

        if (otherKey === key) continue;

        related.push({

            activity: other.activity,

            label: other.title,

            primary: related.length === 2
        });
    }

    layout.body.append(
        createRelatedActions(related)
    );

    return layout.element;
}


/* =========================================================
   7. ROUTE DISPATCH
   ========================================================= */

export function createPestPage(result, content) {

    if (result.kind !== "route") {
        return null;
    }

    switch (result.route.activity) {

        case "PestControlActivity":

            return createPestOverviewPage(
                content
            );

        case "CommonPestsActivity":

            return createPestCatalogPage(
                content,
                false
            );

        case "PestCharacteristicsActivity":

            return createPestCatalogPage(
                content,
                true
            );

        case "PestDetailActivity":

            return createPestDetailPage(
                content,
                result.params.id,
                result.query.get("mode") === "characteristics"
            );

        case "PestIdentificationActivity":

            return createIdentificationPage(
                content
            );

        case "PestCausesActivity":

            return createGuidancePage(
                content,
                "causes"
            );

        case "PestPreventionActivity":

            return createGuidancePage(
                content,
                "prevention"
            );

        case "PestTechniquesActivity":

            return createGuidancePage(
                content,
                "techniques"
            );

        default:

            return null;
    }
}
