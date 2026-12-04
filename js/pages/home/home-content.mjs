/**
 * RELEAF - Homepage Content Adapters
 *
 * Educational content is derived from the verified
 * Android datasets, not manually recreated records.
 */

export const MARQUEE_TOPICS = Object.freeze([
    "Eggplant: a warm-season crop that prefers fertile, well-drained soil.",
    "Tomato: steady moisture helps support healthy fruit development.",
    "String Beans: climbing varieties benefit from a sturdy trellis.",
    "Okra: harvest the young pods while they are still tender.",
    "Pechay: a fast-growing leafy vegetable for Philippine home gardens.",
    "Chili Pepper: regular harvesting can encourage continued fruiting.",
    "Bell Pepper: fruits can mature in green, red, yellow, or orange shades.",
    "Bitter Gourd: give its climbing vines a strong support to grow on.",
    "Mustard Greens: harvest outer leaves while keeping the growing center.",
    "Peanut: its edible pods develop underground after flowering.",
    "Squash: allow enough room for its spreading vines to grow.",
    "Cucumber: provide support for climbing types and keep soil evenly moist.",
    "Kangkong: this leafy vegetable is commonly grown in moist conditions.",
    "Rice: healthy establishment starts with suitable water and field conditions.",
    "Corn: full sunlight helps this tall cereal crop grow well.",
    "Alugbati: a climbing leafy vegetable that benefits from a simple support.",
    "Bottle Gourd: train its long vines along a sturdy trellis.",
    "Ridge Gourd: harvest fruits while young and tender for eating.",
    "Sweet Potato: its spreading vines can cover the soil as they grow.",
    "Taro (Gabi): grow it in moisture-retentive soil with good growing conditions."
]);


export function buildHomeContent({
    plants,
    pests,
    recommendedPlants,
    soil,
    homeBannerSlides
}) {

    const firstGroup = recommendedPlants.find(
        group => group.plantIds.length > 0
    );

    const featuredPlant = plants.find(
        plant => plant.id === firstGroup?.plantIds[0]
    );

    const featuredPest = pests[0];

    const featuredSoil = soil.topics[0];

    if (
        !featuredPlant ||
        !featuredPest ||
        !featuredSoil
    ) {
        throw new Error("Required homepage educational content is missing.");
    }


    /* Representative records, not fabricated popularity rankings. */

    const spotlights = [

        {
            title: featuredPlant.name,
            description: featuredPlant.description,
            image: featuredPlant.image,

            category: "Recommended Plant",
            badge: firstGroup.name,

            activity: "PlantDetailActivity",

            params: {
                id: featuredPlant.id
            }
        },

        {
            title: featuredPest.name,
            description: featuredPest.meaning,
            image: featuredPest.image,

            category: "Common Pest",
            badge: featuredPest.type,

            activity: "PestDetailActivity",

            params: {
                id: featuredPest.id
            }
        },

        {
            title: featuredSoil.name,
            description: featuredSoil.detail.description,
            image: featuredSoil.image,

            category: "Soil Requirements",
            badge: "Soil Health",

            activity: "SoilDetailActivity",

            params: {
                topic: featuredSoil.id
            }
        }
    ];


    /*
     * Original HomeActivity module labels and descriptions,
     * plus the approved combined Soil & Seasons entry.
     */

    const features = [

        {
            title: "Plantation Management",
            description: "Seasonal planting and plant care.",
            image: "img/icons/home_plant_icon.png",

            activity: "PlantationManagementActivity",

            actionLabel: "Explore Plants"
        },

        {
            title: "Pest Control",
            description: "Pest identification, prevention, management.",
            image: "img/icons/home_pest_icon.png",

            activity: "PestControlActivity",

            actionLabel: "Explore Pests"
        },

        {
            title: "Waste Management",
            description: "Waste classification, segregation, and recycling.",
            image: "img/icons/home_waste_icon.png",

            activity: "WasteManagementActivity",

            actionLabel: "Explore Waste"
        },

        {
            title: "Soil & Seasons",
            description: "Discover soil requirements and seasonal planting guides.",
            image: featuredSoil.image,

            activity: "SoilRequirementsActivity",

            secondaryActivity: "SeasonalPlantingGuideActivity",

            actionLabel: "Explore Soil"
        }
    ];


    if (
        !Array.isArray(homeBannerSlides.slides) ||
        homeBannerSlides.slides.length === 0 ||
        !Number.isFinite(homeBannerSlides.intervalMs) ||
        homeBannerSlides.intervalMs <= 0
    ) {
        throw new Error("Original home banner content is invalid.");
    }


    return {

        spotlights,

        features,

        marquee: MARQUEE_TOPICS,

        banners: {
            slides: homeBannerSlides.slides,
            intervalMs: homeBannerSlides.intervalMs
        }
    };
}
