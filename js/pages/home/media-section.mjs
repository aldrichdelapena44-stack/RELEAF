import { createSavedMediaSpotlight } from "./saved-media-spotlight.mjs";

/**
 * RELEAF - Homepage Media Spotlight
 */

import {
    element,
    routeLink,
    createIcon
} from "../../utils/dom.mjs";

import {
    createCoverflow
} from "../../components/coverflow.mjs";


function createVideoSpotlight() {
    return createSavedMediaSpotlight({
        emptyTitle: "No video available yet"
    });
}

function createMediaShortcut(record) {

    const link = routeLink(

        record.activity,

        undefined,

        {
            className: "media-shortcut"
        }
    );

    const icon = element("span", {
        className: "media-shortcut__icon"
    });

    icon.append(
        createIcon(record.icon)
    );

    link.append(

        icon,

        element("span", {
            text: record.title
        }),

    );

    return link;
}


export function createMediaSection(content) {

    const section = element("section", {

        className: "home-media",

        attrs: {
            id: "media-learning",
            "aria-labelledby": "media-learning-title"
        }
    });

    const container = element("div", {
        className: "container"
    });

    const grid = element("div", {
        className: "home-media__grid"
    });

    const editorial = element("div", {

        className: "home-media__content",

        attrs: {
            "data-reveal": ""
        }
    });

    const shortcuts = element("nav", {

        className: "media-shortcuts",

        attrs: {
            "aria-label": "RELEAF media shortcuts"
        }
    });

    for (const record of content.shortcuts) {

        shortcuts.append(
            createMediaShortcut(record)
        );
    }

    editorial.append(

        element("span", {
            className: "eyebrow",
            text: "CAPTURE. OBSERVE. LEARN."
        }),

        element("h2", {

            text: "See nature from a different perspective.",

            attrs: {
                id: "media-learning-title"
            }
        }),

        element("p", {

            text:
                "Explore the visual side of sustainable living. Use RELEAF's camera and media galleries to document plants, observe garden conditions and revisit your learning experiences."
        }),

        shortcuts
    );

    const spotlight = createVideoSpotlight();

    grid.append(
        spotlight.element,
        editorial
    );


    /* Center-focus educational image previews */

    const preview = element("div", {
        className: "media-preview"
    });

    const heading = element("div", {

        className: "media-preview__heading",

        attrs: {
            "data-reveal": ""
        }
    });

    heading.append(

        element("span", {
            className: "eyebrow",
            text: "A CLOSER LOOK"
        }),

        element("h2", {
            text: "Explore RELEAF in pictures."
        }),

        element("p", {
            text:
                "These original educational illustrations come from RELEAF's learning repositories. They are previews, not photographs captured by your account."
        })
    );

    const coverflow = createCoverflow(
        content.previews
    );

    const footer = element("div", {
        className: "media-preview__footer"
    });

    footer.append(

        routeLink(

            "ImageActivity",

            "Open Photo Gallery",

            {
                className: "btn btn-primary"
            }
        ),

        routeLink(

            "CameraActivity",

            "Open Camera",

            {
                className: "btn btn-secondary"
            }
        )
    );

    preview.append(

        heading,

        coverflow.element,

        footer
    );

    container.append(
        grid,
        preview
    );

    section.append(container);

    return Object.freeze({

        element: section,

        destroy() {
            spotlight.destroy();
            coverflow.destroy();
        }
    });
}
