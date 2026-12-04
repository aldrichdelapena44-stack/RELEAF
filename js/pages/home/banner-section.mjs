/**
 * RELEAF - Original Educational Banner Carousel
 */

import {
    element
} from "../../utils/dom.mjs";

import {
    createIndexedCarousel,
    bindCarouselSwipe,
    handleCarouselKeys
} from "../../components/carousel.mjs";


export function createBannerSection({
    slides,
    intervalMs
}) {

    const section = element("section", {

        className: "home-banners",

        attrs: {
            "aria-label": "RELEAF sustainability messages"
        }
    });

    const container = element("div", {
        className: "container"
    });

    const carousel = element("div", {

        className: "home-banner-carousel",

        attrs: {
            role: "region",
            "aria-label": "Educational quote banners",
            "aria-roledescription": "carousel",
            "data-reveal": ""
        }
    });

    const header = element("div", {
        className: "home-section-heading"
    });

    const heading = element("div", {
        className: "home-section-heading__title"
    });

    heading.append(

        element("span", {
            className: "eyebrow",
            text: "GREENER EVERYDAY"
        }),

        element("h2", {
            text: "Small choices. Meaningful change."
        })
    );

    header.append(

        heading,

        element("p", {

            className: "home-section-heading__description",

            text: "Explore the original RELEAF messages for a healthier environment."
        })
    );


    const frame = element("div", {
        className: "home-banner-carousel__frame"
    });

    const media = element("div", {
        className: "home-banner-carousel__media"
    });

    const image = element("img", {

        attrs: {
            loading: "lazy",
            decoding: "async",
            draggable: "false"
        }
    });

    media.append(image);

    const previous = element("button", {

        className: "banner-arrow banner-arrow--previous",

        text: "\u2039",

        attrs: {
            type: "button",
            "aria-label": "Previous banner"
        }
    });

    const next = element("button", {

        className: "banner-arrow banner-arrow--next",

        text: "\u203a",

        attrs: {
            type: "button",
            "aria-label": "Next banner"
        }
    });

    frame.append(
        media,
        previous,
        next
    );

    const controls = element("div", {
        className: "home-banner-carousel__controls"
    });

    const caption = element("p", {

        className: "home-banner-carousel__caption",

        attrs: {
            "aria-live": "polite"
        }
    });

    const pagination = element("div", {

        className: "carousel-pagination",

        attrs: {
            role: "group",
            "aria-label": "Select educational banner"
        }
    });

    const play = element("button", {

        className: "btn btn-secondary btn-small",

        text: "Play banners",

        attrs: {
            type: "button"
        }
    });

    const dots = [];

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let playing = false;
    let hovering = false;
    let inView = false;
    let timer = null;
    let observer = null;
    let started = false;

    const controller = createIndexedCarousel(
        slides.length,
        render
    );


    for (const [index, slide] of slides.entries()) {

        const dot = element("button", {

            className: "carousel-dot",

            attrs: {
                type: "button",
                "aria-label": `Banner ${index + 1}: ${slide.description}`,
                "aria-pressed": "false"
            }
        });

        dot.addEventListener("click", () => {

            stopPlaying();

            controller.select(index);
        });

        dots.push(dot);

        pagination.append(dot);
    }


    function render(index) {

        const slide = slides[index];

        image.src = `./${slide.image}`;
        image.alt = slide.description;

        caption.textContent =
            `${index + 1}/${slides.length} - ${slide.description}`;

        dots.forEach((dot, position) => {

            dot.setAttribute(
                "aria-pressed",
                String(position === index)
            );
        });
    }


    function clearTimer() {

        if (timer !== null) {

            window.clearInterval(timer);
            timer = null;
        }
    }


    function synchronizeTimer() {

        clearTimer();

        if (

            playing &&
            inView &&
            !hovering &&
            !document.hidden &&
            !motionPreference.matches

        ) {

            timer = window.setInterval(

                () => controller.next(),

                intervalMs
            );
        }
    }


    function updatePlayButton() {

        play.disabled = motionPreference.matches;

        play.textContent = playing
            ? "Pause banners"
            : "Play banners";

        caption.setAttribute(
            "aria-live",
            playing ? "off" : "polite"
        );
    }


    function stopPlaying() {

        playing = false;

        clearTimer();

        updatePlayButton();
    }


    function onMotionChange() {

        if (motionPreference.matches) {

            stopPlaying();

        } else {

            updatePlayButton();
        }
    }


    play.addEventListener("click", () => {

        if (motionPreference.matches) return;

        playing = !playing;

        updatePlayButton();

        synchronizeTimer();
    });


    previous.addEventListener("click", () => {

        stopPlaying();

        controller.previous();
    });


    next.addEventListener("click", () => {

        stopPlaying();

        controller.next();
    });


    pagination.addEventListener("keydown", event => {

        if ([
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "Home",
            "End"
        ].includes(event.key)) {

            stopPlaying();

            handleCarouselKeys(
                event,
                controller,
                index => dots[index]?.focus()
            );
        }
    });


    carousel.addEventListener("pointerenter", event => {

        if (event.pointerType === "mouse") {

            hovering = true;
            synchronizeTimer();
        }
    });


    carousel.addEventListener("pointerleave", event => {

        if (event.pointerType === "mouse") {

            hovering = false;
            synchronizeTimer();
        }
    });


    carousel.addEventListener("focusin", event => {

        if (
            playing &&
            event.target !== play
        ) {
            stopPlaying();
        }
    });


    const cleanupSwipe = bindCarouselSwipe(

        media,

        direction => {

            stopPlaying();

            if (direction > 0) {

                controller.next();

            } else {

                controller.previous();
            }
        }
    );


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
                threshold: 0.1
            });

            observer.observe(carousel);

        } else {

            inView = true;
        }

        updatePlayButton();
    }


    function destroy() {

        clearTimer();

        observer?.disconnect();

        document.removeEventListener(
            "visibilitychange",
            synchronizeTimer
        );

        motionPreference.removeEventListener(
            "change",
            onMotionChange
        );

        cleanupSwipe();
    }


    controls.append(
        caption,
        pagination,
        play
    );

    carousel.append(
        frame,
        controls
    );

    container.append(
        header,
        carousel
    );

    section.append(container);

    render(0);

    updatePlayButton();

    return {
        element: section,
        start,
        destroy
    };
}
