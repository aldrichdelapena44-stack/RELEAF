/**
 * RELEAF - Recommended Plants, Seasonal Guides and Soil
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createLearningCard,
    plantCardData
} from "../../components/card.mjs";

import {
    getSeasonalCropsForDisplay
} from "./guide-content.mjs";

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

const PLANTATION = {
    label: "Plantation Management",
    activity: "PlantationManagementActivity"
};

const RECOMMENDED = {
    label: "Recommended Plants",
    activity: "RecommendedPlantsActivity"
};

const SEASONS = {
    label: "Seasonal Planting Guide",
    activity: "SeasonalPlantingGuideActivity"
};

const SOIL = {
    label: "Soil Requirements",
    activity: "SoilRequirementsActivity"
};


function createRelatedActions(items) {

    const actions = element("div", {
        className: "education-related"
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


function createRecommendationGroup(group) {

    const section = element("section", {

        className: "recommendation-group",

        attrs: {
            "aria-labelledby": `recommendation-${group.id}`
        }
    });

    const header = element("div", {
        className: "recommendation-group__header"
    });

    const icon = element("div", {
        className: "recommendation-group__icon"
    });

    icon.append(

        element("img", {
            attrs: {
                src: `./${group.image}`,
                alt: "",
                loading: "lazy"
            }
        })
    );

    const heading = element("div", {
        className: "recommendation-group__heading"
    });

    heading.append(

        element("h2", {
            text: group.name,
            attrs: {
                id: `recommendation-${group.id}`
            }
        }),

        element("p", {
            text:
                `${group.dates} | ${group.entries.length} plant recommendations`
        })
    );

    header.append(

        icon,

        heading,

        routeLink(
            "SeasonDetailActivity",
            "View Season Guide",
            {
                className: "btn btn-secondary btn-small",
                params: {
                    id: group.id
                }
            }
        )
    );

    const grid = element("div", {
        className: "catalog-grid"
    });

    for (const entry of group.entries) {

        grid.append(

            createLearningCard({

                ...plantCardData(entry.plant, {
                    number: entry.number,
                    badge: group.name
                }),

                reveal: false
            })
        );
    }

    section.append(header, grid);

    return section;
}


function createRecommendedPage(content) {

    const layout = createEducationalLayout({

        eyebrow: "GROW WITH THE SEASONS",

        title: "Recommended Plants for Different Seasons",

        description:
            "Explore the original RELEAF plant recommendations for the Cool, Rainy and Dry seasons.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            RECOMMENDED
        ],

        meta: [
            `${content.recommendationCount} recommendations`,
            `${content.recommendations.length} planting seasons`
        ]
    });

    const toolbar = element("div", {
        className: "recommendation-toolbar"
    });

    const filters = element("div", {
        className: "catalog-filters",
        attrs: {
            role: "group",
            "aria-label": "Filter recommendations by season"
        }
    });

    const status = element("p", {
        className: "catalog-result-count",
        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const groups = content.recommendations.map(group => ({
        id: group.id,
        count: group.entries.length,
        node: createRecommendationGroup(group)
    }));

    const buttons = [];

    function select(id) {

        let visibleCount = 0;

        for (const group of groups) {

            const visible = !id || group.id === id;

            group.node.hidden = !visible;

            if (visible) {
                visibleCount += group.count;
            }
        }

        for (const item of buttons) {

            item.button.setAttribute(
                "aria-pressed",
                String(item.id === id)
            );
        }

        status.textContent =
            `Showing ${visibleCount} of ${content.recommendationCount} recommendations.`;
    }

    const options = [
        { id: "", name: "All Seasons" },
        ...content.recommendations
    ];

    for (const option of options) {

        const button = element("button", {

            className: "catalog-filter",

            text: option.name,

            attrs: {
                type: "button",
                "aria-pressed": "false"
            }
        });

        button.addEventListener("click", () => {
            select(option.id);
        });

        buttons.push({
            id: option.id,
            button
        });

        filters.append(button);
    }

    toolbar.append(

        element("p", {
            className: "catalog-filter-label",
            text: "Choose a planting season"
        }),

        filters,

        status
    );

    layout.body.append(

        toolbar,

        ...groups.map(group => group.node),

        element("p", {
            className: "guide-note",

            text:
                "The recommendations retain their original seasonal associations. A plant may appear in more than one season. Explore Plant Information for the complete plant repository."
        }),

        createRelatedActions([
            {
                activity: "SeasonalPlantingGuideActivity",
                label: "Seasonal Planting Guide",
                primary: true
            },
            {
                activity: "PlantInformationActivity",
                label: "Browse All Plants"
            }
        ])
    );

    select("");

    return layout.element;
}


function createSeasonGuideCard(season) {

    const card = element("article", {

        className: "season-guide-card",

        attrs: {
            "data-reveal": ""
        }
    });

    const icon = element("div", {
        className: "season-guide-card__icon"
    });

    icon.append(

        element("img", {
            attrs: {
                src: `./${season.image}`,
                alt: "",
                loading: "lazy"
            }
        })
    );

    card.append(

        icon,

        element("h2", {
            text: season.name
        }),

        element("p", {
            text: season.dates
        }),

        element("span", {
            className: "education-pill",
            text: `${getSeasonalCropsForDisplay(season).length} seasonal crops`
        }),

        routeLink(
            "SeasonDetailActivity",
            "Explore Season",
            {
                className: "btn btn-primary",
                params: {
                    id: season.id
                }
            }
        )
    );

    return card;
}


function createSeasonGuidePage(content) {

    const layout = createEducationalLayout({

        eyebrow: "PLANT WITH CONFIDENCE",

        title: "Seasonal Planting Guide",

        description:
            "Discover the original seasonal growing guidance and suggested crops for each planting period.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            SEASONS
        ],

        meta: [
            `${content.seasons.length} seasons`,
            `${content.displayCropCount} displayed crop entries`
        ]
    });

    const grid = element("div", {
        className: "season-guide-grid"
    });

    for (const season of content.seasons) {
        grid.append(createSeasonGuideCard(season));
    }

    layout.body.append(

        createEducationHeading(
            "Choose your planting season.",
            "Explore the growing guidance for each season."
        ),

        grid,

        element("p", {
            className: "guide-note",
            text:
                "Season dates follow the original RELEAF educational guide. Actual weather and local growing conditions may vary."
        }),

        createRelatedActions([
            {
                activity: "RecommendedPlantsActivity",
                label: "Recommended Plants",
                primary: true
            },
            {
                activity: "PlantationManagementActivity",
                label: "Plantation Management"
            }
        ])
    );

    return layout.element;
}


function createMissingGuidePage(parent, label) {

    const layout = createEducationalLayout({

        eyebrow: "PLANTATION MANAGEMENT",

        title: `${label} not found`,

        description:
            "The requested record does not exist in the RELEAF repository.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            parent,
            {
                label: "Not found"
            }
        ]
    });

    layout.body.append(

        createEmptyState({

            title: "Choose another learning topic",

            description:
                "Return to the original collection to find an available record.",

            activity: parent.activity,

            actionLabel: "Return to guide"
        })
    );

    return layout.element;
}


function createSeasonDetailPage(content, id) {

    const season = content.findSeason(id);

    if (!season) {
        return createMissingGuidePage(SEASONS, "Season");
    }

    const displayedCrops = getSeasonalCropsForDisplay(season);

    const layout = createEducationalLayout({

        eyebrow: "SEASONAL PLANTING",

        title: season.name,

        description: season.dates,

        breadcrumbs: [
            HOME,
            PLANTATION,
            SEASONS,
            {
                label: season.name
            }
        ],

        meta: [
            `${displayedCrops.length} crop entries shown`
        ]
    });

    const overview = element("div", {
        className: "season-detail-overview"
    });

    const intro = element("div", {
        className: "season-detail-overview__content"
    });

    intro.append(

        element("h2", {
            text: `Growing during the ${season.name.toLowerCase()}`
        }),

        element("p", {
            text:
                `Explore the original crop descriptions for ${season.dates}.`
        }),

        routeLink(
            "RecommendedPlantsActivity",
            "Explore Recommended Plants",
            {
                className: "btn btn-primary"
            }
        )
    );

    overview.append(

        createEducationImage({
            image: season.image,
            name: season.name,
            caption: season.dates
        }),

        intro
    );

    const crops = element("ol", {
        className: "season-detail-crops"
    });

    /*
     * Crop entries remain non-clickable, matching the
     * original Android Seasonal Detail behavior.
     */

    displayedCrops.forEach((crop, index) => {

        const item = element("li", {

            className: "season-detail-crop",

            attrs: {
                "data-reveal": ""
            }
        });

        item.append(

            element("span", {

                className: "season-detail-crop__number",

                text: String(index + 1).padStart(2, "0"),

                attrs: {
                    "aria-hidden": "true"
                }
            }),

            element("h3", {
                text: crop.name
            }),

            element("p", {
                text: crop.description
            })
        );

        crops.append(item);
    });

    layout.body.append(

        overview,

        createEducationHeading(
            "Crops for this season",
            "Read the original growing guidance for each crop."
        ),

        crops,

        createRelatedActions([
            {
                activity: "SeasonalPlantingGuideActivity",
                label: "All Planting Seasons"
            },
            {
                activity: "PlantInformationActivity",
                label: "Browse Plant Information",
                primary: true
            }
        ])
    );

    return layout.element;
}


