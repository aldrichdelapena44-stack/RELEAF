import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

import {
    BRAND_MARK,
    BRAND_WORDMARK,
    UI_ICONS,
    PRIMARY_NAVIGATION,
    MENU_LINKS,
    TOP_NAVIGATION,
    QUICK_NAVIGATION,
    REMINDER_LINK,
    FOOTER_LINKS,
    FOOTER_EXPLORE_LINKS,
    activeHeaderGroup,
    navigationCurrentValue
} from "../js/config/navigation.mjs";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";

import {
    scrollProgress
} from "../js/components/floating-actions.mjs";

import {
    FOLIAGE_LAYERS
} from "../js/components/foliage-divider.mjs";

test("Original and editorial navigation destinations are preserved", () => {

    assert.deepEqual(
        PRIMARY_NAVIGATION.map(item => item.activity),
        [
            "HomeActivity",
            "WasteManagementActivity",
            "CameraActivity",
            "PlantationManagementActivity",
            "PestControlActivity"
        ]
    );

    assert.deepEqual(
        MENU_LINKS.map(item => item.activity),
        [
            "ProfileActivity",
            "FAQActivity",
            "AboutActivity",
            "TermsActivity"
        ]
    );

    assert.deepEqual(
        TOP_NAVIGATION.map(group => group.label),
        ["Home", "Plants", "Pests", "Waste & Soil", "Guides & FAQ", "Weather"]
    );

    assert.deepEqual(
        QUICK_NAVIGATION.map(group => group.label),
        ["Popular Plants", "Common Pests"]
    );

    const topShortcutLabels = TOP_NAVIGATION.flatMap(
        group => group.links.map(item => item.label)
    );

    assert.ok(!topShortcutLabels.includes("Plant Care Guide"));
    assert.ok(!topShortcutLabels.includes("Seasonal Guide"));
});

test("Every editorial navigation link resolves", () => {

    const links = [
        ...PRIMARY_NAVIGATION,
        ...MENU_LINKS,
        ...TOP_NAVIGATION.flatMap(group => group.links),
        ...QUICK_NAVIGATION.flatMap(group => group.links),
        ...FOOTER_LINKS,
        ...FOOTER_EXPLORE_LINKS,
        REMINDER_LINK
    ];

    for (const item of links) {

        const result = matchRoute(
            hrefFor(item.activity, item.params ?? {})
        );

        assert.equal(result.kind, "route");
        assert.equal(result.route.activity, item.activity);

        if (item.params) {
            assert.deepEqual(result.params, item.params);
        }
    }

    assert.ok(
        [...FOOTER_LINKS, ...FOOTER_EXPLORE_LINKS]
            .every(item => !/contact/i.test(item.label))
    );
});

test("Editorial navigation identifies active sections", () => {

    const examples = [
        ["#/home", "home"],
        ["#/plantation/plants/eggplant", "plants"],
        ["#/plantation/seasons/dry", "plants"],
        ["#/plantation/soil/loam", "waste-soil"],
        ["#/waste/classification/recyclable", "waste-soil"],
        ["#/pests/details/aphid", "pests"],
        ["#/gallery/videos/sample_id", "guides"],
        ["#/camera", "guides"],
        ["#/faq", "guides"],
        ["#/welcome", null],
        ["#/unknown", null]
    ];

    for (const [hash, expected] of examples) {
        assert.equal(
            activeHeaderGroup(matchRoute(hash)),
            expected
        );
    }

    assert.equal(
        navigationCurrentValue(
            "PlantationManagementActivity",
            matchRoute("#/plantation/plants/eggplant")
        ),
        "location"
    );
});

test("Original branding and navigation assets exist", () => {

    const paths = [
        BRAND_MARK,
        BRAND_WORDMARK,
        ...Object.values(UI_ICONS)
            .map(filename => `img/icons/${filename}`)
    ];

    for (const path of paths) {

        assert.ok(
            existsSync(
                new URL(`../${path}`, import.meta.url)
            ),
            `Missing asset: ${path}`
        );
    }
});

