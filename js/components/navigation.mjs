/**
 * RELEAF - Editorial Navigation
 */

import {
    TOP_NAVIGATION,
    activeHeaderGroup
} from "../config/navigation.mjs";

import { element, routeLink } from "../utils/dom.mjs";

function buildNavigation(mount, groups, { top = false } = {}) {

    const links = [];
    const dropdowns = [];
    const summaries = new Map();

    function addLink(parent, item, className = "") {
        const link = routeLink(item.activity, item.label, {
            className,
            params: item.params ?? {}
        });

        links.push(link);
        parent.append(link);
        return link;
    }

    function closeAll() {
        for (const dropdown of dropdowns) {
            dropdown.open = false;
        }
    }

    for (const group of groups) {

        if (top && ["home", "weather"].includes(group.id) && group.links.length === 1) {
            addLink(mount, group.links[0], "nav-link");
            continue;
        }

        const details = element("details", {
            className: "nav-dropdown"
        });

        const summary = element("summary", {
            text: group.label
        });

        const panel = element("div", {
            className: "dropdown-panel"
        });

        for (const item of group.links) {
            addLink(panel, item);
        }

        details.append(summary, panel);
        mount.append(details);

        dropdowns.push(details);
        summaries.set(group.id, summary);

        details.addEventListener("toggle", () => {
            if (!details.open) return;

            for (const other of dropdowns) {
                if (other !== details) other.open = false;
            }
        });
    }

    mount.addEventListener("click", event => {
        if (event.target instanceof Element &&
            event.target.closest("a[href]")) {
            closeAll();
        }
    });

    mount.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;

        const open = dropdowns.find(item => item.open);

        if (open) {
            open.open = false;
            open.querySelector("summary")?.focus();
            event.preventDefault();
            event.stopPropagation();
        }
    });

    document.addEventListener("pointerdown", event => {
        if (!mount.contains(event.target)) closeAll();
    });

    document.addEventListener("focusin", event => {
        if (!mount.contains(event.target)) closeAll();
    });

    function update(result) {

        closeAll();

        const path = result.kind === "route"
            ? result.hash.split("?")[0]
            : "";

        for (const link of links) {
            if (link.getAttribute("href") === path) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        }

        if (top) {
            const active = activeHeaderGroup(result);

            for (const [id, summary] of summaries) {
                if (id === active) {
                    summary.dataset.current = "true";
                } else {
                    delete summary.dataset.current;
                }
            }
        }
    }

    return { update, closeAll };
}

export function createTopNavigation(mount) {
    mount.replaceChildren();

    return buildNavigation(
        mount,
        TOP_NAVIGATION,
        { top: true }
    );
}

export function createNavigation(mount) {

    /*
     * The secondary Popular Plants / Common Pests shortcut row is
     * intentionally removed from the visible header. Its destinations
     * remain available through the main navigation and existing routes.
     */
    mount.replaceChildren();
    mount.hidden = true;
    mount.setAttribute("aria-hidden", "true");

    return {
        closeAll() {},

        update() {}
    };
}