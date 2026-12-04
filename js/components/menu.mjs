/**
 * RELEAF - Minimal Information and Account Navigation Drawer
 *
 * The drawer intentionally exposes only FAQ, About RELEAF,
 * Terms and Conditions, and the existing local sign-out action.
 */

import {
    MENU_LINKS,
    UI_ICONS
} from "../config/navigation.mjs";

import {
    element,
    routeLink,
    createIcon
} from "../utils/dom.mjs";

export function createMenu(dialog, trigger, onAccountAction) {

    const heading = element("div", {
        className: "dialog-heading"
    });

    const closeButton = element("button", {
        className: "icon-button",
        attrs: {
            type: "button",
            autofocus: "",
            "aria-label": "Close menu"
        }
    });

    closeButton.append(createIcon(UI_ICONS.close));

    heading.append(
        element("h2", {
            text: "Explore RELEAF",
            attrs: { id: "menu-title" }
        }),
        closeButton
    );

    const nav = element("nav", {
        className: "menu-drawer__links",
        attrs: { "aria-label": "Information links" }
    });

    const links = [];

    const drawerLinks = MENU_LINKS
        .filter(item => item.activity !== "ProfileActivity")
        .map(item => ({
            ...item,
            label: item.activity === "AboutActivity"
                ? "About RELEAF"
                : item.label
        }));

    for (const item of drawerLinks) {
        const link = routeLink(item.activity, item.label, {
            className: "menu-link",
            params: item.params ?? {}
        });

        links.push(link);
        nav.append(link);
    }

    const footer = element("div", {
        className: "menu-drawer__footer"
    });

    const feedback = element("p", {
        className: "menu-drawer__feedback",
        attrs: {
            role: "alert",
            "aria-live": "polite"
        }
    });

    const logoutButton = element("button", {
        className: "menu-link menu-link--logout",
        text: "Logout",
        attrs: {
            type: "button"
        }
    });

    footer.append(feedback, logoutButton);

    dialog.replaceChildren(heading, nav, footer);

    function open() {
        if (dialog.open) return;

        dialog.showModal();
        trigger.setAttribute("aria-expanded", "true");
        closeButton.focus();
    }

    function close() {
        if (dialog.open) dialog.close();
        trigger.setAttribute("aria-expanded", "false");
    }

    function update(result) {
        const path = result?.kind === "route"
            ? result.hash.split("?")[0]
            : "";

        for (const link of links) {
            if (link.getAttribute("href") === path) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        }
    }

    trigger.addEventListener("click", open);
    closeButton.addEventListener("click", close);

    logoutButton.addEventListener("click", () => {
        feedback.textContent = "";

        try {
            if (typeof onAccountAction !== "function") {
                throw new Error("Logout is unavailable.");
            }

            onAccountAction("signout");
            close();
        } catch (cause) {
            feedback.textContent = cause instanceof Error
                ? cause.message
                : "Unable to log out.";
        }
    });

    dialog.addEventListener("close", () => {
        trigger.setAttribute("aria-expanded", "false");
    });

    nav.addEventListener("click", event => {
        if (
            event.target instanceof Element &&
            event.target.closest("a[href]")
        ) {
            close();
        }
    });

    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;

        const bounds = dialog.getBoundingClientRect();

        if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
        ) {
            close();
        }
    });

    return { open, close, update };
}