test("Application HTML preserves required shell elements", () => {

    const html = readFileSync(
        new URL("../index.html", import.meta.url),
        "utf8"
    );

    const ids = [
        "app",
        "site-chrome",
        "site-header",
        "site-navigation",
        "main-content",
        "welcome-screen",
        "route-view",
        "site-footer",
        "menu-drawer",
        "floating-actions",
        "skip-to-content"
    ];

    for (const id of ids) {

        const matches = html.match(
            new RegExp(`\\bid="${id}"`, "g")
        ) ?? [];

        assert.equal(matches.length, 1, id);
    }

    const styles = [
        "css/tokens.css",
        "css/style.css",
        "css/layout.css",
        "css/components.css",
        "css/components/foliage.css",
        "css/responsive.css"
    ];

    let previousIndex = -1;

    for (const file of styles) {

        const index = html.indexOf(`href="./${file}"`);

        assert.ok(index > previousIndex, file);

        assert.ok(
            existsSync(
                new URL(`../${file}`, import.meta.url)
            ),
            file
        );

        previousIndex = index;
    }
});

test("Scroll-progress calculation handles boundaries", () => {

    assert.equal(scrollProgress(0, 2000, 1000), 0);
    assert.equal(scrollProgress(500, 2000, 1000), 0.5);
    assert.equal(scrollProgress(1000, 2000, 1000), 1);
    assert.equal(scrollProgress(1500, 2000, 1000), 1);
    assert.equal(scrollProgress(-10, 2000, 1000), 0);
    assert.equal(scrollProgress(0, 1000, 1000), 0);
    assert.equal(scrollProgress(NaN, 2000, 1000), 0);
});

test("Foliage divider preserves three seamless animation layers", () => {

    assert.deepEqual(
        FOLIAGE_LAYERS.map(layer => [
            layer.id,
            layer.duration
        ]),
        [
            ["back", 45],
            ["middle", 32],
            ["front", 22]
        ]
    );

    const css = readFileSync(
        new URL(
            "../css/components/foliage.css",
            import.meta.url
        ),
        "utf8"
    );

    const tokens = readFileSync(
        new URL("../css/tokens.css", import.meta.url),
        "utf8"
    );

    const source = readFileSync(
        new URL(
            "../js/components/foliage-divider.mjs",
            import.meta.url
        ),
        "utf8"
    );

    assert.match(css, /width:\s*200%/);
    assert.match(css, /translateX\(-50%\)/);
    assert.match(css, /animation-iteration-count:\s*infinite/);
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
    assert.match(css, /animation-play-state:\s*paused/);

    assert.match(tokens, /--foliage-speed-back:\s*45s/);
    assert.match(tokens, /--foliage-speed-middle:\s*32s/);
    assert.match(tokens, /--foliage-speed-front:\s*22s/);

    assert.match(source, /tile\.cloneNode\(true\)/);
});


