/**
 * RELEAF - Interactive Seasonal Planting
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import { getSeasonalCropsForDisplay } from "../plantation/guide-content.mjs";

const SVG_NS = "http://www.w3.org/2000/svg";

function svgNode(tag, attributes) {

    const node = document.createElementNS(
        SVG_NS,
        tag
    );

    for (const [name, value] of Object.entries(attributes)) {

        node.setAttribute(name, String(value));
    }

    return node;
}


/**
 * Decorative botanical line illustration.
 * Uses inline SVG rather than introducing new image assets.
 */

function createBotanicalArt() {

    const svg = svgNode("svg", {

        class: "season-visual__art",

        viewBox: "0 0 400 440",

        preserveAspectRatio: "xMidYMid slice",

        "aria-hidden": "true",

        focusable: "false"
    });

    const paths = [

        "M35 440 Q105 245 65 50",

        "M65 440 Q150 260 200 200",

        "M355 440 Q292 250 342 35",

        "M330 440 Q255 285 210 230",

        "M74 160 Q20 115 26 75 Q84 93 74 160Z",

        "M85 225 Q150 130 180 163 Q160 225 85 225Z",

        "M72 310 Q10 278 12 229 Q68 240 72 310Z",

        "M113 334 Q190 250 224 275 Q179 329 113 334Z",

        "M331 145 Q275 110 292 58 Q344 90 331 145Z",

        "M322 220 Q378 147 396 183 Q385 225 322 220Z",

        "M320 310 Q245 245 252 212 Q319 240 320 310Z",

        "M345 362 Q395 310 398 265 Q346 289 345 362Z"
    ];

    for (const path of paths) {

        svg.append(

            svgNode("path", {

                d: path,

                fill: "none",

                stroke: "currentColor",

                "stroke-width": 1.5,

                "stroke-linecap": "round"
            })
        );
    }

    return svg;
}


function createCropCard(crop) {

    const card = element("article", {

        className: "season-crop"
    });

    const top = element("div", {

        className: "season-crop__top"
    });

    if (crop.image) {

        top.append(

            element("img", {

                className: "season-crop__image",

                attrs: {

                    src: `./${crop.image}`,

                    alt: "",

                    loading: "lazy",

                    decoding: "async"
                }
            })
        );
    }

    top.append(

        element("h4", {
            text: crop.name
        })
    );

    card.append(

        top,

        element("p", {
            text: crop.description
        })
    );


    /*
     * No detail links are attached to crop entries.
     * This preserves the original Android seasonal behavior.
     */

    if (crop.harvest) {

        card.append(

            element("span", {

                className: "harvest-estimate",

                text:
                    `Estimated harvest: ${crop.harvest.daysToHarvest} days`
            })
        );

        const guidance = element("details", {

            className: "harvest-guidance"
        });

        guidance.append(

            element("summary", {
                text: "Harvest guidance"
            }),

            element("p", {
                text: crop.harvest.harvestDescription
            })
        );

        card.append(guidance);
    }

    return card;
}


