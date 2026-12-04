/**
 * RELEAF - Botanical Editorial Footer
 */

import {
    BRAND_WORDMARK,
    FOOTER_LINKS,
    FOOTER_EXPLORE_LINKS
} from "../config/navigation.mjs";

import {
    element,
    routeLink
} from "../utils/dom.mjs";

import {
    createFoliageDivider
} from "./foliage-divider.mjs";

function createColumn(title, entries) {

    const column = element("section", {
        className: "site-footer__column"
    });

    const links = element("nav", {
        className: "site-footer__links",
        attrs: { "aria-label": title }
    });

    for (const item of entries) {
        links.append(
            routeLink(item.activity, item.label, {
                params: item.params ?? {}
            })
        );
    }

    column.append(
        element("h2", { text: title }),
        links
    );

    return column;
}

export function createFooter(mount) {

    const foliage = createFoliageDivider();

    const body = element("div", {
        className: "site-footer__body"
    });

    const inner = element("div", {
        className: "site-footer__inner"
    });

    const brand = element("div", {
        className: "site-footer__brand"
    });

    const logoLink = routeLink(
        "HomeActivity",
        undefined,
        { className: "footer-brand-plaque" }
    );

    logoLink.setAttribute("aria-label", "RELEAF Home");

    const wordmark = element("span", {
        className: "brand-wordmark"
    });

    wordmark.append(
        element("img", {
            attrs: {
                src: `./${BRAND_WORDMARK}`,
                alt: "RELEAF"
            }
        })
    );

    logoLink.append(wordmark);

    brand.append(
        logoLink,

        element("p", {
            className: "site-footer__tagline",
            text: "Your Guide to Sustainable Living"
        }),

        element("p", {
            className: "site-footer__tagline",
            text: "Explore practical knowledge for healthier plants, responsible waste management and a greener environment."
        })
    );

    inner.append(
        brand,
        createColumn("Quick Links", FOOTER_LINKS),
        createColumn("Explore", FOOTER_EXPLORE_LINKS)
    );

    const bottom = element("div", {
        className: "site-footer__bottom"
    });

    const motionButton = element("button", {
        className: "foliage-motion-button",
        text: "Pause foliage motion",
        attrs: { type: "button" }
    });

    let paused = false;

    motionButton.addEventListener("click", () => {

        paused = !paused;

        foliage.setPaused(paused);

        motionButton.textContent = paused
            ? "Resume foliage motion"
            : "Pause foliage motion";
    });

    bottom.append(
        element("p", {
            text: "RELEAF - Your Guide to Sustainable Living"
        }),
        motionButton
    );

    body.append(inner, bottom);

    mount.replaceChildren(foliage.element, body);
}
