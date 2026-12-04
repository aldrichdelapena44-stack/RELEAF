/**
 * RELEAF - Plantation Educational Content
 */

import {
    normalizeSearch
} from "../../services/search-service.mjs";

export const PLANTATION_ROUTES = Object.freeze([
    "PlantationManagementActivity",
    "PlantInformationActivity",
    "PlantDetailActivity",
    "PlantCareActivity",
    "PlantCareDetailActivity"
]);

/*
 * Five overview destinations from the original
 * PlantationManagementActivity.
 */

export const PLANTATION_OVERVIEW = Object.freeze([

    {
        title: "Seasonal Planting Guide",
        description:
            "Explore the original Dry, Rainy and Cool season planting guides.",
        image:
            "img/icons/overview_seasonal_planting_icon.png",
        activity: "SeasonalPlantingGuideActivity"
    },

    {
        title: "Recommended Plants for Different Seasons",
        description:
            "Discover the original plant recommendations for each planting season.",
        image:
            "img/icons/overview_recommended_plants_icon.png",
        activity: "RecommendedPlantsActivity"
    },

    {
        title: "Plant Information and Descriptions",
        description:
            "Explore plant profiles and essential growing details.",
        image:
            "img/icons/overview_plant_information_icon.png",
        activity: "PlantInformationActivity"
    },

    {
        title: "Basic Plant Care Instructions",
        description:
            "Explore practical care guidance for healthy plants.",
        image:
            "img/icons/overview_plant_care_icon.png",
        activity: "PlantCareActivity"
    },

    {
        title: "Soil Requirements",
        description:
            "Learn about soil composition, drainage, nutrients, pH and preparation.",
        image:
            "img/icons/overview_soil_requirements_icon.png",
        activity: "SoilRequirementsActivity"
    }
]);

export function plantSpecifications(plant) {

    return [
        {
            label: "Sunlight",
            value: plant.sunlight
        },
        {
            label: "Watering",
            value: plant.watering
        },
        {
            label: "Soil",
            value: plant.soil
        },
        {
            label: "Planting Period",
            value: plant.plantingPeriod
        }
    ];
}

export function buildPlantationContent(plants) {

    const byId = new Map();

    const entries = plants.map((plant, index) => {

        if (byId.has(plant.id)) {
            throw new Error(`Duplicate plant ID: ${plant.id}`);
        }

        byId.set(plant.id, plant);

        return {
            plant,

            number: index + 1,

            category: plant.season,

            searchableText: normalizeSearch([
                plant.name,
                plant.season,
                plant.description,
                plant.sunlight,
                plant.watering,
                plant.soil,
                plant.plantingPeriod,

                ...plant.careSteps.flatMap(
                    step => [step.title, step.body]
                )
            ].join(" "))
        };
    });

    return Object.freeze({

        entries,

        overview: PLANTATION_OVERVIEW,

        plantCount: plants.length,

        careStepCount: plants.reduce(
            (total, plant) =>
                total + plant.careSteps.length,
            0
        ),

        findPlant(id) {
            return byId.get(id) ?? null;
        }
    });
}
