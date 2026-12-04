/**
 * RELEAF - Seasonal Planting and Soil Content
 */

export const GUIDE_ROUTES = Object.freeze([
    "RecommendedPlantsActivity",
    "SeasonalPlantingGuideActivity",
    "SeasonDetailActivity",
    "SoilRequirementsActivity",
    "SoilDetailActivity"
]);

// Website-only seasonal display exclusions. The auto-generated Android
// dataset remains unchanged; these records are simply omitted from the
// seasonal guide presentation.
const SEASONAL_CROP_DISPLAY_EXCLUSIONS = Object.freeze({
    dry: Object.freeze(["watermelon"]),
    rainy: Object.freeze(["pineapple"]),
    cool: Object.freeze(["onion", "strawberry"])
});

export function getSeasonalCropsForDisplay(season) {

    if (!season || !Array.isArray(season.crops)) {
        return [];
    }

    const excluded = new Set(
        SEASONAL_CROP_DISPLAY_EXCLUSIONS[season.id] ?? []
    );

    return season.crops.filter(crop => {
        const baseName = crop.name
            .trim()
            .toLowerCase()
            .split(/\s*\(/, 1)[0];

        return !excluded.has(baseName);
    });
}


export function buildGuideContent({
    plants,
    seasons,
    recommendedPlants,
    soil
}) {

    const plantMap = new Map(
        plants.map(plant => [plant.id, plant])
    );

    const seasonMap = new Map(
        seasons.map(season => [season.id, season])
    );

    const soilMap = new Map(
        soil.topics.map(topic => [topic.id, topic])
    );

    let placementNumber = 0;

    const recommendations = recommendedPlants.map(group => {

        const season = seasonMap.get(group.id);

        if (!season) {
            throw new Error(`Unknown recommendation season: ${group.id}`);
        }

        const entries = group.plantIds.map(id => {

            const plant = plantMap.get(id);

            if (!plant) {
                throw new Error(`Missing recommended plant: ${id}`);
            }

            return {
                plant,
                number: ++placementNumber
            };
        });

        return {
            id: group.id,
            name: group.name,
            image: group.image,
            dates: season.dates,
            entries
        };
    });

    return Object.freeze({

        recommendations,

        seasons,

        soilTopics: soil.topics,

        recommendationCount: placementNumber,

        distinctRecommendationCount: new Set(
            recommendations.flatMap(group =>
                group.entries.map(entry => entry.plant.id)
            )
        ).size,

        // Original source count is retained for dataset parity.
        cropCount: seasons.reduce(
            (total, season) => total + season.crops.length,
            0
        ),

        // Count visible in the website's seasonal guide presentation.
        displayCropCount: seasons.reduce(
            (total, season) =>
                total + getSeasonalCropsForDisplay(season).length,
            0
        ),

        findSeason(id) {
            return seasonMap.get(id) ?? null;
        },

        findSoilTopic(id) {
            return soilMap.get(id) ?? null;
        }
    });
}
