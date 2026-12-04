import "./components/uat-polish.mjs";

import { gardenAccounts } from "./services/garden-runtime.mjs";
import { initializeSharedAccounts } from "./services/shared-account-runtime.mjs";

import { sessionMedia } from "./services/session-media.mjs";

/**
 * RELEAF - Main Application Entry Point
 */

import {
    createRouter,
    hrefFor
} from "./core/router.mjs";

import {
    createAppShell
} from "./components/app-shell.mjs";

import {
    initializeWelcome
} from "./features/welcome.js";

import {
    createSearchService
} from "./services/search-service.mjs";

import {
    searchTopics
} from "../data/search_topics.js";

function initializeApp() {

    const root = document.getElementById("app");

    if (!root) {

        console.error(
            "RELEAF application container missing."
        );

        return;
    }

    const accounts = gardenAccounts;

    const searchService = createSearchService(
        searchTopics
    );

    function getProfile() {

        try {

            return accounts.getProfile();

        } catch {

            return {
                registered: false,
                name: "",
                role: "user",
                guest: false,
                storageUnavailable: true
            };
        }
    }

    function onAccountAction(action, values) {

        switch (action) {

            case "create":

                return accounts.createAccount(
                    values.name,
                    values.role,
                    values.password
                ).then(finishEntry);

            case "login":

                return accounts.login(
                    values.name,
                    values.role,
                    values.password,
                    { enrollLegacy: values.enrollLegacy }
                ).then(finishEntry);

            case "rename":

                return accounts.renameAccount(
                    values.name
                );

            case "signout":

                accounts.signOut();
                sessionMedia.clear();

                router.navigate(
                    hrefFor("MainActivity"),
                    { replace: true }
                );

                return;

            case "guest":

                accounts.continueAsGuest();

                break;

            default:

                throw new Error(
                    "Unknown local account action."
                );
        }

        return finishEntry();
    }

    function finishEntry() {
        sessionMedia.clear();

        router.navigate(
            hrefFor("HomeActivity"),
            { replace: true }
        );
    }

    const shell = createAppShell(root, {
        getProfile,
        onAccountAction,
        searchService
    });

    let firstRender = true;

    const router = createRouter({

        onChange(result) {

            const renderTask = shell.render(result, {
                focus: !firstRender
            });

            // Route modules are loaded asynchronously. Surface an import or
            // render failure without creating an unhandled promise rejection.
            renderTask.catch(error => {
                console.error("RELEAF route rendering failed.", error);
            });

            firstRender = false;
        }
    });

    initializeWelcome();

    router.start();
    initializeSharedAccounts();

    console.info(
        `RELEAF initialized with ${searchService.count} search entries.`
    );
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApp,
        { once: true }
    );

} else {

    initializeApp();
}
