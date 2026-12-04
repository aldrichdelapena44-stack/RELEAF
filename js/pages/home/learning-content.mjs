/**
 * RELEAF - Homepage Learning Content Adapters
 */

import { getSeasonalCropsForDisplay } from "../plantation/guide-content.mjs";

function normalizeName(value) {

    return String(value)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

/*
 * Explicit aliases verified against the original
 * SeasonRepository and PlantRepository.
 */

const CROP_ALIASES = Object.freeze({

    "pechay / bok choy": "pechay",

    "kangkong (water spinach)": "kangkong"
});

export function buildLearningContent({

    plants,

    pests,

    seasons,

    harvestData,

    faqs,

    recyclingPractices,

    soil

}) {

    const plantsByName = new Map(

        plants.map(plant => [
            normalizeName(plant.name),
            plant
        ])
    );

    const plantsById = new Map(

        plants.map(plant => [
            plant.id,
            plant
        ])
    );

    const harvestById = new Map(

        harvestData.records.map(record => [
            record.id,
            record
        ])
    );


    /*
     * Preserve all seasonal crop names and descriptions.
     * Add harvest guidance only when a matching source
     * record exists.
     */

    const seasonal = seasons.map(season => ({

        id: season.id,

        name: season.name,

        dates: season.dates,

        image: season.image,

        crops: season.crops.map(crop => {

            const normalized = normalizeName(
                crop.name
            );

            const alias = CROP_ALIASES[normalized];

            const plant = alias

                ? plantsById.get(alias)

                : plantsByName.get(normalized);

            const harvest = plant

                ? harvestById.get(plant.id) ?? null

                : null;

            return {

                name: crop.name,

                description: crop.description,

                opensDetail: crop.opensDetail,

                detailRoute: crop.detailRoute,

                plantId: plant?.id ?? null,

                image: plant?.image ?? null,

                harvest
            };
        })
    }));


    const careStepCount = plants.reduce(

        (total, plant) =>
            total + plant.careSteps.length,

        0
    );

    const cropCount = seasonal.reduce(

        (total, season) =>
            total + season.crops.length,

        0
    );


    const displayCropCount = seasonal.reduce(
        (total, season) => total + getSeasonalCropsForDisplay(season).length,
        0
    );

    /*
     * Counts come directly from the datasets.
     * They are educational inventory counts, not analytics.
     */

    const statistics = [

        {
            value: plants.length,

            title: "Plant Profiles",

            description:
                `Explore complete plant information and ${careStepCount} original care instructions.`,

            icon: "ic_plant_24.svg",

            activity: "PlantInformationActivity",

            actionLabel: "Explore Plants"
        },

        {
            value: pests.length,

            title: "Common Pests",

            description:
                "Discover pest descriptions, characteristics and practical control guidance.",

            icon: "ic_bug_24.svg",

            activity: "CommonPestsActivity",

            actionLabel: "Browse Pests"
        },

        {
            value: seasons.length,

            title: "Planting Seasons",

            description:
                `Learn about ${displayCropCount} displayed seasonal crop entries across the planting guides.`,

            image: seasonal[0].image,

            activity: "SeasonalPlantingGuideActivity",

            actionLabel: "View Seasons"
        },

        {
            value: faqs.length,

            title: "Answered FAQs",

            description:
                "Find answers to frequently asked questions about RELEAF and sustainable living.",

            icon: "ic_faq_expand_24.svg",

            activity: "FAQActivity",

            actionLabel: "Read FAQs"
        }
    ];


    const timeline = recyclingPractices.steps.map(

        (step, index) => ({

            number: index + 1,

            title: step.title,

            description: step.description,

            image: step.image
        })
    );


    const soilTopics = soil.topics.map(topic => ({

        id: topic.id,

        name: topic.name,

        image: topic.image,

        description: topic.detail.description,

        activity: "SoilDetailActivity",

        params: {
            topic: topic.id
        }
    }));


    const primarySoil = soilTopics.find(
        topic => topic.id === "loam"
    );

    const secondarySoil = soilTopics.find(
        topic => topic.id === "nutrients"
    );

    if (!primarySoil || !secondarySoil) {

        throw new Error(
            "Required soil collage topics are missing."
        );
    }


    return {

        seasonal,

        statistics,

        timeline,

        soilTopics,

        soilCollage: [
            primarySoil,
            secondarySoil
        ],

        counts: {

            plants: plants.length,

            pests: pests.length,

            seasons: seasons.length,

            cropEntries: cropCount,

            displayCropEntries: displayCropCount,

            careSteps: careStepCount,

            faqs: faqs.length,

            recyclingSteps: timeline.length,

            soilTopics: soilTopics.length
        }
    };
}
