/**
 * RELEAF - Educational Statistics Bento
 */

import {
    element,
    routeLink,
    createIcon
} from "../../utils/dom.mjs";

const SVG_NS = "http://www.w3.org/2000/svg";


/*
 * Decorative botanical line art.
 * This does not represent measured trends or analytics.
 */

function createDecoration() {

    const svg = document.createElementNS(
        SVG_NS,
        "svg"
    );

    svg.setAttribute(
        "class",
        "stat-card__decoration"
    );

    svg.setAttribute(
        "viewBox",
        "0 0 100 55"
    );

    svg.setAttribute("aria-hidden", "true");

    svg.setAttribute("focusable", "false");

    for (const definition of [

        "M5 47 Q20 31 40 35 T65 17 Q81 12 95 6",

        "M40 35 Q31 13 20 18 Q21 32 40 35Z",

        "M65 17 Q58 0 49 4 Q48 16 65 17Z",

        "M78 12 Q88 25 96 18 Q93 10 78 12Z"

    ]) {

        const path = document.createElementNS(
            SVG_NS,
            "path"
        );

        path.setAttribute("d", definition);

        path.setAttribute("fill", "none");

        path.setAttribute("stroke", "currentColor");

        path.setAttribute("stroke-width", "1.4");

        path.setAttribute("stroke-linecap", "round");

        svg.append(path);
    }

    return svg;
}


function createStatisticCard(record) {

    const card = element("article", {

        className: "stat-card",

        attrs: {
            "data-reveal": ""
        }
    });

    const icon = element("div", {

        className: "stat-card__icon",

        attrs: {
            "aria-hidden": "true"
        }
    });

    if (record.icon) {

        icon.append(
            createIcon(record.icon)
        );

    } else if (record.image) {

        icon.append(

            element("img", {

                attrs: {

                    src: `./${record.image}`,

                    alt: "",

                    loading: "lazy"
                }
            })
        );
    }

    card.append(

        createDecoration(),

        icon,

        element("span", {

            className: "stat-card__number",

            text: record.value
        }),

        element("h3", {
            text: record.title
        }),

        element("p", {
            text: record.description
        }),

        routeLink(

            record.activity,

            `${record.actionLabel}`,

            {
                className: "btn btn-primary btn-small"
            }
        )
    );

    return card;
}


export function createStatisticsSection(content) {

    const section = element("section", {

        className: "home-statistics section--dark",

        attrs: {

            id: "learning-statistics",

            "aria-labelledby": "learning-statistics-title"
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

    const title = element("div", {

        className: "home-section-heading__title"
    });

    title.append(

        element("span", {

            className: "eyebrow",

            text: "KNOWLEDGE AT YOUR FINGERTIPS"
        }),

        element("h2", {

            text: "One platform. More ways to grow.",

            attrs: {
                id: "learning-statistics-title"
            }
        })
    );

    header.append(

        title,

        element("p", {

            className: "home-section-heading__description",

            text:
                "Explore the verified educational collection adapted from the original RELEAF Android application."
        })
    );

    const grid = element("div", {

        className: "statistics-grid"
    });

    for (const record of content.statistics) {

        grid.append(
            createStatisticCard(record)
        );
    }

    container.append(
        header,
        grid
    );

    section.append(container);

    return section;
}