test("Hamburger drawer keeps only FAQ, About RELEAF, Terms and Logout", () => {
    const menu = readFileSync(
        new URL("../js/components/menu.mjs", import.meta.url),
        "utf8"
    );

    const navigation = readFileSync(
        new URL("../js/config/navigation.mjs", import.meta.url),
        "utf8"
    );

    // The component intentionally consumes the shared navigation config.
    // Check the configured destinations in navigation.mjs, not as duplicated
    // activity strings inside menu.mjs.
    assert.match(menu, /MENU_LINKS/);
    assert.match(menu, /item\.activity !== "ProfileActivity"/);
    assert.match(menu, /text:\s*"Logout"/);
    assert.match(menu, /onAccountAction\("signout"\)/);
    assert.match(menu, /dialog\.replaceChildren\(heading,\s*nav,\s*footer\)/);
    assert.match(menu, /closeButton\.addEventListener\("click",\s*close\)/);

    assert.doesNotMatch(menu, /TOP_NAVIGATION|QUICK_NAVIGATION|REMINDER_LINK/);
    assert.doesNotMatch(menu, /My Profile|Care Reminders/);

    const menuConfig = navigation.match(
        /export const MENU_LINKS = Object\.freeze\(\[([\s\S]*?)\]\);/
    );

    assert.ok(menuConfig, "MENU_LINKS configuration must exist");

    const configuredActivities = [
        ...menuConfig[1].matchAll(/entry\("([^"]+)"/g)
    ].map(match => match[1]);

    assert.deepEqual(
        configuredActivities,
        ["ProfileActivity", "FAQActivity", "AboutActivity", "TermsActivity"]
    );

    assert.match(navigation, /entry\("FAQActivity",\s*"FAQ"\)/);
    assert.match(navigation, /entry\("AboutActivity",\s*"About Us"\)/);
    assert.match(navigation, /entry\("TermsActivity",\s*"Terms and Conditions"\)/);

    const styles = readFileSync(
        new URL("../css/components.css", import.meta.url),
        "utf8"
    );

    assert.match(styles, /\.menu-drawer__footer/);
    assert.match(styles, /\.menu-link--logout/);
    assert.match(styles, /#site-chrome:not\(\[hidden\]\)\s*~\s*dialog\.menu-drawer\[open\]/);
    assert.match(styles, /#app:has\(\s*>\s*dialog\.menu-drawer\[open\]\s*\)\s*>\s*#floating-actions/);
});
test("Visible RELEAF navigation and action labels contain no directional arrows", () => {
    const files = [
        "../index.html",
        "../js/components/card.mjs",
        "../js/components/coverflow.mjs",
        "../js/components/floating-actions.mjs",
        "../js/components/harvest-planner.mjs",
        "../js/pages/home/hero-section.mjs",
        "../js/pages/home/explore-section.mjs",
        "../js/pages/home/learning-showcase.mjs",
        "../js/pages/home/media-section.mjs",
        "../js/pages/home/seasonal-section.mjs",
        "../js/pages/home/soil-section.mjs",
        "../js/pages/home/statistics-section.mjs",
        "../js/pages/home/timeline-section.mjs",
        "../js/pages/home/waste-section.mjs",
        "../js/pages/info/info-pages.mjs",
        "../js/pages/media/notifications-page.mjs",
        "../js/pages/pests/pest-pages.mjs",
        "../js/pages/plantation/guide-pages.mjs",
        "../js/pages/plantation/plantation-page.mjs",
        "../js/pages/profile/profile-page.mjs",
        "../js/pages/profile/profile-setup.mjs",
        "../js/pages/waste/waste-pages.mjs"
    ];

    const arrowMarks = /[\u2190-\u21ff\u27f0-\u27ff\u2900-\u297f\u2b00-\u2bff]|&#859[0-9];/;

    for (const file of files) {
        const source = readFileSync(
            new URL(file, import.meta.url),
            "utf8"
        );

        assert.doesNotMatch(
            source,
            arrowMarks,
            `Directional arrow remains in ${file}`
        );
    }
});
test("Quick Help is removed while scroll-to-top remains", () => {
    const html = readFileSync(
        new URL("../index.html", import.meta.url),
        "utf8"
    );

    const shell = readFileSync(
        new URL("../js/components/app-shell.mjs", import.meta.url),
        "utf8"
    );

    const floating = readFileSync(
        new URL("../js/components/floating-actions.mjs", import.meta.url),
        "utf8"
    );

    const navigation = readFileSync(
        new URL("../js/config/navigation.mjs", import.meta.url),
        "utf8"
    );

    assert.doesNotMatch(html, /help-dialog/i);
    assert.doesNotMatch(shell, /help-dialog|closeHelp/i);
    assert.doesNotMatch(floating, /Quick Help|quick-help-button|help-dialog|HELP_LINKS|createLiveSearch/i);
    assert.match(floating, /scroll-top-button/);
    assert.doesNotMatch(navigation, /HELP_LINKS/);

    for (const file of [
        "../css/components.css",
        "../css/components/search.css",
        "../css/components/uat-polish.css",
        "../css/responsive.css"
    ]) {
        const styles = readFileSync(
            new URL(file, import.meta.url),
            "utf8"
        );

        assert.doesNotMatch(
            styles,
            /help-dialog|quick-help-button/i,
            `Quick Help styling remains in ${file}`
        );
    }
});

test("Secondary Popular Plants and Common Pests shortcut row is removed", () => {
    const navigation = readFileSync(
        new URL("../js/components/navigation.mjs", import.meta.url),
        "utf8"
    );

    const header = readFileSync(
        new URL("../js/components/header.mjs", import.meta.url),
        "utf8"
    );

    const config = readFileSync(
        new URL("../js/config/navigation.mjs", import.meta.url),
        "utf8"
    );

    assert.match(header, /createTopNavigation\(mainNav\)/);
    assert.match(navigation, /mount\.hidden = true/);
    assert.match(navigation, /mount\.setAttribute\("aria-hidden",\s*"true"\)/);
    assert.doesNotMatch(navigation, /QUICK_NAVIGATION/);

    // Main navigation remains intact; only the secondary shortcut row is hidden.
    for (const label of ["Home", "Plants", "Pests", "Waste & Soil", "Guides & FAQ"]) {
        assert.ok(config.includes(`"${label}"`), `Main navigation label missing: ${label}`);
    }

    // The route definitions remain available even though the shortcut row is hidden.
    assert.match(config, /group\("popular-plants",\s*"Popular Plants"/);
    assert.match(config, /group\("common-pests",\s*"Common Pests"/);
});
