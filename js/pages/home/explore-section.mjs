/**
 * RELEAF - Start Exploring Feature Grid
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createFeatureCard
} from "../../components/card.mjs";


export function createExploreSection(features) {

    const section = element("section", {

        className: "home-explore",

        attrs: {
            "aria-labelledby": "explore-title"
        }
    });

    const container = element("div", {
        className: "container"
    });

    const header = element("div", {
        className: "home-section-heading"
    });

    const title = element("div", {
        className: "home-section-heading__title"
    });

    title.append(

        element("span", {

            className: "eyebrow",

            text: "START EXPLORING"
        }),

        element("h2", {

            text: "Everything you need to live sustainably.",

            attrs: {
                id: "explore-title"
            }
        })
    );

    header.append(

        title,

        element("p", {

            className: "home-section-heading__description",

            text: "Choose a learning area and discover practical guides for healthier plants, effective pest management and responsible waste practices."
        })
    );


    const grid = element("div", {
        className: "home-explore__grid"
    });


    for (const feature of features) {

        const card = createFeatureCard(feature);

        if (feature.secondaryActivity) {

            const body = card.querySelector(
                ".learning-card__body"
            );

            body.append(

                routeLink(

                    feature.secondaryActivity,

                    "Seasonal Guide",

                    { className: "explore-secondary-link" }
                )
            );
        }

        grid.append(card);
    }


    container.append(
        header,
        grid
    );

    section.append(container);

    return section;
}
