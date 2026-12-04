/**
 * RELEAF - UAT Presentation Refinement
 *
 * Adds presentation hooks to the existing rendered interface.
 * Does not modify datasets, route definitions or local services.
 */

const normalize = value =>
    String(value ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();

function mark(node, className) {
    if (
        node &&
        !node.classList.contains(className)
    ) {
        node.classList.add(className);
    }

    return node;
}

function commonAncestor(nodes) {
    const items = nodes.filter(Boolean);

    if (!items.length) return null;

    let parent = items[0];

    while (parent) {
        if (items.every(node => parent.contains(node))) {
            return parent;
        }

        parent = parent.parentElement;
    }

    return null;
}

function directBranch(parent, node) {
    if (!parent || !node || parent === node) {
        return null;
    }

    let branch = node;

    while (
        branch &&
        branch.parentElement !== parent
    ) {
        branch = branch.parentElement;
    }

    return branch;
}

function routeOf(link) {
    if (!link) return "";

    try {
        return new URL(
            link.href,
            document.baseURI
        ).hash.split("?")[0];
    } catch {
        return "";
    }
}

function findLink(root, route) {
    return [...root.querySelectorAll("a[href]")]
        .find(link => routeOf(link) === route);
}

function findHeading(root, fragment) {
    const target = normalize(fragment);

    return [...root.querySelectorAll("h1, h2, h3")]
        .find(node =>
            normalize(node.textContent).includes(target)
        );
}

function findSection(root, headingText) {
    const heading = findHeading(
        root,
        headingText
    );

    if (!heading) return null;

    const section =
        heading.closest("section") ??
        heading.closest("article");

    if (!section || !root.contains(section)) {
        return null;
    }

    mark(heading, "uat-section-title");
    mark(section, "uat-home-section");

    return section;
}

function findExactText(root, text) {
    const target = normalize(text);

    return [...root.querySelectorAll(
        "span, p, small, strong, div, h3"
    )].find(node =>
        node.children.length === 0 &&
        normalize(node.textContent) === target
    );
}

/* ==========================================================
   1. SHARED WIDTH AND FOOTER
   ========================================================== */

function markConstrainedContainers(root) {
    if (!root) return;

    const candidates = root.querySelectorAll(
        [
            ".container",
            ".header-inner",
            ".header-primary__inner",
            ".header-secondary__inner",
            ".footer-inner",
            "[class*='header'][class$='__inner']",
            "[class*='footer'][class$='__inner']"
        ].join(",")
    );

    for (const node of candidates) {
        mark(node, "uat-wide-container");
    }
}

function polishFooter() {
    const footer = document.querySelector(
        "#site-footer"
    );

    if (!footer) return;

    markConstrainedContainers(footer);

    const logo = footer.querySelector(
        [
            "img.uat-footer-logo",
            'img[src*="releaf_logo_wordmark"]',
            'img[src*="releaf-footer-wordmark"]',
            'img[alt*="RELEAF" i]'
        ].join(",")
    );

    if (!logo) {
        return;
    }

    mark(logo, "uat-footer-logo");

    const derived =
        "./css/components/releaf-footer-wordmark.png";

    if (logo.getAttribute("src") !== derived) {
        logo.removeAttribute("srcset");
        logo.src = derived;
    }

    /*
     * Clear the original presentation background.
     * Only the logo and its dedicated wrappers are
     * modified; the footer columns and foliage are
     * deliberately left untouched.
     */

    function setImportant(node, name, value) {
        if (
            node.style.getPropertyValue(name) !== value ||
            node.style.getPropertyPriority(name) !== "important"
        ) {
            node.style.setProperty(
                name,
                value,
                "important"
            );
        }
    }

    function clearLogoBackground(node) {
        setImportant(node, "background", "transparent");
        setImportant(node, "background-image", "none");
        setImportant(node, "border", "0");
        setImportant(node, "border-radius", "0");
        setImportant(node, "box-shadow", "none");
        setImportant(node, "padding", "0");
    }

    clearLogoBackground(logo);

    setImportant(logo, "filter", "none");
    setImportant(logo, "opacity", "1");
    setImportant(logo, "visibility", "visible");
    setImportant(logo, "width", "min(100%, 240px)");
    setImportant(logo, "max-width", "240px");
    setImportant(logo, "height", "auto");
    setImportant(logo, "object-fit", "contain");

    let wrapper = logo.parentElement;

    while (
        wrapper &&
        wrapper !== footer &&
        !wrapper.textContent.trim() &&
        wrapper.querySelectorAll("img").length === 1 &&
        !wrapper.querySelector("button, input, select, textarea")
    ) {
        mark(wrapper, "uat-footer-logo-wrap");

        clearLogoBackground(wrapper);

        wrapper = wrapper.parentElement;
    }
}

/* ==========================================================
   2. WELCOME AND ACCOUNT PRESENTATION
   ========================================================== */

function polishWelcome() {
    const welcome = document.querySelector(
        "#welcome-screen"
    );

    if (!welcome) return;

    const heading = welcome.querySelector("h1");

    const aviary = welcome.querySelector(
        "#welcome-aviary"
    );

    if (!heading || !aviary) return;

    const layout = commonAncestor([
        heading,
        aviary
    ]);

    if (layout && layout !== welcome) {
        mark(
            layout,
            "uat-welcome-layout"
        );
    }
}

function polishAccount(root) {
    const form = root.querySelector("form");

    const mascot = root.querySelector(
        'img[src*="ic_greeting_bird"]'
    );

    if (!form || !mascot) return;

    const layout = commonAncestor([
        form,
        mascot
    ]);

    if (layout && layout !== root) {
        mark(
            layout,
            "uat-account-layout"
        );
    }
}

/* ==========================================================
   3. HERO SPOTLIGHT
   ========================================================== */

function polishHero(root) {
    const heading = root.querySelector("h1");

    if (!heading) return;

    const hero =
        heading.closest("section") ??
        heading.closest(".home-hero");

    if (!hero || !root.contains(hero)) {
        return;
    }

    mark(hero, "uat-section-hero");

    const badge = findExactText(
        hero,
        "Featured Learning"
    );

    if (!badge) return;

    mark(
        badge,
        "uat-spotlight-badge"
    );

    const action = [...hero.querySelectorAll("a")]
        .find(link =>
            normalize(link.textContent)
                .includes("view details")
        );

    if (!action) return;

    const card = commonAncestor([
        badge,
        action
    ]);

    if (!card || card === hero) {
        return;
    }

    mark(card, "uat-spotlight-card");

    const layout = commonAncestor([
        heading,
        card
    ]);

    if (layout && layout !== hero) {
        mark(layout, "uat-hero-layout");
    }

    const images = [...card.querySelectorAll("img")];

    const mainImage = images
        .map(image => ({
            image,
            area:
                image.getBoundingClientRect().width *
                image.getBoundingClientRect().height
        }))
        .sort((a, b) => b.area - a.area)[0]
        ?.image;

    if (mainImage?.parentElement) {
        mark(
            mainImage.parentElement,
            "uat-spotlight-media"
        );
    }
}

/* ==========================================================
   4. EXACT BENTO BUTTON ALIGNMENT
   ========================================================== */

function polishBento(section) {
    if (!section) return;

    const routes = [
        "#/plantation",
        "#/pests",
        "#/waste",
        "#/plantation/soil"
    ];

    const primaryLinks = routes.map(
        route => findLink(section, route)
    );

    if (primaryLinks.some(link => !link)) {
        return;
    }

    const grid = commonAncestor(
        primaryLinks
    );

    if (!grid || grid === section) return;

    const cards = primaryLinks.map(
        link => directBranch(grid, link)
    );

    if (
        cards.some(card => !card) ||
        new Set(cards).size !== 4
    ) {
        return;
    }

    /*
     * Do not restructure an entire-card anchor.
     * Only reposition the existing separate CTA elements.
     */

    if (
        primaryLinks.some((link, index) =>
            link === cards[index] ||
            link.querySelector("h2, h3, img")
        )
    ) {
        return;
    }

    mark(grid, "uat-bento-grid");

    cards.forEach((card, index) => {
        mark(card, "uat-bento-card");

        if (card.querySelector(".uat-bento-actions")) {
            return;
        }

        const primary = primaryLinks[index];

        const secondary = index === 3
            ? findLink(
                card,
                "#/plantation/seasons"
            )
            : null;

        const body =
            primary.closest(".learning-card__body") ??
            card;

        if (body !== card) {
            mark(body, "uat-bento-body");
        }

        const previousParents = new Set([
            primary.parentElement,
            secondary?.parentElement
        ]);

        const actions = document.createElement("div");

        actions.className = "uat-bento-actions";

        mark(
            primary,
            "uat-bento-primary"
        );

        actions.append(primary);

        if (secondary) {
            mark(
                secondary,
                "uat-bento-secondary"
            );

            actions.append(secondary);
        }

        body.append(actions);

        for (const parent of previousParents) {
            if (
                parent &&
                parent !== body &&
                parent !== card &&
                !parent.children.length &&
                !parent.textContent.trim()
            ) {
                mark(
                    parent,
                    "uat-bento-old-actions"
                );
            }
        }
    });
}

/* ==========================================================
   5. PLANT AND PEST CAROUSELS
   ========================================================== */

function polishCarousel(section) {
    if (!section) return;

    const cards = [
        ...section.querySelectorAll(".learning-card")
    ];

    if (cards.length < 4) return;

    const parent = commonAncestor(cards);

    if (!parent || parent === section) return;

    const branches = cards.map(
        card => directBranch(parent, card)
    );

    if (
        branches.some(branch => !branch) ||
        new Set(branches).size !== cards.length
    ) {
        return;
    }

    mark(
        parent,
        "uat-carousel-track"
    );

    for (const branch of branches) {
        mark(
            branch,
            "uat-carousel-item"
        );
    }
}

/* ==========================================================
   6. HOMEPAGE STATISTICS AND MEDIA
   ========================================================== */

function polishStatistics(section) {
    if (!section) return;

    const labels = [
        "Plant Profiles",
        "Common Pests",
        "Planting Seasons",
        "Answered FAQs"
    ];

    const headings = labels.map(label =>
        [...section.querySelectorAll("h3, h4")]
            .find(node =>
                normalize(node.textContent) ===
                normalize(label)
            )
    );

    if (headings.some(node => !node)) {
        return;
    }

    const grid = commonAncestor(
        headings
    );

    if (!grid || grid === section) return;

    for (const heading of headings) {
        mark(
            directBranch(grid, heading),
            "uat-stat-card"
        );
    }
}

function polishMediaEmpty(root) {
    const panel = root.querySelector(
        ".video-spotlight--dynamic"
    );

    if (!panel) return;

    const heading = panel.querySelector("h3");

    if (
        heading &&
        normalize(heading.textContent) ===
            "no video available yet"
    ) {
        heading.textContent =
            "No saved media yet";
    }
}

/* ==========================================================
   7. EDUCATIONAL COVERFLOW
   ========================================================== */

function hasActiveState(node) {
    if (!node) return false;

    const candidates = [
        node,

        ...node.querySelectorAll(
            "[aria-current], [aria-pressed], " +
            "[aria-selected], [data-position], " +
            "[data-active], [data-state], [data-slot]"
        )
    ];

    return candidates.some(item => {
        const aria = [
            item.getAttribute("aria-current"),
            item.getAttribute("aria-pressed"),
            item.getAttribute("aria-selected")
        ];

        if (
            aria.includes("true") ||
            aria.includes("page")
        ) {
            return true;
        }

        const states = [
            item.dataset.position,
            item.dataset.state,
            item.dataset.slot
        ];

        if (
            states.some(value =>
                ["active", "center", "current", "selected"]
                    .includes(value)
            )
        ) {
            return true;
        }

        if (item.dataset.active === "true") {
            return true;
        }

        return [...item.classList].some(className =>
            /(?:^|[-_])(?:active|center|current|selected)$/
                .test(className)
        );
    });
}

function polishCoverflow(section) {
    if (!section) return;

    /*
     * Personal media Blob previews are intentionally excluded.
     */

    const images = [
        ...section.querySelectorAll("img[src]")
    ].filter(image => {
        const source =
            image.getAttribute("src") ?? "";

        return (
            !source.startsWith("blob:") &&
            /(?:^|\/)img\/(?:plants|pests|soil)\//i
                .test(source)
        );
    });

    if (images.length !== 3) return;

    const stage = commonAncestor(images);

    if (!stage || stage === section) return;

    const cards = images.map(
        image => directBranch(stage, image)
    );

    if (
        cards.some(card => !card) ||
        new Set(cards).size !== 3
    ) {
        return;
    }

    /*
     * Preserve existing controls and card event handlers.
     * The new geometry is applied only when an active
     * educational card can be identified reliably.
     */

    let active = cards.findIndex(
        hasActiveState
    );

    if (active < 0) {
        const captions = [
            ...section.querySelectorAll("h3, h4")
        ].filter(node => !stage.contains(node));

        active = images.findIndex(
            image => captions.some(
                caption =>
                    normalize(image.alt) ===
                    normalize(caption.textContent)
            )
        );
    }

    if (active < 0) return;

    mark(
        stage,
        "uat-coverflow-stage"
    );

    const positions = [
        "previous",
        "active",
        "next"
    ];

    const ordered = [
        cards[(active + 2) % 3],
        cards[active],
        cards[(active + 1) % 3]
    ];

    ordered.forEach((card, index) => {
        mark(
            card,
            "uat-coverflow-card"
        );

        if (
            card.dataset.uatPosition !==
            positions[index]
        ) {
            card.dataset.uatPosition =
                positions[index];
        }

        for (const label of card.querySelectorAll(
            [
                "figcaption",
                "[class*='coverflow'][class*='caption']",
                "[class*='coverflow'][class*='title']",
                "[class*='coverflow'][class*='label']"
            ].join(",")
        )) {
            if (
                label.textContent.trim() &&
                !/^\d+$/.test(label.textContent.trim())
            ) {
                mark(
                    label,
                    "uat-coverflow-label"
                );
            }
        }
    });
}

/* ==========================================================
   8. HOMEPAGE SECTION HOOKS
   ========================================================== */

function polishHome(root) {
    polishHero(root);

    const definitions = [
        ["everything you need to live sustainably", "explore"],
        ["small choices. meaningful change", "banners"],
        ["recommended plants", "recommended"],
        ["common plant pests", "pests"],
        ["waste management made practical", "waste"],
        ["the right crop for the right season", "seasonal"],
        ["one platform. more ways to grow", "statistics"],
        ["see nature from a different perspective", "media"],
        ["explore releaf in pictures", "coverflow"],
        ["make recycling easier in 4 steps", "timeline"],
        ["healthy plants begin with healthy soil", "soil"]
    ];

    const sections = new Map();

    for (const [heading, key] of definitions) {
        const section = findSection(
            root,
            heading
        );

        if (section) {
            mark(
                section,
                `uat-section-${key}`
            );

            sections.set(key, section);
        }
    }

    polishBento(
        sections.get("explore")
    );

    polishCarousel(
        sections.get("recommended")
    );

    polishCarousel(
        sections.get("pests")
    );

    polishStatistics(
        sections.get("statistics")
    );

    polishMediaEmpty(root);

    polishCoverflow(
        sections.get("coverflow")
    );

    const banners = sections.get("banners");

    if (banners) {
        const image = banners.querySelector(
            'img[src*="quote_"]'
        );

        if (image?.parentElement) {
            mark(
                image.parentElement,
                "uat-banner-visual"
            );
        }
    }
}

/* ==========================================================
   9. STICKY PLANT AND PEST DETAILS
   ========================================================== */

function polishDetail(root) {
    const body = root.querySelector(
        ".education-body"
    );

    if (!body) return;

    const figure = body.querySelector("figure");

    const specifications =
        body.querySelector(".spec-grid") ??
        findHeading(body, "Growing requirements") ??
        findHeading(body, "Pest specifications");

    if (!figure || !specifications) return;

    const layout = commonAncestor([
        figure,
        specifications
    ]);

    if (
        !layout ||
        layout === body ||
        layout === root
    ) {
        return;
    }

    const left = directBranch(
        layout,
        figure
    );

    const right = directBranch(
        layout,
        specifications
    );

    if (!left || !right || left === right) {
        return;
    }

    mark(
        layout,
        "uat-detail-grid"
    );

    mark(
        left,
        "uat-detail-image-column"
    );

    mark(
        right,
        "uat-detail-text-column"
    );

    mark(
        body.closest(".education-page"),
        "uat-sticky-page"
    );
}

/* ==========================================================
   10. HARVEST DATE VISUAL HIERARCHY
   ========================================================== */

function polishHarvest(root) {
    const result = root.querySelector(
        ".harvest-planner__result"
    );

    if (!result) return;

    const previous = result.querySelectorAll(
        ".uat-harvest-date"
    );

    for (const node of previous) {
        if (
            !/^[A-Za-z]+\s+\d{1,2},\s+\d{4}$/
                .test(node.textContent.trim())
        ) {
            node.classList.remove(
                "uat-harvest-date"
            );
        }
    }

    const date = [
        ...result.querySelectorAll(
            "strong, p, span, time"
        )
    ].find(node =>
        node.children.length === 0 &&
        /^[A-Za-z]+\s+\d{1,2},\s+\d{4}$/
            .test(node.textContent.trim())
    );

    mark(
        date,
        "uat-harvest-date"
    );
}

/* ==========================================================
   11. APPLICATION LIFECYCLE
   ========================================================== */

function initialize() {
    const root = document.querySelector(
        "#route-view"
    );

    if (!root) {
        console.warn(
            "RELEAF UAT polish: route view was not found."
        );

        return;
    }

    document.documentElement.classList.add(
        "releaf-polish"
    );

    let frame = null;

    function apply() {
        frame = null;

        const route = window.location.hash
            .split("?")[0];

        markConstrainedContainers(root);

        markConstrainedContainers(
            document.querySelector("#site-header")
        );

        polishWelcome();
        polishFooter();

        if (route === "#/home") {
            polishHome(root);
        }

        if (route === "#/profile/setup") {
            polishAccount(root);
        }

        if (
            /^#\/plantation\/plants\/[^/]+$/.test(route) ||
            /^#\/pests\/details\/[^/]+$/.test(route)
        ) {
            polishDetail(root);
        }

        polishHarvest(root);
    }

    function schedule() {
        if (frame !== null) return;

        frame = window.requestAnimationFrame(
            apply
        );
    }

    /*
     * Observe route rendering and interactive component states.
     * Inline style animation changes are not observed.
     */

    const observer = new MutationObserver(
        schedule
    );

    observer.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,

        attributeFilter: [
            "class",
            "aria-current",
            "aria-pressed",
            "aria-selected",
            "data-position",
            "data-active",
            "data-state",
            "data-slot"
        ]
    });

    window.addEventListener(
        "hashchange",
        schedule
    );

    window.addEventListener(
        "resize",
        schedule,
        { passive: true }
    );

    schedule();
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initialize,
        { once: true }
    );
} else {
    initialize();
}