function createSeasonPanel(season) {

    const displayedCrops = getSeasonalCropsForDisplay(season);

    const panel = element("div", {

        className: "season-panel",

        attrs: {

            id: `season-panel-${season.id}`,

            role: "tabpanel",

            "aria-labelledby": `season-tab-${season.id}`,

            tabindex: "0"
        }
    });

    const visual = element("div", {

        className: "season-visual"
    });

    const icon = element("div", {

        className: "season-visual__icon"
    });

    icon.append(

        element("img", {

            attrs: {

                src: `./${season.image}`,

                alt: "",

                decoding: "async"
            }
        })
    );

    const actions = element("div", {

        className: "season-visual__actions"
    });

    actions.append(

        routeLink(

            "SeasonDetailActivity",

            "Season Guide",

            {

                className: "btn btn-primary btn-small",

                params: {
                    id: season.id
                }
            }
        ),

        routeLink(

            "RecommendedPlantsActivity",

            "Recommended Plants",

            {
                className: "btn btn-outline btn-small"
            }
        )
    );

    visual.append(

        createBotanicalArt(),

        icon,

        element("h3", {
            text: season.name
        }),

        element("p", {

            className: "season-visual__dates",

            text: season.dates
        }),

        element("span", {

            className: "season-visual__count",

            text: `${displayedCrops.length} seasonal crops`
        }),

        actions
    );


    const crops = element("div", {

        className: "season-crops"
    });

    const grid = element("div", {

        className: "season-crops__grid"
    });

    for (const crop of displayedCrops) {

        grid.append(
            createCropCard(crop)
        );
    }

    crops.append(

        element("h3", {
            text: "Crops for this season"
        }),

        grid,

        element("p", {

            className: "season-crops__note",

            text:
                "Harvest periods are estimates from the original RELEAF plant records. Actual growing conditions may affect maturity. Crops without a matching harvest record retain their original seasonal guidance."
        })
    );

    panel.append(
        visual,
        crops
    );

    return panel;
}


export function createSeasonalSection(content) {

    const section = element("section", {

        className: "home-seasonal section--dark",

        attrs: {

            id: "seasonal-learning",

            "aria-labelledby": "seasonal-learning-title"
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

            text: "GROW WITH NATURE"
        }),

        element("h2", {

            text: "The right crop for the right season.",

            attrs: {
                id: "seasonal-learning-title"
            }
        })
    );

    header.append(

        title,

        element("p", {

            className: "home-section-heading__description",

            text:
                `Explore ${content.counts.seasons} planting seasons and ${content.counts.displayCropEntries} crop recommendations from RELEAF.`
        })
    );

    const switcher = element("div", {

        className: "season-switcher"
    });

    const tabs = element("div", {

        className: "season-tabs",

        attrs: {

            role: "tablist",

            "aria-label": "Select planting season"
        }
    });

    const panels = element("div");

    const buttons = [];
    const seasonPanels = [];

    function select(index, focus = false) {

        buttons.forEach((button, position) => {

            const active = position === index;

            button.setAttribute(
                "aria-selected",
                String(active)
            );

            button.tabIndex = active ? 0 : -1;

            seasonPanels[position].hidden = !active;
        });

        if (focus) {

            buttons[index]?.focus();
        }
    }


    for (const [index, season] of content.seasonal.entries()) {

        const button = element("button", {

            className: "season-tab",

            attrs: {

                id: `season-tab-${season.id}`,

                type: "button",

                role: "tab",

                "aria-controls": `season-panel-${season.id}`,

                "aria-selected": "false",

                tabindex: "-1"
            }
        });

        button.append(

            element("img", {

                attrs: {

                    src: `./${season.image}`,

                    alt: ""
                }
            }),

            element("span", {
                text: season.name
            })
        );

        button.addEventListener("click", () => {

            select(index);
        });

        buttons.push(button);
        tabs.append(button);

        const panel = createSeasonPanel(season);

        panel.hidden = true;

        seasonPanels.push(panel);
        panels.append(panel);
    }


    tabs.addEventListener("keydown", event => {

        const current = buttons.indexOf(
            event.target
        );

        if (current < 0) return;

        let next;

        switch (event.key) {

            case "ArrowRight":

                next = (current + 1) % buttons.length;

                break;

            case "ArrowLeft":

                next =
                    (current - 1 + buttons.length) %
                    buttons.length;

                break;

            case "Home":

                next = 0;

                break;

            case "End":

                next = buttons.length - 1;

                break;

            default:

                return;
        }

        event.preventDefault();

        select(next, true);
    });


    switcher.append(
        tabs,
        panels
    );

    container.append(
        header,
        switcher
    );

    section.append(container);

    // Start with the first original season: Dry Season.
    select(0);

    return section;
}
