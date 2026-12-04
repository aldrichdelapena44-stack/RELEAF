/**
 * RELEAF
 * Hash-based Application Router
 */

import {
  DEFAULT_ROUTE,
  ALL_ROUTES,
  getRouteByActivity
} from "../config/routes.mjs";


/**
 * Validate a route identifier.
 *
 * Record existence is checked separately by page services.
 */

export function isValidRouteIdentifier(value) {

  return (
    typeof value === "string" &&
    /^[A-Za-z0-9_-]{1,128}$/.test(value)
  );

}


/**
 * Convert a registered Activity into a website URL.
 */

export function hrefFor(activity, params = {}) {

  const route = getRouteByActivity(activity);

  if (!route) {

    throw new Error(
      `Unknown Activity: ${activity}`
    );
  }

  return route.pattern
    .split("/")
    .map(segment => {

      if (!segment.startsWith(":")) {
        return segment;
      }

      const key = segment.slice(1);

      const value = Object.hasOwn(params, key)
        ? params[key]
        : undefined;

      if (!isValidRouteIdentifier(value)) {

        throw new Error(
          `Invalid route parameter: ${key}`
        );
      }

      return encodeURIComponent(value);

    })
    .join("/");

}


/**
 * Resolve a browser hash against the official route registry.
 */

export function matchRoute(hash = "") {

  if (typeof hash !== "string") {

    return {
      kind: "not-found",
      hash: ""
    };
  }

  const canonical = (
    hash === "" ||
    hash === "#" ||
    hash === "#/"
  )
    ? DEFAULT_ROUTE
    : hash;

  const notFound = {
    kind: "not-found",
    hash: canonical
  };

  if (!canonical.startsWith("#/")) {
    return notFound;
  }


  // Separate path from optional query parameters.

  const queryIndex = canonical.indexOf("?");

  const path = queryIndex === -1
    ? canonical
    : canonical.slice(0, queryIndex);

  const queryString = queryIndex === -1
    ? ""
    : canonical.slice(queryIndex + 1);

  const actualSegments = path
    .slice(2)
    .split("/");

  if (actualSegments.some(segment => segment === "")) {
    return notFound;
  }


  // Compare against all registered routes.

  for (const route of ALL_ROUTES) {

    const expectedSegments = route.pattern
      .slice(2)
      .split("/");

    if (
      expectedSegments.length !==
      actualSegments.length
    ) {
      continue;
    }

    const params = {};

    let matches = true;

    for (
      let index = 0;
      index < expectedSegments.length;
      index++
    ) {

      const expected = expectedSegments[index];
      const actual = actualSegments[index];

      if (expected.startsWith(":")) {

        let decoded;

        try {

          decoded = decodeURIComponent(actual);

        } catch {

          matches = false;
          break;
        }

        if (!isValidRouteIdentifier(decoded)) {

          matches = false;
          break;
        }

        params[expected.slice(1)] = decoded;

      } else if (expected !== actual) {

        matches = false;
        break;
      }
    }

    if (matches) {

      return {
        kind: "route",
        hash: canonical,
        route,
        params,
        query: new URLSearchParams(queryString)
      };
    }
  }

  return notFound;

}


/**
 * Create the browser routing controller.
 *
 * Browser dependency injection enables independent tests.
 */

export function createRouter({

                               browser = globalThis.window,
                               onChange

                             } = {}) {

  if (!browser?.location || !browser?.history) {

    throw new Error(
      "A browser environment is required."
    );
  }

  if (typeof onChange !== "function") {

    throw new TypeError(
      "Router onChange must be a function."
    );
  }

  let running = false;

  let lastHash = null;


  function dispatch() {

    const currentHash = browser.location.hash || "";

    const result = matchRoute(currentHash);

    if (
      result.kind === "route" &&
      result.hash !== currentHash
    ) {

      browser.history.replaceState(
        browser.history.state,
        "",
        result.hash
      );
    }

    if (result.hash === lastHash) {
      return;
    }

    lastHash = result.hash;

    onChange(result);

  }


  function start() {

    if (running) {
      return;
    }

    running = true;

    browser.addEventListener(
      "hashchange",
      dispatch
    );

    dispatch();

  }


  function stop() {

    if (!running) {
      return;
    }

    browser.removeEventListener(
      "hashchange",
      dispatch
    );

    running = false;

    lastHash = null;

  }


  function navigate(hash, { replace = false } = {}) {

    if (!running) {

      throw new Error(
        "Router must be started before navigation."
      );
    }

    const result = matchRoute(hash);

    if (result.kind !== "route") {

      throw new Error(
        `Invalid navigation target: ${hash}`
      );
    }

    if (replace) {

      browser.history.replaceState(
        browser.history.state,
        "",
        result.hash
      );

    } else if (
      browser.location.hash !== result.hash
    ) {

      browser.location.hash = result.hash;
    }

    dispatch();

  }


  function getCurrent() {

    return matchRoute(
      browser.location.hash
    );

  }


  return Object.freeze({

    start,
    stop,
    navigate,
    getCurrent

  });

}
