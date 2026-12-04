/**
 * RELEAF - Floating Scroll-to-Top Control
 */

import {
    element
} from "../utils/dom.mjs";

const SVG_NS = "http://www.w3.org/2000/svg";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function scrollProgress(position, height, viewport) {

    const maxScroll = height - viewport;

    if (
        !Number.isFinite(position) ||
        !Number.isFinite(maxScroll) ||
        maxScroll <= 0
    ) {
        return 0;
    }

    return Math.min(
        1,
        Math.max(0, position / maxScroll)
    );
}

function createRing() {

    const svg = document.createElementNS(
        SVG_NS,
        "svg"
    );

    svg.setAttribute("viewBox", "0 0 48 48");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    function circle(className) {

        const node = document.createElementNS(
            SVG_NS,
            "circle"
        );

        for (const [name, value] of Object.entries({
            class: className,
            cx: 24,
            cy: 24,
            r: RADIUS,
            fill: "none",
            "stroke-width": 2.5
        })) {

            node.setAttribute(
                name,
                String(value)
            );
        }

        return node;
    }

    const track = circle("scroll-ring__track");

    const progress = circle(
        "scroll-ring__progress"
    );

    progress.setAttribute(
        "stroke-dasharray",
        String(CIRCUMFERENCE)
    );

    progress.setAttribute(
        "stroke-dashoffset",
        String(CIRCUMFERENCE)
    );

    svg.append(track, progress);

    return { svg, progress };
}

export function createFloatingActions(mount, main) {

    const topButton = element("button", {

        className: "scroll-top-button",

        attrs: {
            type: "button",
            "aria-label": "Scroll to top"
        }
    });

    const ring = createRing();

    topButton.append(
        ring.svg,

        element("span", {
            text: "Top",
            attrs: {
                "aria-hidden": "true"
            }
        })
    );

    topButton.hidden = true;

    mount.replaceChildren(topButton);

    let scheduled = false;
    let visible = false;

    function refresh() {

        scheduled = false;

        const doc = document.documentElement;
        const position = window.scrollY;

        const ratio = scrollProgress(
            position,
            doc.scrollHeight,
            window.innerHeight
        );

        ring.progress.setAttribute(
            "stroke-dashoffset",
            String(CIRCUMFERENCE * (1 - ratio))
        );

        topButton.hidden = (
            !visible ||
            doc.scrollHeight <= window.innerHeight ||
            position < 200
        );
    }

    function schedule() {

        if (scheduled) return;

        scheduled = true;

        window.requestAnimationFrame(refresh);
    }

    window.addEventListener(
        "scroll",
        schedule,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        schedule
    );

    if (typeof ResizeObserver === "function") {

        const observer = new ResizeObserver(
            schedule
        );

        observer.observe(main);
    }

    topButton.addEventListener("click", () => {

        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        main.focus({
            preventScroll: true
        });

        window.scrollTo({
            top: 0,
            behavior: reduced
                ? "instant"
                : "smooth"
        });
    });

    function setVisible(value) {

        visible = Boolean(value);

        mount.hidden = !visible;

        schedule();
    }

    return {
        setVisible,
        refresh: schedule
    };
}
