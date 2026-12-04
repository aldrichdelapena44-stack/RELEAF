/**
 * RELEAF - Production PWA Client
 */

(() => {
    "use strict";

    function initialize() {
        const panel = document.createElement("section");

        panel.className = "pwa-status-panel";

        panel.setAttribute(
            "aria-label",
            "Offline application status"
        );

        const label = document.createElement("strong");

        label.textContent = "RELEAF Offline Access";

        const status = document.createElement("p");

        status.setAttribute("role", "status");

        status.setAttribute(
            "aria-live",
            "polite"
        );

        const install = document.createElement("button");

        install.type = "button";

        install.className = "btn btn-primary";

        install.textContent = "Install RELEAF";

        install.hidden = true;

        panel.append(
            label,
            status,
            install
        );

        document.body.append(panel);

        let installPrompt = null;

        let registration = null;

        function display(message) {
            status.textContent = message;
        }

        function refreshStatus() {
            if (registration?.waiting) {
                display(
                    "An update is ready. Close all RELEAF tabs and reopen the website to use it."
                );

                return;
            }

            if (registration?.installing) {
                display(
                    "Preparing the offline educational library..."
                );

                return;
            }

            if (navigator.serviceWorker?.controller) {
                display(
                    navigator.onLine

                        ? "Offline access prepared on this browser."

                        : "Offline mode. Local learning resources remain available."
                );

                return;
            }

            if (registration?.active) {
                display(
                    "Offline assets are prepared. Reload this page once to complete offline setup."
                );

                return;
            }

            display(
                "Offline preparation has not completed."
            );
        }

        window.addEventListener(
            "beforeinstallprompt",

            event => {
                event.preventDefault();

                installPrompt = event;

                install.hidden = false;
            }
        );

        install.addEventListener(
            "click",

            async () => {
                if (!installPrompt) return;

                const prompt = installPrompt;

                installPrompt = null;

                install.disabled = true;

                try {
                    await prompt.prompt();

                    await prompt.userChoice;

                } catch {
                    display(
                        "The installation prompt is unavailable. Use your browser's installation menu."
                    );

                } finally {
                    install.hidden = true;
                    install.disabled = false;
                }
            }
        );

        window.addEventListener(
            "appinstalled",

            () => {
                installPrompt = null;

                install.hidden = true;
            }
        );

        if (
            !window.isSecureContext ||
            !("serviceWorker" in navigator)
        ) {
            display(
                "Offline installation requires a supported browser and localhost or HTTPS."
            );

            return;
        }

        function watchWorker(worker) {
            if (!worker) return;

            worker.addEventListener(
                "statechange",

                () => {
                    if (worker.state === "redundant") {
                        display(
                            "Offline preparation failed. Reconnect and reopen RELEAF to try again."
                        );

                    } else {
                        refreshStatus();
                    }
                }
            );
        }

        async function register() {
            try {
                const worker = new URL(
                    "./service-worker.js",
                    document.baseURI
                );

                registration =
                    await navigator.serviceWorker.register(
                        worker,
                        {
                            scope: "./",

                            updateViaCache: "none"
                        }
                    );

                watchWorker(
                    registration.installing
                );

                registration.addEventListener(
                    "updatefound",

                    () => {
                        watchWorker(
                            registration.installing
                        );

                        refreshStatus();
                    }
                );

                navigator.serviceWorker.addEventListener(
                    "controllerchange",
                    refreshStatus
                );

                window.addEventListener(
                    "online",
                    refreshStatus
                );

                window.addEventListener(
                    "offline",
                    refreshStatus
                );

                refreshStatus();

            } catch {
                display(
                    "Offline setup is unavailable. Check the connection and browser storage settings."
                );
            }
        }

        display(
            "Checking offline application support..."
        );

        register();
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
})();
