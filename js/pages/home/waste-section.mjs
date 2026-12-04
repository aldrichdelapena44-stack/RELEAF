/**
 * RELEAF - Fanned Waste Learning Carousel
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createIndexedCarousel,
    handleCarouselKeys
} from "../../components/carousel.mjs";

import {
    attachScrollCarousel
} from "../../components/scroll-carousel.mjs";

export function createWasteSection(content) {

    const records = content.wasteLearning;

    const section = element("section", {

        className: "home-waste",

        attrs: {
            id: "waste-learning",
            "aria-labelledby": "waste-learning-title"
        }
    });

    const container = element("div", {
        className: "container"
    });

    const heading = element("div", {

        className: "home-waste__heading",

        attrs: {
            "data-reveal": ""
        }
    });

    heading.append(

        element("span", {

            className: "eyebrow",

            text: "MAKE EVERY RESOURCE COUNT"
        }),

        element("h2", {

            text: "Waste management made practical.",

            attrs: {
                id: "waste-learning-title"
            }
        }),

        element("p", {

            text:
                `Explore ${content.counts.wasteCategories} waste classifications with ${content.counts.wasteExamples} original examples.`
        })
    );

    const carousel = element("div", {

        className: "fan-carousel",

        attrs: {
            role: "region",
            "aria-label": "Waste learning categories and guides",
            "aria-roledescription": "carousel"
        }
    });

    const track = element("div", {

        className:
            "scroll-carousel__track fan-carousel__track",

        attrs: {
            id: "waste-fan-track",
            tabindex: "0",
            role: "group",
            "aria-label": "Scrollable waste learning cards"
        }
    });

    const controls = element("div", {
        className: "fan-carousel__controls"
    });

    const previous = element("button", {

        className: "carousel-control",

        text: "Previous",

        attrs: {
            type: "button",
            "aria-label": "Previous waste learning card",
            "aria-controls": "waste-fan-track"
        }
    });

    const next = element("button", {

        className: "carousel-control",

        text: "Next",

        attrs: {
            type: "button",
            "aria-label": "Next waste learning card",
            "aria-controls": "waste-fan-track"
        }
    });

    const pagination = element("div", {

        className: "fan-carousel__pagination",

        attrs: {
            role: "group",
            "aria-label": "Select waste learning card"
        }
    });

    const summary = element("div", {

        className: "fan-carousel__summary",

        attrs: {
            "aria-live": "polite"
        }
    });

    const summaryTitle = element("h3");

    const summaryText = element("p");

    const summaryAction = element("div");

    summary.append(
        summaryTitle,
        summaryText,
        summaryAction
    );

    const cards = [];
    const selectors = [];
    const dots = [];

    let scrolling;

    const controller = createIndexedCarousel(

        records.length,

        render
    );

    function choose(index, instant = false) {

        const selected = controller.select(index);

        scrolling?.goTo(selected, {
            instant
        });
    }

    for (const [index, record] of records.entries()) {

        const slot = element("div", {
            className: "fan-carousel__item"
        });

        const card = element("article", {
            className: "waste-polaroid"
        });

        const frame = element("div", {
            className: "waste-polaroid__frame"
        });

        /*
         * Calculate the decorative fan from actual card count.
         * Three cards produce -8, 0 and +8 degrees.
         */

        const middle = (records.length - 1) / 2;

        const distance = middle
            ? (index - middle) / middle
            : 0;

        frame.style.setProperty(
            "--fan-angle",
            `${distance * 8}deg`
        );

        frame.style.setProperty(
            "--fan-offset",
            `${Math.abs(distance) * 18}px`
        );

        const selectButton = element("button", {

            className: "waste-polaroid__select",

            text: "Select",

            attrs: {
                type: "button",
                "aria-pressed": "false",
                "aria-label": `Select ${record.title}`
            }
        });

        selectButton.addEventListener("click", () => {

            choose(index);
        });

        frame.append(

            element("img", {

                attrs: {
                    src: `./${record.image}`,
                    alt: record.title,
                    loading: "lazy",
                    decoding: "async",
                    draggable: "false"
                }
            }),

            element("span", {

                className: "waste-polaroid__number",

                text: String(record.number)
                    .padStart(2, "0")
            }),

            selectButton
        );

        const body = element("div", {
            className: "waste-polaroid__content"
        });

        const link = routeLink(

            record.activity,

            "View guide",

            {
                className: "waste-polaroid__link"
            }
        );

        link.setAttribute(

            "aria-label",

            `View guide: ${record.title}`
        );

        body.append(

            element("h3", {
                text: record.title
            }),

            element("p", {
                className: "waste-polaroid__meta",
                text: record.meta
            }),

            link
        );

        card.append(frame, body);

        slot.append(card);

        track.append(slot);

        cards.push(card);

        selectors.push(selectButton);

        const dot = element("button", {

            className: "carousel-dot",

            attrs: {
                type: "button",
                "aria-label":
                    `Select card ${index + 1}: ${record.title}`,
                "aria-pressed": "false"
            }
        });

        dot.addEventListener("click", () => {

            choose(index);
        });

        dots.push(dot);

        pagination.append(dot);
    }

    function render(index) {

        const record = records[index];

        cards.forEach((card, position) => {

            const active = position === index;

            card.classList.toggle(
                "is-selected",
                active
            );

            selectors[position].setAttribute(
                "aria-pressed",
                String(active)
            );

            dots[position].setAttribute(
                "aria-pressed",
                String(active)
            );
        });

        summaryTitle.textContent = record.title;

        summaryText.textContent = record.description;

        summaryAction.replaceChildren(

            routeLink(

                record.activity,

                "Explore this guide",

                {
                    className: "btn btn-primary btn-small"
                }
            )
        );
    }

    scrolling = attachScrollCarousel(track, {

        align: "center",

        onSettled(index) {

            /*
             * Update the selected record after a manual swipe.
             * Do not trigger another scroll from this callback.
             */

            controller.select(index);
        }
    });

    previous.addEventListener("click", () => {

        choose(controller.index - 1);
    });

    next.addEventListener("click", () => {

        choose(controller.index + 1);
    });

    pagination.addEventListener("keydown", event => {

        handleCarouselKeys(

            event,

            controller,

            index => {

                scrolling.goTo(index);

                dots[index]?.focus();
            }
        );
    });

    track.addEventListener("keydown", event => {

        if (event.target !== track) return;

        handleCarouselKeys(

            event,

            controller,

            index => {

                scrolling.goTo(index);
            }
        );
    });

    controls.append(
        previous,
        pagination,
        next
    );

    carousel.append(
        track,
        controls,
        summary
    );

    const all = element("div", {
        className: "home-waste__all"
    });

    all.append(

        routeLink(

            "WasteManagementActivity",

            "Explore Waste Management",

            {
                className: "btn btn-secondary"
            }
        )
    );

    container.append(

        heading,

        carousel,

        all
    );

    section.append(container);

    /*
     * Begin with the center card selected,
     * matching the reference's fanned composition.
     */

    controller.select(
        Math.floor(records.length / 2)
    );

    render(controller.index);

    return {

        element: section,

        start() {

            scrolling.goTo(
                controller.index,
                { instant: true }
            );

            scrolling.refresh();
        },

        destroy() {

            scrolling.destroy();
        }
    };
}