function createSoilOverviewPage(content) {

    const layout = createEducationalLayout({

        eyebrow: "BUILD A HEALTHIER GARDEN",

        title: "Soil Requirements",

        description:
            "Explore the soil conditions and preparation practices that support healthy plant growth.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            SOIL
        ],

        meta: [
            `${content.soilTopics.length} soil topics`
        ]
    });

    const grid = element("div", {
        className: "soil-guide-grid"
    });

    content.soilTopics.forEach((topic, index) => {

        grid.append(

            createLearningCard({

                title: topic.name,

                description: topic.detail.description,

                image: topic.image,

                number: index + 1,

                activity: "SoilDetailActivity",

                params: {
                    topic: topic.id
                },

                actionLabel: "Explore topic"
            })
        );
    });

    layout.body.append(

        createEducationHeading(
            "Healthy soil starts here.",
            "Choose one of the original soil learning topics."
        ),

        grid,

        createRelatedActions([
            {
                activity: "PlantationManagementActivity",
                label: "Plantation Management"
            },
            {
                activity: "PlantInformationActivity",
                label: "Browse Plant Information",
                primary: true
            }
        ])
    );

    return layout.element;
}


function createSoilInformationPanel(title, text, dark = false) {

    const panel = element("section", {

        className: dark
            ? "soil-information-panel soil-information-panel--dark"
            : "soil-information-panel"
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


function createSoilDetailPage(content, id) {

    const topic = content.findSoilTopic(id);

    if (!topic) {
        return createMissingGuidePage(SOIL, "Soil topic");
    }

    const detail = topic.detail;

    const layout = createEducationalLayout({

        eyebrow: "SOIL REQUIREMENTS",

        title: detail.title,

        breadcrumbs: [
            HOME,
            PLANTATION,
            SOIL,
            {
                label: detail.title
            }
        ]
    });

    const grid = element("div", {
        className: "education-detail"
    });

    const information = element("div", {
        className: "education-detail__content"
    });

    information.append(

        createSoilInformationPanel(
            "Description",
            detail.description
        ),

        createSoilInformationPanel(
            "Importance",
            detail.importance,
            true
        ),

        createSoilInformationPanel(
            "Tips",
            detail.tips
        )
    );

    grid.append(

        createEducationImage({
            image: topic.image,
            name: detail.title
        }),

        information
    );

    layout.body.append(

        grid,

        createRelatedActions([
            {
                activity: "SoilRequirementsActivity",
                label: "Back to Soil Requirements"
            },
            {
                activity: "PlantCareActivity",
                label: "Explore Plant Care",
                primary: true
            }
        ])
    );

    return layout.element;
}


export function createGuidePage(result, content) {

    if (result.kind !== "route") {
        return null;
    }

    switch (result.route.activity) {

        case "RecommendedPlantsActivity":

            return createRecommendedPage(content);

        case "SeasonalPlantingGuideActivity":

            return createSeasonGuidePage(content);

        case "SeasonDetailActivity":

            return createSeasonDetailPage(
                content,
                result.params.id
            );

        case "SoilRequirementsActivity":

            return createSoilOverviewPage(content);

        case "SoilDetailActivity":

            return createSoilDetailPage(
                content,
                result.params.topic
            );

        default:

            return null;
    }
}
