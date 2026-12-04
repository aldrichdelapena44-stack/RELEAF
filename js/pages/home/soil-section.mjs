/**
 * RELEAF - Soil Requirements Editorial Collage
 */

import {

    element,

    routeLink

} from "../../utils/dom.mjs";

const SVG_NS = "http://www.w3.org/2000/svg";


function createConnector() {

    const svg = document.createElementNS(

        SVG_NS,

        "svg"
    );

    svg.setAttribute(

        "class",

        "soil-collage__connector"
    );

    svg.setAttribute(
        "viewBox",
        "0 0 500 450"
    );

    svg.setAttribute(
        "aria-hidden",
        "true"
    );

    svg.setAttribute(
        "focusable",
        "false"
    );

    const path = document.createElementNS(

        SVG_NS,

        "path"
    );

    path.setAttribute(

        "d",

        "M25 270 C0 100 125 5 280 30 S490 120 450 300"
    );

    path.setAttribute(
        "fill",
        "none"
    );

    path.setAttribute(
        "stroke",
        "currentColor"
    );

    path.setAttribute(
        "stroke-width",
        "1.5"
    );

    path.setAttribute(
        "stroke-dasharray",
        "6 8"
    );

    svg.append(path);

    return svg;
}


function createPhoto(topic, variant) {

    const figure = element("figure", {

        className:
            `soil-collage__photo soil-collage__photo--${variant}`
    });

    figure.append(

        element("img", {

            attrs: {

                src: `./${topic.image}`,

                alt: topic.name,

                loading: "lazy",

                decoding: "async"
            }
        }),

        element("figcaption", {
            text: topic.name
        })
    );

    return figure;
}


function createCollage(content) {

    const [primary, secondary] =
        content.soilCollage;

    const collage = element("div", {

        className: "soil-collage",

        attrs: {
            "data-reveal": ""
        }
    });

    const caption = element("div", {

        className: "soil-collage__caption"
    });

    caption.append(

        element("strong", {

            text:
                `${content.counts.soilTopics} soil topics`
        }),

        element("span", {

            text:
                "Build a stronger foundation for plant growth."
        })
    );

    collage.append(

        createConnector(),

        createPhoto(primary, "main"),

        createPhoto(secondary, "secondary"),

        caption
    );

    return collage;
}


export function createSoilSection(content) {

    const section = element("section", {

        className: "home-soil",

        attrs: {

            id: "soil-learning",

            "aria-labelledby": "soil-learning-title"
        }
    });

    const container = element("div", {

        className: "container home-soil__grid"
    });

    const collage = createCollage(content);

    const body = element("div", {

        className: "home-soil__content",

        attrs: {
            "data-reveal": ""
        }
    });

    const topics = element("ul", {

        className: "soil-topic-list"
    });


    for (const topic of content.soilTopics) {

        const item = element("li");

        const link = routeLink(

            topic.activity,

            undefined,

            {

                className: "soil-topic-link",

                params: topic.params
            }
        );

        link.append(

            element("span", {

                className: "soil-topic-link__check",

                text: "\u2713",

                attrs: {
                    "aria-hidden": "true"
                }
            }),

            element("span", {
                text: topic.name
            }),

        );

        item.append(link);

        topics.append(item);
    }


    body.append(

        element("span", {

            className: "eyebrow",

            text: "BUILD A HEALTHIER GARDEN"
        }),

        element("h2", {

            text: "Healthy plants begin with healthy soil.",

            attrs: {
                id: "soil-learning-title"
            }
        }),

        element("p", {

            text:
                "Explore the conditions that support plant growth, from soil composition and drainage to nutrients, pH and preparation."
        }),

        topics,

        routeLink(

            "SoilRequirementsActivity",

            "Explore Soil Requirements",

            {
                className: "btn btn-primary"
            }
        )
    );

    container.append(

        collage,

        body
    );

    section.append(container);

    return section;
}
