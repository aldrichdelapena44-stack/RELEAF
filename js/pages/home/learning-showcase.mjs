/**
 * RELEAF - Educational Edge-Peek Showcases
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createLearningCard
} from "../../components/card.mjs";

import {
    attachScrollCarousel
} from "../../components/scroll-carousel.mjs";

function createArrow(label, symbol) {

    return element("button", {

        className: "carousel-control",

        text: symbol,

        attrs: {
            type: "button",
            "aria-label": label
        }
    });
}

export function createLearningShowcase({
    id,
    eyebrow,
    title,
    description,
    records,
    countLabels,
    destination,
    destinationLabel
}) {

    const section = element("section", {

        className: "learning-showcase section--dark",

        attrs: {
            id,
            "aria-labelledby": `${id}-title`
        }
    });

    const container = element("div", {
        className: "container"
    });

    const header = element("div", {

        className: "home-section-heading",

        attrs: {
            "data-reveal": ""
        }
    });

    const heading = element("div", {
        className: "learning-showcase__heading"
    });

    const meta = element("div", {
        className: "learning-showcase__meta"
    });

    for (const label of countLabels) {

        meta.append(

            element("span", {
                className: "showcase-pill",
                text: label
            })
        );
    }

    heading.append(

        element("span", {
            className: "eyebrow",
            text: eyebrow
        }),

        element("h2", {
            text: title,

            attrs: {
                id: `${id}-title`
            }
        }),

        meta
    );

    const intro = element("div", {
        className: "learning-showcase__intro"
    });

    intro.append(

        element("p", {
            className: "home-section-heading__description",
            text: description
        }),

        routeLink(
            destination,
            `${destinationLabel}`,
            {
                className: "btn btn-outline btn-small"
            }
        )
    );

    header.append(
        heading,
        intro
    );

    const carousel = element("div", {

        className: "edge-carousel",

        attrs: {
            role: "region",
            "aria-label": title,
            "aria-roledescription": "carousel"
        }
    });

    const toolbar = element("div", {
        className: "edge-carousel__toolbar"
    });

    const hint = element("p", {

        className: "edge-carousel__hint",

        text: "Drag or swipe to explore more"
    });

    const controls = element("div", {
        className: "carousel-controls"
    });

    const previous = createArrow(
        `Previous ${title} cards`,
        "Previous"
    );

    const next = createArrow(
        `Next ${title} cards`,
        "Next"
    );

    previous.setAttribute(
        "aria-controls",
        `${id}-track`
    );

    next.setAttribute(
        "aria-controls",
        `${id}-track`
    );

    controls.append(previous, next);

    toolbar.append(hint, controls);

    const track = element("div", {

        className:
            "scroll-carousel__track edge-carousel__track",

        attrs: {
            id: `${id}-track`,
            tabindex: "0",
            role: "group",
            "aria-label": `${title} scrollable cards`
        }
    });

    for (const record of records) {

        const item = element("div", {
            className: "edge-carousel__item"
        });

        /*
         * Disable individual reveal animations inside
         * horizontally scrolling cards to avoid blank cards.
         */

        item.append(

            createLearningCard({

                ...record,

                reveal: false
            })
        );

        track.append(item);
    }

    carousel.append(
        toolbar,
        track
    );

    container.append(
        header,
        carousel
    );

    section.append(container);

    const scrolling = attachScrollCarousel(track, {

        align: "start",

        onChange(state) {

            previous.disabled = !state.canPrevious;

            next.disabled = !state.canNext;
        }
    });

    previous.disabled = true;

    previous.addEventListener("click", () => {

        scrolling.step(-1);
    });

    next.addEventListener("click", () => {

        scrolling.step(1);
    });

    track.addEventListener("keydown", event => {

        if (event.target !== track) return;

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            scrolling.step(-1);

        } else if (event.key === "ArrowRight") {

            event.preventDefault();
            scrolling.step(1);

        } else if (event.key === "Home") {

            event.preventDefault();
            scrolling.goTo(0);

        } else if (event.key === "End") {

            event.preventDefault();
            scrolling.goTo(records.length - 1);
        }
    });

    return {

        element: section,

        start() {

            scrolling.refresh();
        },

        destroy() {

            scrolling.destroy();
        }
    };
}

export function createRecommendedPlantsSection(content) {

    return createLearningShowcase({

        id: "recommended-plants",

        eyebrow: "GROW WITH THE SEASONS",

        title: "Recommended Plants",

        description:
            "Discover the original seasonal plant recommendations and explore the growing information for each plant.",

        records: content.recommended,

        countLabels: [

            `${content.counts.recommendedPlacements} recommendations`,

            `${content.counts.recommendationGroups} seasons`
        ],

        destination: "RecommendedPlantsActivity",

        destinationLabel: "Explore all recommendations"
    });
}

export function createCommonPestsSection(content) {

    return createLearningShowcase({

        id: "common-pests",

        eyebrow: "PROTECT YOUR GARDEN",

        title: "Common Plant Pests",

        description:
            "Explore the complete pest collection, recognize common garden problems and discover practical pest-control guidance.",

        records: content.commonPests,

        countLabels: [

            `${content.counts.pests} pest profiles`
        ],

        destination: "CommonPestsActivity",

        destinationLabel: "Browse all pests"
    });
}
