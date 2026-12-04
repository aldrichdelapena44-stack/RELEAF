/**
 * RELEAF - Native Scroll Carousel Controller
 *
 * Native touch scrolling, keyboard support and mouse dragging.
 * No external carousel library required.
 */

export function clampScroll(value, maximum) {

    if (!Number.isFinite(value) ||
        !Number.isFinite(maximum) ||
        maximum <= 0) {
        return 0;
    }

    return Math.max(0, Math.min(maximum, value));
}

export function nearestSnapIndex(
    targets,
    position,
    preferred = -1
) {

    if (!targets.length) return -1;

    if (
        preferred >= 0 &&
        preferred < targets.length &&
        Math.abs(targets[preferred] - position) <= 2
    ) {
        return preferred;
    }

    let index = 0;

    for (let i = 1; i < targets.length; i++) {

        if (
            Math.abs(targets[i] - position) <
            Math.abs(targets[index] - position)
        ) {
            index = i;
        }
    }

    return index;
}

export function adjacentSnap(
    targets,
    position,
    direction,
    maximum
) {

    if (direction > 0) {

        return clampScroll(
            targets.find(value => value > position + 2)
                ?? maximum,
            maximum
        );
    }

    if (direction < 0) {

        return clampScroll(
            [...targets].reverse()
                .find(value => value < position - 2)
                ?? 0,
            maximum
        );
    }

    return clampScroll(position, maximum);
}

export function attachScrollCarousel(track, {
    align = "start",
    onChange = () => {},
    onSettled = () => {}
} = {}) {

    const motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const listeners = new AbortController();

    let drag = null;
    let frame = null;
    let settleTimer = null;
    let pendingIndex = -1;
    let suppressClickUntil = 0;
    let observer = null;

    function getState() {

        const maximum = Math.max(
            0,
            track.scrollWidth - track.clientWidth
        );

        const position = clampScroll(
            track.scrollLeft,
            maximum
        );

        const bounds = track.getBoundingClientRect();

        const padding = parseFloat(
            getComputedStyle(track).paddingLeft
        ) || 0;

        const targets = [...track.children].map(item => {

            const itemBounds = item.getBoundingClientRect();

            const start =
                itemBounds.left -
                bounds.left -
                track.clientLeft +
                track.scrollLeft;

            const target = align === "center"

                ? start +
                    itemBounds.width / 2 -
                    track.clientWidth / 2

                : start - padding;

            return clampScroll(target, maximum);
        });

        return {
            targets,
            position,
            maximum,

            canPrevious: position > 2,

            canNext: position < maximum - 2,

            overflow: maximum > 2
        };
    }

    function scrollToPosition(position, instant = false) {

        const state = getState();

        track.scrollTo({

            left: clampScroll(
                position,
                state.maximum
            ),

            behavior: instant || motion.matches
                ? "instant"
                : "smooth"
        });
    }

    function notify() {

        frame = null;

        onChange(getState());
    }

    function refresh() {

        if (frame !== null) return;

        frame = window.requestAnimationFrame(notify);
    }

    function settle() {

        settleTimer = null;

        if (drag?.moved) return;

        const state = getState();

        if (!state.overflow) {
            pendingIndex = -1;
            return;
        }

        const index = nearestSnapIndex(
            state.targets,
            state.position,
            pendingIndex
        );

        pendingIndex = -1;

        if (index >= 0) {
            onSettled(index);
        }
    }

    function scheduleSettled() {

        window.clearTimeout(settleTimer);

        settleTimer = window.setTimeout(
            settle,
            160
        );
    }

    function onScroll() {

        refresh();
        scheduleSettled();
    }

    function goTo(index, { instant = false } = {}) {

        const state = getState();

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= state.targets.length
        ) {
            return;
        }

        pendingIndex = index;

        scrollToPosition(
            state.targets[index],
            instant
        );

        refresh();
        scheduleSettled();
    }

    function step(direction) {

        const state = getState();

        pendingIndex = -1;

        scrollToPosition(

            adjacentSnap(
                state.targets,
                state.position,
                direction,
                state.maximum
            )
        );
    }

    function pointerDown(event) {

        pendingIndex = -1;

        // Touch devices use native scrolling.
        if (
            event.pointerType !== "mouse" ||
            event.button !== 0 ||
            !event.isPrimary ||
            !getState().overflow
        ) {
            return;
        }

        drag = {
            pointer: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            scroll: track.scrollLeft,
            moved: false
        };
    }

    function pointerMove(event) {

        if (
            !drag ||
            event.pointerId !== drag.pointer
        ) {
            return;
        }

        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;

        if (!drag.moved) {

            if (
                Math.abs(dx) < 7 ||
                Math.abs(dx) <= Math.abs(dy)
            ) {
                return;
            }

            drag.moved = true;

            track.classList.add("is-dragging");

            track.setPointerCapture?.(
                event.pointerId
            );
        }

        event.preventDefault();

        scrollToPosition(
            drag.scroll - dx,
            true
        );

        refresh();
    }

    function finishDrag(event) {

        if (
            !drag ||
            event.pointerId !== drag.pointer
        ) {
            return;
        }

        const finished = drag;

        drag = null;

        const state = getState();

        track.classList.remove("is-dragging");

        if (
            track.hasPointerCapture?.(
                finished.pointer
            )
        ) {

            track.releasePointerCapture(
                finished.pointer
            );
        }

        if (!finished.moved) return;

        // Do not open a detail link accidentally after dragging.
        suppressClickUntil = performance.now() + 300;

        const index = nearestSnapIndex(
            state.targets,
            state.position
        );

        if (index >= 0) {
            goTo(index);
        }
    }

    const options = {
        signal: listeners.signal
    };

    track.addEventListener(
        "scroll",
        onScroll,
        {
            ...options,
            passive: true
        }
    );

    track.addEventListener(
        "pointerdown",
        pointerDown,
        options
    );

    track.addEventListener(
        "pointermove",
        pointerMove,
        options
    );

    track.addEventListener(
        "pointerup",
        finishDrag,
        options
    );

    track.addEventListener(
        "pointercancel",
        finishDrag,
        options
    );

    track.addEventListener(
        "lostpointercapture",
        finishDrag,
        options
    );

    track.addEventListener("pointerleave", () => {

        if (drag && !drag.moved) {
            drag = null;
        }

    }, options);

    track.addEventListener("wheel", () => {

        pendingIndex = -1;

    }, {
        ...options,
        passive: true
    });

    track.addEventListener("dragstart", event => {

        event.preventDefault();

    }, options);

    track.addEventListener("click", event => {

        if (
            event.detail > 0 &&
            performance.now() < suppressClickUntil
        ) {

            event.preventDefault();
            event.stopPropagation();
        }

    }, {
        ...options,
        capture: true
    });

    window.addEventListener(
        "resize",
        refresh,
        options
    );

    if (typeof ResizeObserver === "function") {

        observer = new ResizeObserver(refresh);

        observer.observe(track);
    }

    function destroy() {

        listeners.abort();

        observer?.disconnect();

        if (frame !== null) {
            window.cancelAnimationFrame(frame);
        }

        window.clearTimeout(settleTimer);

        track.classList.remove("is-dragging");

        drag = null;
    }

    return Object.freeze({
        getState,
        goTo,
        step,
        refresh,
        destroy
    });
}
