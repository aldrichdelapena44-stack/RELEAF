/**
 * RELEAF - Accessible Live Search
 */

import {
    element,
    createIcon
} from "../utils/dom.mjs";

import { UI_ICONS } from "../config/navigation.mjs";

let instanceCount = 0;

export function createLiveSearch({
    service,
    label = "Search plants, pests and topics",
    maxResults = 10,
    onSelect = record => {
        window.location.hash = record.route;
    }
}) {

    const id = `releaf-search-${++instanceCount}`;

    const root = element("div", {
        className: "live-search"
    });

    const labelNode = element("label", {
        className: "live-search__label",
        text: label,
        attrs: { for: `${id}-input` }
    });

    const form = element("form", {
        className: "live-search__form",
        attrs: {
            role: "search",
            "aria-label": label
        }
    });

    const input = element("input", {
        className: "live-search__input",

        attrs: {
            id: `${id}-input`,
            type: "search",
            placeholder: "Try eggplant, pests or recycling",
            autocomplete: "off",
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-controls": `${id}-results`,
            "aria-expanded": "false"
        }
    });

    const submit = element("button", {
        className: "live-search__submit",
        text: "Search",
        attrs: { type: "submit" }
    });

    const status = element("p", {
        className: "live-search__status",
        text: `Explore ${service.count} learning topics.`,
        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const results = element("ul", {
        className: "live-search__results",

        attrs: {
            id: `${id}-results`,
            role: "listbox",
            "aria-label": "Search results"
        }
    });

    results.hidden = true;

    form.append(
        createIcon(UI_ICONS.search),
        input,
        submit
    );

    root.append(
        labelNode,
        form,
        status,
        results
    );

    let hits = [];
    let activeIndex = -1;

    function close() {

        results.hidden = true;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");

        activeIndex = -1;
    }

    function setActive(index) {

        if (!hits.length) return;

        activeIndex = Math.max(
            0,
            Math.min(index, hits.length - 1)
        );

        [...results.children].forEach((node, position) => {

            node.setAttribute(
                "aria-selected",
                String(position === activeIndex)
            );
        });

        const active = results.children[activeIndex];

        input.setAttribute(
            "aria-activedescendant",
            active.id
        );

        active.scrollIntoView({
            block: "nearest",
            behavior: "instant"
        });
    }

    function select(index) {

        const record = hits[index];

        if (!record) return;

        close();

        onSelect(record);
    }

    function render() {

        const query = input.value.trim();

        results.replaceChildren();
        activeIndex = -1;
        input.removeAttribute("aria-activedescendant");

        if (!query) {

            hits = [];
            close();

            status.textContent =
                `Explore ${service.count} learning topics.`;

            return;
        }

        const matches = service.search(query);

        hits = matches.slice(0, maxResults);

        if (!hits.length) {

            close();

            status.textContent =
                "No results found. Try another keyword.";

            return;
        }

        status.textContent =
            matches.length > hits.length
                ? `${matches.length} results. Showing the first ${hits.length}.`
                : `${matches.length} result${matches.length === 1 ? "" : "s"} found.`;

        hits.forEach((record, index) => {

            const option = element("li", {

                className: "live-search__result",

                attrs: {
                    id: `${id}-option-${index}`,
                    role: "option",
                    "aria-selected": "false",
                    "data-result-index": index
                }
            });

            option.append(

                element("span", {
                    className: "live-search__result-title",
                    text: record.title
                }),

                element("span", {
                    className: "live-search__result-category",
                    text: record.category
                })

            );

            results.append(option);
        });

        results.hidden = false;

        input.setAttribute(
            "aria-expanded",
            "true"
        );
    }

    input.addEventListener("input", render);

    input.addEventListener("focus", () => {
        if (input.value.trim()) render();
    });

    input.addEventListener("keydown", event => {

        if (
            event.key === "ArrowDown" ||
            event.key === "ArrowUp"
        ) {

            event.preventDefault();

            if (results.hidden) render();
            if (!hits.length) return;

            if (event.key === "ArrowDown") {
                setActive(activeIndex + 1);

            } else {

                setActive(
                    activeIndex === -1
                        ? hits.length - 1
                        : activeIndex - 1
                );
            }
        }

        if (event.key === "Escape" && !results.hidden) {

            event.preventDefault();
            event.stopPropagation();

            close();
        }
    });

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (results.hidden) render();

        if (hits.length) {

            select(
                activeIndex >= 0
                    ? activeIndex
                    : 0
            );

        } else {

            input.focus();
        }
    });

    results.addEventListener("pointerdown", event => {
        event.preventDefault();
    });

    results.addEventListener("click", event => {

        if (!(event.target instanceof Element)) return;

        const option = event.target.closest(
            "[data-result-index]"
        );

        if (option) {
            select(Number(option.dataset.resultIndex));
        }
    });

    root.addEventListener("focusout", event => {

        if (
            event.relatedTarget &&
            !root.contains(event.relatedTarget)
        ) {
            close();
        }
    });

    function reset() {

        input.value = "";
        hits = [];

        results.replaceChildren();

        status.textContent =
            `Explore ${service.count} learning topics.`;

        close();
    }

    return Object.freeze({
        element: root,
        input,
        close,
        reset
    });
}
