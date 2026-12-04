import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");

test("Skip navigation is a semantic link to the main landmark", () => {
    const html = read("../index.html");

    assert.match(
        html,
        /<a\b(?=[^>]*class="skip-link")(?=[^>]*id="skip-to-content")(?=[^>]*href="#main-content")[^>]*>\s*Skip to main content\s*<\/a>/s
    );
    assert.match(html, /<main\b(?=[^>]*id="main-content")(?=[^>]*tabindex="-1")/s);
    assert.doesNotMatch(html, /<button\b[^>]*id="skip-to-content"/);
});

test("SPA route changes move focus to a programmatically focusable page heading", () => {
    const shell = read("../js/components/app-shell.mjs");

    assert.match(shell, /const heading = page\.querySelector\("h1"\)/);
    assert.match(shell, /const focusTarget = heading \?\? main/);
    assert.match(shell, /heading\.setAttribute\("tabindex", "-1"\)/);
    assert.match(shell, /focusTarget\.focus\(\{\s*preventScroll:\s*true\s*\}\)/);
});

test("Global keyboard focus remains visible and forced-colors mode is supported", () => {
    const globalStyles = read("../css/style.css");
    const pwaStyles = read("../css/components/pwa.css");

    assert.match(globalStyles, /:focus-visible\s*\{[\s\S]*?outline:\s*3px solid var\(--color-focus\)/);
    assert.match(pwaStyles, /@media\s*\(forced-colors:\s*active\)/);
    assert.match(pwaStyles, /:focus-visible\s*\{\s*outline:\s*3px solid Highlight/);
});

test("Reduced-motion preferences disable smooth page scrolling and reveal transitions", () => {
    const globalStyles = read("../css/style.css");
    const motionStyles = read("../css/components/motion.css");
    const pwaStyles = read("../css/components/pwa.css");

    assert.match(globalStyles, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?scroll-behavior:\s*auto/);
    assert.match(motionStyles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
    assert.match(pwaStyles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test("Hamburger drawer uses a labelled native modal and an accessible close control", () => {
    const html = read("../index.html");
    const menu = read("../js/components/menu.mjs");

    assert.match(html, /<dialog\b(?=[^>]*id="menu-drawer")(?=[^>]*aria-labelledby="menu-title")/s);
    assert.match(menu, /"aria-label":\s*"Close menu"/);
    assert.match(menu, /dialog\.showModal\(\)/);
    assert.match(menu, /closeButton\.focus\(\)/);
    assert.match(menu, /dialog\.addEventListener\("close"/);
});

test("Featured carousel does not announce automatic slide changes repeatedly", () => {
    const hero = read("../js/pages/home/hero-section.mjs");

    assert.match(hero, /const title = element\("h2",\s*\{[\s\S]*?"aria-live":\s*"off"/s);
    assert.match(hero, /"aria-label":\s*"Pause automatic featured slides"/);
    assert.match(hero, /"aria-label":\s*`Show slide \$\{index \+ 1\} of \$\{records\.length\}: \$\{record\.title\}`/);
    assert.match(hero, /prefers-reduced-motion:\s*reduce/);
    assert.match(hero, /function onFocusIn\(\)\s*\{[\s\S]*?focusWithin = true;[\s\S]*?synchronizeTimer\(\);/);
    assert.match(hero, /focusWithin = root\.contains\(document\.activeElement\)/);
});

test("Account setup controls have programmatic labels and associated validation messages", () => {
    const setup = read("../js/pages/profile/profile-setup.mjs");

    assert.match(setup, /element\("fieldset"/);
    assert.match(setup, /element\("legend"/);
    assert.match(setup, /element\("label",\s*\{\s*text:\s*"Your name"/s);
    assert.match(setup, /"aria-describedby":\s*"account-name-error"/);
    assert.match(setup, /nameInput\.setAttribute\(\s*"aria-invalid"/s);
    assert.match(setup, /attrs:\s*\{\s*id:\s*"account-name-error",\s*role:\s*"alert"/s);
});
