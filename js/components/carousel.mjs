/**
 * RELEAF - Shared Indexed Carousel Utilities
 */

export function createIndexedCarousel(length, onChange = () => {}) {

    if (!Number.isInteger(length) || length < 1) {
        throw new RangeError("Carousel requires at least one item.");
    }

    if (typeof onChange !== "function") {
        throw new TypeError("Carousel callback must be a function.");
    }

    let activeIndex = 0;

    function select(index) {

        if (!Number.isInteger(index)) {
            throw new TypeError("Carousel index must be an integer.");
        }

        const normalized = (
            (index % length) + length
        ) % length;

        if (normalized !== activeIndex) {

            activeIndex = normalized;
            onChange(activeIndex);
        }

        return activeIndex;
    }

    function previous() {
        return select(activeIndex - 1);
    }

    function next() {
        return select(activeIndex + 1);
    }

    return Object.freeze({

        get index() {
            return activeIndex;
        },

        length,
        select,
        previous,
        next
    });
}


/**
 * Interpret a horizontal gesture.
 *
 * Negative movement advances the carousel.
 * Positive movement selects the previous item.
 * Vertical gestures remain available for page scrolling.
 */

export function swipeDirection(dx, dy, threshold = 38) {

    if (
        !Number.isFinite(dx) ||
        !Number.isFinite(dy) ||
        Math.abs(dx) < threshold ||
        Math.abs(dx) <= Math.abs(dy) * 1.2
    ) {
        return 0;
    }

    return dx < 0 ? 1 : -1;
}


/**
 * Attach mouse-drag and touch-swipe interaction.
 *
 * Bind only to a carousel's noninteractive image area.
 */

export function bindCarouselSwipe(target, onSwipe) {

    let gesture = null;

    function pointerDown(event) {

        if (!event.isPrimary) return;

        if (
            event.pointerType === "mouse" &&
            event.button !== 0
        ) {
            return;
        }

        gesture = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY
        };

        target.setPointerCapture?.(event.pointerId);
    }

    function pointerUp(event) {

        if (
            !gesture ||
            gesture.id !== event.pointerId
        ) {
            return;
        }

        const direction = swipeDirection(
            event.clientX - gesture.x,
            event.clientY - gesture.y
        );

        gesture = null;

        if (direction) {
            onSwipe(direction);
        }
    }

    function cancel() {
        gesture = null;
    }

    target.addEventListener("pointerdown", pointerDown);
    target.addEventListener("pointerup", pointerUp);
    target.addEventListener("pointercancel", cancel);
    target.addEventListener("lostpointercapture", cancel);

    return function cleanup() {

        target.removeEventListener("pointerdown", pointerDown);
        target.removeEventListener("pointerup", pointerUp);
        target.removeEventListener("pointercancel", cancel);
        target.removeEventListener("lostpointercapture", cancel);

        gesture = null;
    };
}


/**
 * Provide keyboard navigation for carousel selection buttons.
 */

export function handleCarouselKeys(event, controller, focusItem) {

    let index;

    switch (event.key) {

        case "ArrowRight":
        case "ArrowDown":
            index = controller.next();
            break;

        case "ArrowLeft":
        case "ArrowUp":
            index = controller.previous();
            break;

        case "Home":
            index = controller.select(0);
            break;

        case "End":
            index = controller.select(controller.length - 1);
            break;

        default:
            return;
    }

    event.preventDefault();

    focusItem?.(index);
}
