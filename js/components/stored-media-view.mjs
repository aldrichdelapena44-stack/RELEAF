/**
 * RELEAF - Persistent Media Presentation
 */

import {
    element
} from "../utils/dom.mjs";

import {
    currentMediaOwner
} from "../services/media-runtime.mjs";

export function mediaError(cause) {
    if (cause?.name === "QuotaExceededError") {
        return "Browser storage is full. Remove unused media and try again.";
    }

    if (cause?.name === "NotAllowedError") {
        return "Permission was denied. Check browser permissions or choose a local file.";
    }

    if (cause?.name === "NotFoundError") {
        return "The requested camera or microphone is unavailable.";
    }

    if (cause?.name === "NotReadableError") {
        return "The camera or microphone may be in use by another application.";
    }

    return cause instanceof Error
        ? cause.message
        : "Unable to complete the media operation.";
}

export function mediaButton(
    label,
    handler,
    variant = "primary"
) {
    const button = element("button", {
        className: `btn btn-${variant}`,

        text: label,

        attrs: {
            type: "button"
        }
    });

    button.addEventListener(
        "click",
        handler
    );

    return button;
}

export function createMediaScope(
    ownerId,
    onInvalid
) {
    const resources = new Set();

    const controller = new AbortController();

    let alive = true;

    function destroy() {
        if (!alive) return;

        alive = false;

        controller.abort();

        for (const release of resources) {
            try {
                release();
            } catch {
                // Continue releasing remaining resources.
            }
        }

        resources.clear();
    }

    function check() {
        if (!alive) {
            return false;
        }

        try {
            if (currentMediaOwner() === ownerId) {
                return true;
            }
        } catch {
            // Storage unavailable or invalid.
        }

        destroy();

        onInvalid?.();

        return false;
    }

    function own(cleanup) {
        if (!alive) {
            cleanup();

            return () => {};
        }

        resources.add(cleanup);

        return () => {
            if (resources.delete(cleanup)) {
                cleanup();
            }
        };
    }

    for (const event of [
        "storage",
        "focus",
        "pageshow"
    ]) {
        window.addEventListener(
            event,
            check,
            { signal: controller.signal }
        );
    }

    document.addEventListener(
        "visibilitychange",
        check,
        { signal: controller.signal }
    );

    return Object.freeze({
        check,
        own,
        destroy
    });
}

export function createStoredPreview(
    record,
    {
        controls = false
    } = {}
) {
    const wrapper = element("div", {
        className: "stored-preview"
    });

    const url = URL.createObjectURL(
        record.blob
    );

    const player = record.kind === "photo"

        ? element("img", {
            attrs: {
                alt: record.name,
                decoding: "async"
            }
        })

        : element("video", {
            attrs: {
                controls: controls ? "" : null,
                playsinline: "",
                preload: "metadata",
                "aria-label": record.name
            }
        });

    if (record.kind === "video") {
        player.muted = !controls;
    }

    const error = element("p", {
        className: "stored-preview__error",

        attrs: {
            role: "alert"
        }
    });

    function handleError() {
        error.textContent =
            "This media could not be decoded by your browser.";
    }

    function pause() {
        if (record.kind === "video") {
            player.pause();
        }
    }

    function handleVisibility() {
        if (document.hidden) {
            pause();
        }
    }

    player.addEventListener(
        "error",
        handleError
    );

    window.addEventListener(
        "pagehide",
        pause
    );

    document.addEventListener(
        "visibilitychange",
        handleVisibility
    );

    player.src = url;

    wrapper.append(
        player,
        error
    );

    let destroyed = false;

    function destroy() {
        if (destroyed) return;

        destroyed = true;

        player.removeEventListener(
            "error",
            handleError
        );

        window.removeEventListener(
            "pagehide",
            pause
        );

        document.removeEventListener(
            "visibilitychange",
            handleVisibility
        );

        pause();

        player.removeAttribute("src");

        if (record.kind === "video") {
            player.load();
        }

        URL.revokeObjectURL(url);
    }

    return {
        element: wrapper,
        player,
        destroy
    };
}
