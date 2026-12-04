/**
 * RELEAF - Recycling Action Timeline
 */

import {

    element,

    routeLink

} from "../../utils/dom.mjs";


export function createTimelineSection(content) {

    const section = element("section", {

        className: "home-timeline section--dark",

        attrs: {

            id: "recycling-timeline",

            "aria-labelledby": "recycling-timeline-title"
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

            text: "SIMPLE ACTIONS. GREENER HABITS."
        }),

        element("h2", {

            text:
                `Make recycling easier in ${content.counts.recyclingSteps} steps.`,

            attrs: {
                id: "recycling-timeline-title"
            }
        })
    );

    header.append(

        title,

        element("p", {

            className: "home-section-heading__description",

            text:
                "Follow the original recycling practices and build more responsible everyday habits."
        })
    );

    const timeline = element("ol", {

        className: "recycling-timeline"
    });

    timeline.style.setProperty(

        "--step-count",

        String(content.timeline.length)
    );


    for (const step of content.timeline) {

        const item = element("li", {

            className: "timeline-step",

            attrs: {
                "data-reveal": ""
            }
        });

        const image = element("div", {

            className: "timeline-step__image"
        });

        image.append(

            element("img", {

                attrs: {

                    src: `./${step.image}`,

                    alt: step.title,

                    loading: "lazy",

                    decoding: "async"
                }
            })
        );

        item.append(

            element("span", {

                className: "timeline-step__number",

                text: String(step.number)
                    .padStart(2, "0"),

                attrs: {
                    "aria-hidden": "true"
                }
            }),

            image,

            element("h3", {
                text: step.title
            }),

            element("p", {
                text: step.description
            })
        );

        timeline.append(item);
    }


    const actions = element("div", {

        className: "timeline-actions"
    });

    actions.append(

        routeLink(

            "RecyclingConceptsActivity",

            "Explore Recycling Practices",

            {
                className: "btn btn-primary"
            }
        ),

        routeLink(

            "WasteSegregationActivity",

            "Waste Segregation Guide",

            {
                className: "btn btn-outline"
            }
        )
    );

    container.append(

        header,

        timeline,

        actions
    );

    section.append(container);

    return section;
}
