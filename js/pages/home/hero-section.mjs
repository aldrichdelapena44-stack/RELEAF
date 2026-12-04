/**
 * RELEAF - Homepage Hero and Featured Learning Carousel
 */

import { createLiveSearch } from "../../components/search-bar.mjs";

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createIndexedCarousel,
    bindCarouselSwipe,
    handleCarouselKeys
} from "../../components/carousel.mjs";

const AUTOPLAY_INTERVAL_MS = 6000;


function createSpotlight(records) {

    const root = element("section", {

        className: "hero-feature hero-feature--carousel",

        attrs: {
            role: "region",
            "aria-label": "Featured learning topics",
            "aria-roledescription": "carousel"
        }
    });

    const card = element("article", {
        className: "hero-spotlight"
    });

    const floatingLabel = element("span", {

        className: "hero-spotlight__floating-label",

        text: "FEATURED LEARNING"
    });

    const media = element("div", {
        className: "hero-spotlight__media",
        attrs: {
            "aria-live": "off"
        }
    });

    const image = element("img", {

        attrs: {
            draggable: "false",
            decoding: "async",
            loading: "eager"
        }
    });

    const counter = element("span", {
        className: "hero-spotlight__counter",
        attrs: {
            "aria-label": "Slide number"
        }
    });

    media.append(image, counter);

    const body = element("div", {
        className: "hero-spotlight__body"
    });

    const category = element("span", {
        className: "hero-spotlight__category"
    });

    const title = element("h2", {
        attrs: {
            // Do not announce every automatically rotating slide. The
            // focused pagination controls already expose each slide label.
            "aria-live": "off"
        }
    });

    const description = element("p", {
        className: "hero-spotlight__description"
    });

    const badge = element("span", {
        className: "hero-spotlight__badge"
    });

    const action = element("div");

    const bottom = element("div", {
        className: "hero-spotlight__bottom"
    });

    bottom.append(badge, action);

    body.append(
        category,
        title,
        description,
        bottom
    );

    card.append(
        floatingLabel,
        media,
        body
    );

    const controls = element("div", {
        className: "hero-spotlight__controls"
    });

    const pagination = element("div", {

        className: "hero-spotlight__pagination",

        attrs: {
            role: "group",
            "aria-label": "Choose featured learning slide"
        }
    });

    const rotationButton = element("button", {

        className: "hero-spotlight__rotation",

        text: "Pause carousel",

        attrs: {
            type: "button",
            "aria-label": "Pause automatic featured slides",
            "aria-pressed": "true"
        }
    });

    const dots = [];

    const controller = createIndexedCarousel(
        records.length,
        render
    );

    for (const [index, record] of records.entries()) {

        const dot = element("button", {

            className: "hero-spotlight__dot",

            attrs: {
                type: "button",
                "aria-pressed": "false",
                "aria-label": `Show slide ${index + 1} of ${records.length}: ${record.title}`
            }
        });

        dot.addEventListener("click", () => {
            controller.select(index);
            synchronizeTimer();
        });

        dots.push(dot);
        pagination.append(dot);
    }

    function render(index) {

        const record = records[index];

        image.src = `./${record.image}`;
        image.alt = record.title;

        counter.textContent =
            `${String(index + 1).padStart(2, "0")} / ${String(records.length).padStart(2, "0")}`;

        category.textContent = record.category;
        title.textContent = record.title;
        description.textContent = record.description;
        badge.textContent = record.badge;

        action.replaceChildren(

            routeLink(
                record.activity,
                "View details",
                {
                    className: "btn btn-primary btn-small",
                    params: record.params
                }
            )
        );

        dots.forEach((dot, position) => {

            dot.setAttribute(
                "aria-pressed",
                String(position === index)
            );
        });

        image.classList.remove("spotlight-image-enter");
        body.classList.remove("spotlight-enter");

        // Restart a restrained crossfade without zooming the image.
        void image.offsetWidth;
        image.classList.add("spotlight-image-enter");

        void body.offsetWidth;
        body.classList.add("spotlight-enter");
    }

    pagination.addEventListener("keydown", event => {

        handleCarouselKeys(

            event,
            controller,

            index => dots[index]?.focus()
        );

        synchronizeTimer();
    });

    const cleanupSwipe = bindCarouselSwipe(

        media,

        direction => {

            if (direction > 0) {
                controller.next();
            } else {
                controller.previous();
            }

            synchronizeTimer();
        }
    );

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let pausedByUser = motionPreference.matches;
    let hovering = false;
    let focusWithin = false;
    let inView = false;
    let started = false;
    let timer = null;
    let observer = null;

    function clearTimer() {

        if (timer !== null) {
            window.clearInterval(timer);
            timer = null;
        }
    }

    function updateRotationButton() {

        const reduced = motionPreference.matches;
        const paused = pausedByUser || reduced;

        rotationButton.disabled = reduced;

        rotationButton.textContent = reduced
            ? "Motion reduced"
            : paused
                ? "Play carousel"
                : "Pause carousel";

        rotationButton.setAttribute(
            "aria-label",
            reduced
                ? "Automatic carousel motion is disabled by your motion preference"
                : paused
                    ? "Play automatic featured slides"
                    : "Pause automatic featured slides"
        );

        rotationButton.setAttribute(
            "aria-pressed",
            String(!paused)
        );
    }

    function synchronizeTimer() {

        clearTimer();

        if (
            started &&
            !pausedByUser &&
            !motionPreference.matches &&
            !hovering &&
            !focusWithin &&
            inView &&
            !document.hidden
        ) {
            timer = window.setInterval(() => {
                controller.next();
            }, AUTOPLAY_INTERVAL_MS);
        }
    }

    function onMotionChange() {

        if (motionPreference.matches) {
            pausedByUser = true;
        }

        updateRotationButton();
        synchronizeTimer();
    }

    rotationButton.addEventListener("click", () => {

        if (motionPreference.matches) return;

        pausedByUser = !pausedByUser;

        updateRotationButton();
        synchronizeTimer();
    });

    function onPointerEnter(event) {

        if (event.pointerType === "mouse") {
            hovering = true;
            synchronizeTimer();
        }
    }

    function onPointerLeave(event) {

        if (event.pointerType === "mouse") {
            hovering = false;
            synchronizeTimer();
        }
    }

    function onFocusIn() {

        // Pause automatic rotation whenever keyboard focus enters any
        // carousel control, including the rotation button itself.
        focusWithin = true;
        synchronizeTimer();
    }

    function onFocusOut() {

        window.setTimeout(() => {

            if (!started) return;

            focusWithin = root.contains(document.activeElement);

            synchronizeTimer();

        }, 0);
    }

    root.addEventListener("pointerenter", onPointerEnter);
    root.addEventListener("pointerleave", onPointerLeave);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);

    function start() {

        if (started) return;

        started = true;

        document.addEventListener(
            "visibilitychange",
            synchronizeTimer
        );

        motionPreference.addEventListener(
            "change",
            onMotionChange
        );

        if (typeof IntersectionObserver === "function") {

            observer = new IntersectionObserver(entries => {

                for (const entry of entries) {
                    inView = entry.isIntersecting;
                    synchronizeTimer();
                }

            }, {
                threshold: 0.2
            });

            observer.observe(root);

        } else {

            inView = true;
        }

        updateRotationButton();
        synchronizeTimer();
    }

    function destroy() {

        started = false;
        clearTimer();

        observer?.disconnect();
        observer = null;

        document.removeEventListener(
            "visibilitychange",
            synchronizeTimer
        );

        motionPreference.removeEventListener(
            "change",
            onMotionChange
        );

        root.removeEventListener("pointerenter", onPointerEnter);
        root.removeEventListener("pointerleave", onPointerLeave);
        root.removeEventListener("focusin", onFocusIn);
        root.removeEventListener("focusout", onFocusOut);

        cleanupSwipe();
    }

    controls.append(
        pagination,
        rotationButton
    );

    root.append(
        card,
        controls
    );

    render(0);
    updateRotationButton();

    return {
        element: root,
        start,
        destroy
    };
}


