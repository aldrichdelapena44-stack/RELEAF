/**
 * RELEAF - Shared Application Shell
 *
 * FA-R4.8.4 - ROUTE-LEVEL CODE SPLITTING
 * Route-specific page modules are loaded on demand so the initial application
 * bundle contains the shared shell rather than every educational feature.
 */

import {
    requireElement
} from "../utils/dom.mjs";

import {
    observeReveals
} from "../utils/motion.mjs";

import {
    createHeader
} from "./header.mjs";

import {
    createNavigation
} from "./navigation.mjs";

import {
    createMenu
} from "./menu.mjs";

import {
    createFooter
} from "./footer.mjs";

import {
    createFloatingActions
} from "./floating-actions.mjs";

const MEDIA_ACTIVITIES = new Set([
    "CameraActivity",
    "ImageActivity",
    "VideoActivity",
    "ImageViewerActivity",
    "VideoViewerActivity",
    "NotificationActivity"
]);

const INFORMATION_ACTIVITIES = new Set([
    "ProfileActivity",
    "FAQActivity",
    "AboutActivity",
    "TermsActivity"
]);

export function createAppShell(root, {
    getProfile,
    onAccountAction,
    searchService
}) {
    const chrome = requireElement(root, "#site-chrome");
    const headerMount = requireElement(root, "#site-header");
    const navigationMount = requireElement(root, "#site-navigation");
    const main = requireElement(root, "#main-content");
    const welcome = requireElement(root, "#welcome-screen");
    const resume = requireElement(root, "#welcome-resume");
    const view = requireElement(root, "#route-view");
    const footer = requireElement(root, "#site-footer");
    const drawer = requireElement(root, "#menu-drawer");
    const floatingMount = requireElement(root, "#floating-actions");

    /* Initialize shared components once. */
    const header = createHeader(headerMount);
    const navigation = createNavigation(navigationMount);
    const menu = createMenu(
        drawer,
        header.menuButton,
        onAccountAction
    );
    const floating = createFloatingActions(floatingMount, main);

    createFooter(footer);

    let cleanupReveals = () => {};
    let cleanupPage = () => {};
    let renderRevision = 0;

    async function render(result, { focus = true } = {}) {
        const revision = ++renderRevision;
        const isCurrentRender = () => revision === renderRevision;

        /* Dispose of the previous page's observers, media streams and timers. */
        cleanupPage();
        cleanupPage = () => {};
        cleanupReveals();
        menu.close();

        const activity = result.kind === "route"
            ? result.route.activity
            : null;

        const isWelcome = activity === "MainActivity";
        const isSetup = activity === "ProfileSetupActivity";
        const isEntry = isWelcome || isSetup;
        const profile = getProfile();

        root.classList.toggle("app-container--shell", !isEntry);
        chrome.hidden = isEntry;
        footer.hidden = isEntry;
        welcome.hidden = !isWelcome;
        view.hidden = isWelcome;
        resume.hidden = !profile.registered;
        floating.setVisible(!isEntry);

        let page;

        /* Welcome screen is part of the lightweight application shell. */
        if (isWelcome) {
            view.replaceChildren();
            page = welcome;
            document.title = "RELEAF | Your Guide to Sustainable Living";

        /* Load account setup only when a user opens registration or login. */
        } else if (isSetup) {
            const { createProfileSetup } = await import(
                "../pages/profile/profile-setup.mjs"
            );
            if (!isCurrentRender()) return;

            const mode = result.query.get("mode") === "login"
                ? "login"
                : "create";

            page = createProfileSetup({
                mode,
                profile,
                onAction: onAccountAction
            });

            view.replaceChildren(page);
            document.title = mode === "login"
                ? "Login | RELEAF"
                : "Create Account | RELEAF";

        /* The homepage and its visual sections form a separate async chunk. */
        } else if (activity === "HomeActivity") {
            const { createHomePage } = await import(
                "../pages/home/home-page.mjs"
            );
            if (!isCurrentRender()) return;

            const home = createHomePage({
                profile,
                searchService
            });

            page = home.element;
            view.replaceChildren(page);
            home.start();
            cleanupPage = home.destroy;
            document.title = "Home | RELEAF - Your Guide to Sustainable Living";

        } else if (activity === "WeatherActivity") {
            const { createWeatherPage } = await import(
                "../pages/weather/weather-page.mjs"
            );
            if (!isCurrentRender()) return;

            const weather = createWeatherPage();
            page = weather.element;
            view.replaceChildren(page);
            cleanupPage = weather.destroy;
            document.title = "Weather | RELEAF";

        } else {
            let mediaPage = null;

            /* Camera, gallery and notification code is not loaded for other routes. */
            if (MEDIA_ACTIVITIES.has(activity)) {
                const { createMediaPage } = await import(
                    "../pages/media/media-pages.mjs"
                );
                if (!isCurrentRender()) return;
                mediaPage = createMediaPage(result);
            }

            if (mediaPage) {
                page = mediaPage.element;
                cleanupPage = mediaPage.destroy;
            }

            /* FAQ, About, Terms and Profile share a separate information chunk. */
            if (!page && INFORMATION_ACTIVITIES.has(activity)) {
                const { createInfoPage } = await import(
                    "../pages/info/info-pages.mjs"
                );
                if (!isCurrentRender()) return;
                page = createInfoPage(result, {
                    profile,
                    onAccountAction
                });
            }

            /* Plant, pest, waste and soil datasets load only on educational routes. */
            if (!page && result.kind === "route") {
                const { createEducationalPage } = await import(
                    "../pages/educational-pages.mjs"
                );
                if (!isCurrentRender()) return;
                page = createEducationalPage(result);
            }

            if (!page) {
                const { createPendingPage } = await import(
                    "../pages/pending-page.mjs"
                );
                if (!isCurrentRender()) return;
                page = createPendingPage(result);
            }

            if (!isCurrentRender()) return;

            const gardenPage = page;
            const previousCleanup = cleanupPage;

            cleanupPage = () => {
                try {
                    previousCleanup();
                } finally {
                    for (const panel of gardenPage.querySelectorAll(
                        "[data-garden-live]"
                    )) {
                        panel.gardenDestroy?.();
                    }
                }
            };

            view.replaceChildren(page);
            document.title = result.kind === "route"
                ? `${result.route.title} | RELEAF`
                : "Page Not Found | RELEAF";
        }

        if (!isCurrentRender()) return;

        header.update(result, profile);
        navigation.update(result);
        menu.update(result, profile);

        if (focus) {
            const heading = page.querySelector("h1");
            const focusTarget = heading ?? main;

            if (heading && !heading.hasAttribute("tabindex")) {
                heading.setAttribute("tabindex", "-1");
            }

            focusTarget.focus({ preventScroll: true });
        }

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });

        cleanupReveals = observeReveals(page);
        floating.refresh();
    }

    return Object.freeze({ render });
}
