/**
 * RELEAF - Shared Educational Layout Components
 */

import {
    element,
    routeLink,
    createIcon
} from "../utils/dom.mjs";

import {
    normalizeSearch
} from "../services/search-service.mjs";

export function createBreadcrumbs(items) {

    const nav = element("nav", {
        className: "education-breadcrumbs",
        attrs: {
            "aria-label": "Breadcrumb"
        }
    });

    const list = element("ol");

    items.forEach((item, index) => {

        const li = element("li");

        if (index === items.length - 1) {

            li.append(
                element("span", {
                    text: item.label,
                    attrs: {
                        "aria-current": "page"
                    }
                })
            );

        } else {

            li.append(
                routeLink(
                    item.activity,
                    item.label,
                    {
                        params: item.params ?? {}
                    }
                )
            );
        }

        list.append(li);
    });

    nav.append(list);

    return nav;
}

export function createEducationalLayout({
    eyebrow,
    title,
    description,
    breadcrumbs,
    meta = []
}) {

    const page = element("article", {
        className: "education-page"
    });

    const hero = element("section", {
        className: "education-hero section--dark",
        attrs: {
            "aria-labelledby": "education-page-title"
        }
    });

    const inner = element("div", {
        className: "container education-hero__inner"
    });

    inner.append(
        createBreadcrumbs(breadcrumbs),

        element("span", {
            className: "eyebrow",
            text: eyebrow
        }),

        element("h1", {
            text: title,
            attrs: {
                id: "education-page-title",
                tabindex: "-1"
            }
        })
    );

    if (description) {

        inner.append(
            element("p", {
                className: "education-hero__description",
                text: description
            })
        );
    }

    if (meta.length) {

        const badges = element("div", {
            className: "education-hero__meta"
        });

        for (const text of meta) {

            badges.append(
                element("span", {
                    className: "education-pill",
                    text
                })
            );
        }

        inner.append(badges);
    }

    hero.append(inner);

    const body = element("div", {
        className: "container education-body"
    });

    page.append(hero, body);

    return { element: page, body };
}

export function createEducationHeading(title, description = "") {

    const heading = element("div", {
        className: "education-heading"
    });

    heading.append(
        element("h2", {
            text: title
        })
    );

    if (description) {

        heading.append(
            element("p", {
                text: description
            })
        );
    }

    return heading;
}

export function createEmptyState({
    title,
    description,
    activity,
    actionLabel
}) {

    const panel = element("div", {
        className: "education-empty"
    });

    panel.append(
        element("h2", { text: title }),
        element("p", { text: description })
    );

    if (activity) {

        panel.append(
            routeLink(
                activity,
                actionLabel ?? "Go back",
                {
                    className: "btn btn-primary"
                }
            )
        );
    }

    return panel;
}

export function createEducationImage({
    image,
    name,
    caption = name
}) {

    const figure = element("figure", {
        className: "education-image-panel"
    });

    figure.append(
        element("img", {
            attrs: {
                src: `./${image}`,
                alt: name,
                decoding: "async"
            }
        }),

        element("figcaption", {
            text: caption
        })
    );

    return figure;
}

/* Generic filtering for plant and future pest catalogs. */

export function filterCatalogEntries(
    entries,
    query = "",
    category = ""
) {

    const normalized = normalizeSearch(query);

    const tokens = normalized
        ? normalized.split(" ")
        : [];

    return entries.filter(entry => {

        const matchesCategory =
            !category || entry.category === category;

        const matchesSearch = tokens.every(
            token => entry.searchableText.includes(token)
        );

        return matchesCategory && matchesSearch;
    });
}

export function createRecordCatalog({
    entries,
    renderCard,
    filterLabel = "Filter by category",
    searchLabel = "Search records",
    searchHint = "Enter a keyword",
    itemLabel = "records"
}) {

    const root = element("section", {
        className: "education-catalog"
    });

    const toolbar = element("div", {
        className: "catalog-toolbar"
    });

    const search = element("form", {
        className: "catalog-search",
        attrs: {
            role: "search"
        }
    });

    const field = element("div", {
        className: "catalog-search__field"
    });

    const input = element("input", {
        attrs: {
            id: "education-catalog-search",
            type: "search",
            placeholder: searchHint,
            autocomplete: "off"
        }
    });

    const clear = element("button", {
        className: "btn btn-secondary btn-small",
        text: "Clear",
        attrs: {
            type: "button"
        }
    });

    field.append(
        createIcon("ic_search_18.svg"),
        input,
        clear
    );

    search.append(
        element("label", {
            text: searchLabel,
            attrs: {
                for: "education-catalog-search"
            }
        }),
        field
    );

    search.addEventListener("submit", event => {
        event.preventDefault();
        render();
    });

    const filters = element("div", {
        className: "catalog-filters",
        attrs: {
            role: "group",
            "aria-label": filterLabel
        }
    });

    const categories = [
        ...new Set(
            entries
                .map(entry => entry.category)
                .filter(Boolean)
        )
    ];

    const buttons = [];

    let selectedCategory = "";

    for (const category of ["", ...categories]) {

        const button = element("button", {
            className: "catalog-filter",
            text: category || "All",
            attrs: {
                type: "button",
                "aria-pressed": String(!category)
            }
        });

        button.addEventListener("click", () => {

            selectedCategory = category;

            updateButtons();

            render();
        });

        buttons.push({
            category,
            button
        });

        filters.append(button);
    }

    const status = element("p", {
        className: "catalog-result-count",
        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const grid = element("div", {
        className: "catalog-grid"
    });

    const empty = createEmptyState({
        title: "No matching records",
        description:
            "Try a different keyword or select another category."
    });

    function updateButtons() {

        for (const item of buttons) {

            item.button.setAttribute(
                "aria-pressed",
                String(item.category === selectedCategory)
            );
        }
    }

    function render() {

        const matches = filterCatalogEntries(
            entries,
            input.value,
            selectedCategory
        );

        grid.replaceChildren(
            ...matches.map(renderCard)
        );

        grid.hidden = matches.length === 0;
        empty.hidden = matches.length > 0;

        status.textContent =
            `Showing ${matches.length} of ${entries.length} ${itemLabel}.`;
    }

    input.addEventListener("input", render);

    clear.addEventListener("click", () => {

        input.value = "";
        selectedCategory = "";

        updateButtons();
        render();

        input.focus();
    });

    toolbar.append(
        search,

        element("p", {
            className: "catalog-filter-label",
            text: filterLabel
        }),

        filters,
        status
    );

    root.append(
        toolbar,
        grid,
        empty
    );

    render();

    return root;
}