export function createHeroSection({
    profile,
    searchService,
    spotlights
}) {

    const section = element("section", {

        className: "home-hero section--dark",

        attrs: {
            "aria-labelledby": "home-title"
        }
    });

    const grid = element("div", {
        className: "container home-hero__grid"
    });

    const content = element("div", {
        className: "home-hero__content"
    });

    if (profile.registered && profile.name && !profile.guest) {

        content.append(

            element("p", {
                className: "home-hero__greeting",
                text: `Welcome, ${profile.name}.`
            })
        );
    }

    const heading = element("h1", {

        text: "Grow greener.",

        attrs: {
            id: "home-title",
            tabindex: "-1"
        }
    });

    heading.append(

        element("span", {
            text: "Live sustainably."
        })
    );

    const search = createLiveSearch({

        service: searchService,

        label: "Find your next learning topic",

        maxResults: 10,

        onSelect(record) {
            window.location.hash = record.route;
        }
    });

    const actions = element("div", {
        className: "home-hero__actions"
    });

    actions.append(

        routeLink(
            "PlantInformationActivity",
            "Explore Plants",
            { className: "btn btn-primary" }
        ),

        routeLink(
            "PlantCareActivity",
            "Browse Care Guides",
            { className: "btn btn-outline" }
        )
    );

    content.append(

        element("span", {
            className: "eyebrow",
            text: "YOUR GUIDE TO SUSTAINABLE LIVING"
        }),

        heading,

        element("p", {

            className: "home-hero__description",

            text: "Discover plants, protect your garden and make more environmentally responsible choices through practical learning."
        }),

        search.element,

        actions
    );

    const spotlight = createSpotlight(
        spotlights
    );

    grid.append(
        content,
        spotlight.element
    );

    // RELEAF FA-R4.5.1 - decorative background only.
    const background = element("div", {
        className: "home-hero__background",
        attrs: { "aria-hidden": "true" }
    });

    const motionButton = element("button", {
        className: "home-hero__background-motion",
        text: "Pause background motion",
        attrs: { type: "button" }
    });

    section.dataset.backgroundPaused = "false";

    motionButton.addEventListener("click", () => {

        const paused =
            section.dataset.backgroundPaused !== "true";

        section.dataset.backgroundPaused = String(paused);

        motionButton.textContent = paused
            ? "Resume background motion"
            : "Pause background motion";
    });

    section.append(background, grid, motionButton);

    return {

        element: section,

        start() {
            spotlight.start();
        },

        destroy() {
            search.close();
            spotlight.destroy();
        }
    };
}
