/**
 * RELEAF - Center-Focus Coverflow
 */

import {
    element,
    routeLink
} from "../utils/dom.mjs";

import {
    createIndexedCarousel,
    bindCarouselSwipe,
    handleCarouselKeys
} from "./carousel.mjs";


/**
 * Determine the left, center and right records.
 *
 * Never duplicate a record merely to fill an empty slot.
 */

export function coverflowSlots(length, active) {

    if (!Number.isInteger(length) || length < 0) {
        throw new RangeError("Invalid coverflow length.");
    }

    if (length === 0) {
        return [null, null, null];
    }

    if (!Number.isInteger(active)) {
        throw new TypeError("Invalid coverflow index.");
    }

    const center =
        ((active % length) + length) % length;

    if (length === 1) {
        return [null, center, null];
    }

    if (length === 2) {
        return [null, center, (center + 1) % length];
    }

    return [
        (center - 1 + length) % length,
        center,
        (center + 1) % length
    ];
}


export function createCoverflow(records) {

    const root = element("div", {

        className: "coverflow",

        attrs: {
            role: "region",
            "aria-label": "Educational image previews",
            "aria-roledescription": "carousel"
        }
    });

    if (!records.length) {

        root.append(
            element("p", {
                text: "No educational images are available."
            })
        );

        return {
            element: root,
            destroy() {}
        };
    }

    if (records.length === 1) {
        root.classList.add("coverflow--single");
    }

    if (records.length === 2) {
        root.classList.add("coverflow--two");
    }

    const stage = element("div", {
        className: "coverflow__stage"
    });

    const controls = element("div", {
        className: "coverflow__controls"
    });

    const previous = element("button", {
        className: "carousel-control",
        text: "Previous",

        attrs: {
            type: "button",
            "aria-label": "Previous educational preview"
        }
    });

    const next = element("button", {
        className: "carousel-control",
        text: "Next",

        attrs: {
            type: "button",
            "aria-label": "Next educational preview"
        }
    });

    const pagination = element("div", {
        className: "carousel-pagination",

        attrs: {
            role: "group",
            "aria-label": "Select educational preview"
        }
    });

    const summary = element("div", {
        className: "coverflow__summary"
    });

    const status = element("p", {
        className: "coverflow__status",

        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const title = element("h3");
    const description = element("p");
    const action = element("div");

    summary.append(
        status,
        title,
        description,
        action
    );

    const slots = [];
    const dots = [];
    const cleanup = [];

    const controller = createIndexedCarousel(
        records.length,
        render
    );

    for (const position of [
        "left",
        "center",
        "right"
    ]) {

        const card = element("article", {

            className:
                `coverflow__card coverflow__card--${position}`
        });

        const frame = element("div", {
            className: "coverflow__frame"
        });

        const image = element("img", {

            attrs: {
                loading: "lazy",
                decoding: "async",
                draggable: "false"
            }
        });

        const badge = element("span", {
            className: "coverflow__badge"
        });

        const select = element("button", {

            className: "coverflow__select",

            attrs: {
                type: "button",
                "aria-pressed": "false"
            }
        });

        const slot = {
            card,
            image,
            badge,
            select,
            recordIndex: null
        };

        select.addEventListener("click", () => {

            if (slot.recordIndex === null) return;

            controller.select(slot.recordIndex);

            slots[1].select.focus({
                preventScroll: true
            });
        });

        cleanup.push(

            bindCarouselSwipe(frame, direction => {

                if (direction > 0) {
                    controller.next();

                } else {
                    controller.previous();
                }
            })
        );

        frame.append(image, badge);
        card.append(frame, select);

        stage.append(card);
        slots.push(slot);
    }

    for (const [index, record] of records.entries()) {

        const dot = element("button", {

            className: "carousel-dot",

            attrs: {
                type: "button",
                "aria-label":
                    `Preview ${index + 1}: ${record.title}`,
                "aria-pressed": "false"
            }
        });

        dot.addEventListener("click", () => {

            controller.select(index);
        });

        dots.push(dot);
        pagination.append(dot);
    }

    function render(index) {

        const positions = coverflowSlots(
            records.length,
            index
        );

        slots.forEach((slot, position) => {

            const recordIndex = positions[position];

            slot.recordIndex = recordIndex;
            slot.card.hidden = recordIndex === null;

            if (recordIndex === null) return;

            const record = records[recordIndex];
            const active = position === 1;

            slot.image.src = `./${record.image}`;
            slot.image.alt = record.title;

            slot.badge.textContent =
                String(recordIndex + 1).padStart(2, "0");

            slot.select.textContent = record.title;

            slot.select.setAttribute(
                "aria-label",
                active
                    ? `Current preview: ${record.title}`
                    : `Select preview: ${record.title}`
            );

            slot.select.setAttribute(
                "aria-pressed",
                String(active)
            );

            slot.card.classList.toggle(
                "is-active",
                active
            );
        });

        const current = records[index];

        status.textContent =
            `Educational preview ${index + 1} of ${records.length}`;

        title.textContent = current.title;

        description.textContent =
            current.description;

        action.replaceChildren(

            routeLink(
                current.activity,

                "Explore this learning topic",

                {
                    className: "btn btn-primary btn-small",
                    params: current.params ?? {}
                }
            )
        );

        dots.forEach((dot, position) => {

            dot.setAttribute(
                "aria-pressed",
                String(position === index)
            );
        });
    }

    previous.disabled = records.length <= 1;
    next.disabled = records.length <= 1;

    previous.addEventListener("click", () => {
        controller.previous();
    });

    next.addEventListener("click", () => {
        controller.next();
    });

    pagination.addEventListener("keydown", event => {

        handleCarouselKeys(
            event,

            controller,

            index => dots[index]?.focus()
        );
    });

    stage.addEventListener("keydown", event => {

        if (
            event.target instanceof Element &&
            event.target.matches(".coverflow__select")
        ) {

            handleCarouselKeys(
                event,

                controller,

                () => slots[1].select.focus({
                    preventScroll: true
                })
            );
        }
    });

    controls.append(
        previous,
        pagination,
        next
    );

    root.append(
        stage,
        controls,
        summary
    );

    render(0);

    return Object.freeze({

        element: root,

        destroy() {

            for (const dispose of cleanup) {
                dispose();
            }
        }
    });
}
