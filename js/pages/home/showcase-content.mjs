/**
 * RELEAF - Homepage Showcase Content
 */

import {
    plantCardData,
    pestCardData
} from "../../components/card.mjs";

export function buildShowcaseContent({
    plants,
    pests,
    recommendedPlants,
    waste
}) {

    const plantsById = new Map(

        plants.map(plant => [
            plant.id,
            plant
        ])
    );

    const recommended = [];

    /*
     * Preserve original season order and repeated placements.
     * Do not deduplicate Lettuce or add omitted plants.
     */

    for (const group of recommendedPlants) {

        for (const id of group.plantIds) {

            const plant = plantsById.get(id);

            if (!plant) {

                throw new Error(
                    `Missing recommended plant: ${id}`
                );
            }

            recommended.push({

                ...plantCardData(plant, {

                    number: recommended.length + 1,

                    badge: group.name
                }),

                sourceId: id,

                groupId: group.id
            });
        }
    }

    const commonPests = pests.map(
        (pest, index) => ({

            ...pestCardData(pest, {
                number: index + 1
            }),

            sourceId: pest.id
        })
    );

    /*
     * The homepage carousel presents only the three original
     * waste classifications. Dedicated guide pages remain available
     * through the Waste & Soil navigation.
     */

    const wasteLearning = waste.map(
        (record, index) => ({

            title: record.label,

            description: record.description,

            image: record.image,

            activity: record.androidActivity,

            meta: `${record.examples.length} examples`,

            kind: "classification",

            number: index + 1
        })
    );

    return {

        recommended,

        commonPests,

        wasteLearning,

        counts: {

            recommendedPlacements:
                recommended.length,

            distinctRecommendedPlants:
                new Set(
                    recommended.map(
                        record => record.sourceId
                    )
                ).size,

            recommendationGroups:
                recommendedPlants.length,

            pests:
                commonPests.length,

            wasteCategories:
                waste.length,

            wasteExamples:
                waste.reduce(
                    (count, record) =>
                        count + record.examples.length,
                    0
                )
        }
    };
}
