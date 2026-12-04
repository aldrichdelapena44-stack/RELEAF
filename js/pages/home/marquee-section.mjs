/**
 * RELEAF - Infinite Educational Marquee
 */

import { element } from "../../utils/dom.mjs";

export function createMarqueeSection(topics) {

    const section = element("section", {

        className: "home-marquee",

        attrs: {
            "aria-label": "Plant facts and growing tips",
            "data-paused": "false"
        }
    });

    const viewport = element("div", {
        className: "home-marquee__viewport"
    });

    const track = element("div", {
        className: "home-marquee__track"
    });


    function createGroup(duplicate = false) {

        const group = element("ul", {

            className: "home-marquee__group",

            attrs: duplicate
                ? { "aria-hidden": "true" }
                : {}
        });

        for (const topic of topics) {

            group.append(

                element("li", {

                    className: "home-marquee__item",

                    text: topic
                })
            );
        }

        return group;
    }


    // Two identical groups produce a seamless horizontal loop.

    track.append(
        createGroup(),
        createGroup(true)
    );

    viewport.append(track);

    const motionButton = element("button", {

        className: "home-marquee__motion",

        text: "Pause",

        attrs: {
            type: "button",
            "aria-label": "Pause plant facts ticker"
        }
    });

    let paused = false;

    motionButton.addEventListener("click", () => {

        paused = !paused;

        section.dataset.paused = String(paused);

        motionButton.textContent =
            paused ? "Resume" : "Pause";

        motionButton.setAttribute(
            "aria-label",

            paused
                ? "Resume plant facts ticker"
                : "Pause plant facts ticker"
        );
    });

    section.append(
        viewport,
        motionButton
    );

    return section;
}
