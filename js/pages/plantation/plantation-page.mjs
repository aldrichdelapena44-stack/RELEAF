import { createHarvestPlanner } from "../../components/harvest-planner.mjs";

/**
 * RELEAF - Plantation Management Pages
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createFeatureCard,
    createLearningCard,
    plantCardData,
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
    plantSpecifications
} from "./plant-content.mjs";


const HOME = {
    label: "Home",
    activity: "HomeActivity"
};

const PLANTATION = {
    label: "Plantation Management",
    activity: "PlantationManagementActivity"
};

const PLANTS = {
    label: "Plant Information",
    activity: "PlantInformationActivity"
};

const CARE = {
    label: "Plant Care",
    activity: "PlantCareActivity"
};


function createOverviewPage(content) {

    const layout = createEducationalLayout({

        eyebrow: "GROW WITH RELEAF",

        title: "Plantation Management",

        description:
            "Discover practical knowledge for healthier plants, seasonal growing and proper soil care.",

        breadcrumbs: [
            HOME,
            PLANTATION
        ],

        meta: [
            `${content.plantCount} plant profiles`,
            `${content.careStepCount} care instructions`
        ]
    });

    const grid = element("div", {
        className: "education-overview-grid"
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
            "Explore your growing journey.",
            "Choose an educational guide to begin learning."
        ),

        grid
    );

    return layout.element;
}


function createPlantCatalogPage(content, care = false) {

    const current = care
        ? CARE
        : PLANTS;

    const layout = createEducationalLayout({

        eyebrow: care
            ? "PRACTICAL GROWING GUIDES"
            : "DISCOVER YOUR NEXT PLANT",

        title: care
            ? "Basic Plant Care Instructions"
            : "Plant Information and Descriptions",

        description: care
            ? "Explore practical care guidance for healthy plants."
            : "Explore plant profiles and essential growing details.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            current
        ],

        meta: care
            ? [
                `${content.plantCount} plants`,
                `${content.careStepCount} care steps`
            ]
            : [
                `${content.plantCount} plant profiles`
            ]
    });

    const catalog = createRecordCatalog({

        entries: content.entries,

        searchLabel: "Search plants",

        searchHint:
            "Try eggplant, lettuce or sunlight",

        filterLabel: "Growing season",

        itemLabel: "plants",

        renderCard(entry) {

            const plant = entry.plant;

            const data = plantCardData(
                plant,
                {
                    number: entry.number
                }
            );

            return createLearningCard({

                ...data,

                activity: care
                    ? "PlantCareDetailActivity"
                    : "PlantDetailActivity",

                actionLabel: care
                    ? "View care guide"
                    : "View details",

                reveal: false
            });
        }
    });

    layout.body.append(

        createEducationHeading(

            care
                ? "Find the care guide you need."
                : "Browse the plant collection.",

            "Search by plant name or growing information, or filter by the original season categories."
        ),

        catalog
    );

    const related = element("div", {
        className: "education-related"
    });

    related.append(

        routeLink(
            "PlantationManagementActivity",
            "Plantation Management",
            {
                className: "btn btn-secondary"
            }
        ),

        routeLink(

            care
                ? "PlantInformationActivity"
                : "PlantCareActivity",

            care
                ? "Browse Plant Information"
                : "Browse Plant Care Guides",

            {
                className: "btn btn-primary"
            }
        )
    );

    layout.body.append(related);

    return layout.element;
}


function createMissingPlantPage(care) {

    const layout = createEducationalLayout({

        eyebrow: "PLANTATION MANAGEMENT",

        title: "Plant not found",

        description:
            "The requested plant does not exist in the RELEAF repository.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            care ? CARE : PLANTS,
            {
                label: "Not found"
            }
        ]
    });

    layout.body.append(

        createEmptyState({

            title: "Choose another plant",

            description:
                "Return to the plant collection to find an available educational record.",

            activity: care
                ? "PlantCareActivity"
                : "PlantInformationActivity",

            actionLabel: "Return to plant catalog"
        })
    );

    return layout.element;
}


function createPlantDetailPage(content, id) {

    const plant = content.findPlant(id);

    if (!plant) {
        return createMissingPlantPage(false);
    }

    const layout = createEducationalLayout({

        eyebrow: "PLANT INFORMATION",

        title: plant.name,

        description:
            "Discover the original growing information and care requirements for this plant.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            PLANTS,
            {
                label: plant.name
            }
        ],

        meta: [
            plant.season
        ]
    });

    const detail = element("div", {
        className: "education-detail"
    });

    const visual = createEducationImage({
        image: plant.image,
        name: plant.name,
        caption: plant.name
    });

    const information = element("div", {
        className: "education-detail__content"
    });

    information.append(

        element("h2", {
            text: "About this plant"
        }),

        element("p", {
            className: "education-detail__description",
            text: plant.description
        }),

        element("h2", {
            text: "Growing requirements"
        }),

        createSpecGrid(
            plantSpecifications(plant)
        )
    );

    const actions = element("div", {
        className: "education-related"
    });

    actions.append(

        routeLink(
            "PlantCareDetailActivity",
            "View Plant Care Guide",
            {
                className: "btn btn-primary",
                params: {
                    id: plant.id
                }
            }
        ),

        routeLink(
            "SoilRequirementsActivity",
            "Explore Soil Requirements",
            {
                className: "btn btn-secondary"
            }
        )
    );

    information.append(actions);

    detail.append(
        visual,
        information
    );

    layout.body.append(detail, createHarvestPlanner(plant));

    const back = element("div", {
        className: "education-related"
    });

    back.append(

        routeLink(
            "PlantInformationActivity",
            "Back to Plant Information",
            {
                className: "btn btn-secondary"
            }
        )
    );

    layout.body.append(back);

    return layout.element;
}


function createCareStep(step, index) {

    const item = element("li", {
        className: "care-step",
        attrs: {
            "data-reveal": ""
        }
    });

    const body = element("div", {
        className: "care-step__content"
    });

    body.append(

        element("h3", {
            text: step.title
        }),

        element("p", {
            text: step.body
        })
    );

    item.append(

        element("span", {
            className: "care-step__number",
            text: String(index + 1).padStart(2, "0"),
            attrs: {
                "aria-hidden": "true"
            }
        }),

        body
    );

    return item;
}


function createPlantCareDetailPage(content, id) {

    const plant = content.findPlant(id);

    if (!plant) {
        return createMissingPlantPage(true);
    }

    const layout = createEducationalLayout({

        eyebrow: "BASIC PLANT CARE INSTRUCTIONS",

        title: `${plant.name} Care Guide`,

        description:
            "Follow the original practical care instructions for this plant.",

        breadcrumbs: [
            HOME,
            PLANTATION,
            CARE,
            {
                label: plant.name
            }
        ],

        meta: [
            plant.season,
            `${plant.careSteps.length} care steps`
        ]
    });

    const detail = element("div", {
        className: "education-detail"
    });

    const information = element("div", {
        className: "education-detail__content"
    });

    information.append(

        element("h2", {
            text: plant.name
        }),

        element("p", {
            className: "education-detail__description",
            text: plant.description
        }),

        createSpecGrid(
            plantSpecifications(plant)
        ),

        routeLink(
            "PlantDetailActivity",
            "View Plant Information",
            {
                className: "btn btn-primary",
                params: {
                    id: plant.id
                }
            }
        )
    );

    detail.append(

        createEducationImage({
            image: plant.image,
            name: plant.name
        }),

        information
    );

    const guide = element("section", {
        className: "care-guide",
        attrs: {
            "aria-label": `${plant.name} care steps`
        }
    });

    const steps = element("ol", {
        className: "care-guide__steps"
    });

    plant.careSteps.forEach((step, index) => {

        steps.append(
            createCareStep(step, index)
        );
    });

    guide.append(

        createEducationHeading(
            "Step-by-step plant care.",
            "Follow the instructions in their original order."
        ),

        steps
    );

    const actions = element("div", {
        className: "education-related"
    });

    actions.append(

        routeLink(
            "PlantCareActivity",
            "Back to Plant Care",
            {
                className: "btn btn-secondary"
            }
        ),

        routeLink(
            "PlantDetailActivity",
            "Plant Information",
            {
                className: "btn btn-primary",
                params: {
                    id: plant.id
                }
            }
        )
    );

    layout.body.append(
        detail,
        guide,
        actions
    );

    return layout.element;
}


export function createPlantationPage(result, content) {

    if (result.kind !== "route") {
        return null;
    }

    switch (result.route.activity) {

        case "PlantationManagementActivity":

            return createOverviewPage(content);

        case "PlantInformationActivity":

            return createPlantCatalogPage(
                content,
                false
            );

        case "PlantDetailActivity":

            return createPlantDetailPage(
                content,
                result.params.id
            );

        case "PlantCareActivity":

            return createPlantCatalogPage(
                content,
                true
            );

        case "PlantCareDetailActivity":

            return createPlantCareDetailPage(
                content,
                result.params.id
            );

        default:

            return null;
    }
}
