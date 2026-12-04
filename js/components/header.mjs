/**
 * RELEAF - Shared Editorial Header
 */

import {
    BRAND_WORDMARK,
    UI_ICONS
} from "../config/navigation.mjs";

import {
    element,
    routeLink,
    createIcon
} from "../utils/dom.mjs";

import { hrefFor } from "../core/router.mjs";
import { createTopNavigation } from "./navigation.mjs";

export function createHeader(mount) {

    const inner = element("div", {
        className: "site-header__inner"
    });

    const brand = routeLink(
        "HomeActivity",
        undefined,
        { className: "site-brand" }
    );

    brand.setAttribute(
        "aria-label",
        "RELEAF Home"
    );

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

    brand.append(wordmark);

    const mainNav = element("nav", {
        className: "top-navigation",
        attrs: {
            "aria-label": "Main navigation"
        }
    });

    const controls = createTopNavigation(mainNav);

    const actions = element("div", {
        className: "site-header__actions"
    });

    const notifications = routeLink(
        "NotificationActivity",
        undefined,
        { className: "icon-button" }
    );

    notifications.setAttribute(
        "aria-label",
        "Notifications"
    );

    notifications.setAttribute(
        "title",
        "Notifications"
    );

    notifications.append(
        createIcon(UI_ICONS.notifications)
    );

    const profileLink = element("a", {
        className: "btn btn-primary btn-small",
        text: "Login",

        attrs: {
            href: "#/profile/setup?mode=login"
        }
    });

    const menuButton = element("button", {

        className: "icon-button site-header__menu",

        attrs: {
            type: "button",
            "aria-label": "Open menu",
            "aria-controls": "menu-drawer",
            "aria-expanded": "false",
            "aria-haspopup": "dialog"
        }
    });

    menuButton.append(
        createIcon(UI_ICONS.menu)
    );

    actions.append(
        notifications,
        profileLink,
        menuButton
    );

    inner.append(
        brand,
        mainNav,
        actions
    );

    mount.replaceChildren(inner);

    function update(result, profile = {}) {

        controls.update(result);

        profileLink.textContent =
            profile.registered
                ? "Profile"
                : "Login";

        profileLink.setAttribute(
            "href",
            profile.registered
                ? hrefFor("ProfileActivity")
                : "#/profile/setup?mode=login"
        );

        if (
            result.route?.activity ===
            "NotificationActivity"
        ) {

            notifications.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            notifications.removeAttribute(
                "aria-current"
            );
        }

        if (
            profile.registered &&
            result.route?.activity === "ProfileActivity"
        ) {

            profileLink.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            profileLink.removeAttribute(
                "aria-current"
            );
        }
    }

    return {
        menuButton,
        update
    };
}
