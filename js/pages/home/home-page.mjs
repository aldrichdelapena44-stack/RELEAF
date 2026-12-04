/**
 * RELEAF - Complete Editorial Homepage
 */

import { element } from "../../utils/dom.mjs";

import {
    buildHomeContent
} from "./home-content.mjs";

import {
    buildShowcaseContent
} from "./showcase-content.mjs";

import {
    buildLearningContent
} from "./learning-content.mjs";

import {
    buildMediaPreviewContent
} from "./media-content.mjs";

import {
    createHeroSection
} from "./hero-section.mjs";

import {
    createMarqueeSection
} from "./marquee-section.mjs";

import {
    createExploreSection
} from "./explore-section.mjs";

import {
    createBannerSection
} from "./banner-section.mjs";

import {

    createRecommendedPlantsSection,

    createCommonPestsSection

} from "./learning-showcase.mjs";

import {
    createWasteSection
} from "./waste-section.mjs";

import {
    createSeasonalSection
} from "./seasonal-section.mjs";

import {
    createStatisticsSection
} from "./statistics-section.mjs";

import {
    createMediaSection
} from "./media-section.mjs";

import {
    createTimelineSection
} from "./timeline-section.mjs";

import {
    createSoilSection
} from "./soil-section.mjs";

import {
    createWeatherPreview
} from "../weather/weather-preview.mjs";


/* Import required public educational datasets only. */

import { plants } from "../../../data/plants.js";

import { pests } from "../../../data/pests.js";

import {
    recommendedPlants
} from "../../../data/recommended_plants.js";

import { soil } from "../../../data/soil.js";

import {
    homeBannerSlides
} from "../../../data/home_banner_slides.js";

import { waste } from "../../../data/waste.js";



import { seasons } from "../../../data/seasons.js";

import {
    harvestData
} from "../../../data/harvest_data.js";

import { faqs } from "../../../data/faqs.js";

import {
    recyclingPractices
} from "../../../data/recycling_practices.js";


/* Prepare educational data once. */

const homeContent = buildHomeContent({

    plants,

    pests,

    recommendedPlants,

    soil,

    homeBannerSlides
});

const showcaseContent = buildShowcaseContent({

    plants,

    pests,

    recommendedPlants,

    waste,

});

const learningContent = buildLearningContent({

    plants,

    pests,

    seasons,

    harvestData,

    faqs,

    recyclingPractices,

    soil
});

const mediaContent = buildMediaPreviewContent(
    homeContent.spotlights
);


export function createHomePage({

    profile,

    searchService

}) {

    const page = element("div", {
        className: "home-page"
    });


    /* 01 - Botanical hero and featured learning carousel */

    const hero = createHeroSection({

        profile,

        searchService,

        spotlights: homeContent.spotlights
    });


    /* 02 - Infinite educational ticker */

    const marquee = createMarqueeSection(
        homeContent.marquee
    );

    /* 03 - Weather preview directly below the hero and topic ticker. */
    const weatherPreview = createWeatherPreview();


    /* 04 - Start exploring bento */

    const explore = createExploreSection(
        homeContent.features
    );


    /* 04 - Original RELEAF quote banners */

    const banners = createBannerSection(
        homeContent.banners
    );


    /* 05 - Recommended Plants edge-peek carousel */

    const recommended =
        createRecommendedPlantsSection(
            showcaseContent
        );


    /* 06 - Common Pests edge-peek carousel */

    const commonPests =
        createCommonPestsSection(
            showcaseContent
        );


    /* 07 - Waste classification fanned Polaroid carousel */

    const wasteLearning =
        createWasteSection(
            showcaseContent
        );


    /* 08 - Interactive seasonal planting switcher */

    const seasonal = createSeasonalSection(
        learningContent
    );


    /* 09 - Glassmorphic educational statistics */

    const statistics = createStatisticsSection(
        learningContent
    );


    /* 10 - Media spotlight and center-focus coverflow */

    const media = createMediaSection(
        mediaContent
    );


    /* 11 - Four-step recycling timeline */

    const timeline = createTimelineSection(
        learningContent
    );


    /* 12 - Overlapping soil requirements collage */

    const soilLearning = createSoilSection(
        learningContent
    );


    page.append(

        hero.element,

        marquee,

        weatherPreview.element,

        explore,

        banners.element,

        recommended.element,

        commonPests.element,

        wasteLearning.element,

        seasonal,

        statistics,

        media.element,

        timeline,

        soilLearning
    );


    let started = false;


    function start() {

        if (started) return;

        started = true;

        hero.start();

        banners.start();

        recommended.start();

        commonPests.start();

        wasteLearning.start();
    }


    function destroy() {

        hero.destroy();

        banners.destroy();

        recommended.destroy();

        commonPests.destroy();

        wasteLearning.destroy();

        media.destroy();

        weatherPreview.destroy();

        started = false;
    }


    return Object.freeze({

        element: page,

        start,

        destroy
    });
}
