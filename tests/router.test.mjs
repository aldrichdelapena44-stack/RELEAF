import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {

  ROUTES,
  DEFAULT_ROUTE,
  MENU_ACTIVITY,
  LEGACY_ACTIVITIES

} from "../js/config/routes.mjs";

import {

  createRouter,
  matchRoute,
  hrefFor

} from "../js/core/router.mjs";


const snapshot = JSON.parse(

  readFileSync(

    new URL(
      "../data/counts-snapshot.json",
      import.meta.url
    ),

    "utf8"

  )

);


test("Route registry preserves all Android Activities", () => {

  assert.equal(snapshot.manifest.length, 43);

  assert.equal(ROUTES.length, 40);

  assert.equal(LEGACY_ACTIVITIES.length, 2);

  const expected = snapshot.manifest

    .filter(
      entry => !entry.legacy &&
        entry.route !== null
    )

    .map(entry => [
      entry.name,
      entry.route
    ]);

  const actual = ROUTES.map(route => [
    route.activity,
    route.pattern
  ]);

  assert.deepEqual(actual, expected);

  const overlay = snapshot.manifest.find(
    entry => entry.name === MENU_ACTIVITY
  );

  assert.ok(overlay);
  assert.equal(overlay.route, null);
  assert.equal(overlay.legacy, false);

  assert.deepEqual(

    LEGACY_ACTIVITIES,

    snapshot.manifest
      .filter(entry => entry.legacy)
      .map(entry => entry.name)

  );

  assert.equal(

    new Set(
      ROUTES.map(route => route.pattern)
    ).size,

    ROUTES.length

  );

});


test("Every registered route can be generated and resolved", () => {

  for (const route of ROUTES) {

    const params = {};

    for (const segment of route.pattern.split("/")) {

      if (segment.startsWith(":")) {

        params[segment.slice(1)] = "sample_id";

      }
    }

    const href = hrefFor(
      route.activity,
      params
    );

    const result = matchRoute(href);

    assert.equal(
      result.kind,
      "route",
      route.activity
    );

    assert.equal(
      result.route.activity,
      route.activity
    );

    assert.deepEqual(
      result.params,
      params
    );
  }

});


test("Default route and query parameters resolve correctly", () => {

  for (const hash of ["", "#", "#/"]) {

    const result = matchRoute(hash);

    assert.equal(result.hash, DEFAULT_ROUTE);

    assert.equal(
      result.route.activity,
      "MainActivity"
    );
  }

  const result = matchRoute(
    "#/plantation/plants/eggplant?source=search"
  );

  assert.equal(
    result.route.activity,
    "PlantDetailActivity"
  );

  assert.equal(
    result.params.id,
    "eggplant"
  );

  assert.equal(
    result.query.get("source"),
    "search"
  );

});


test("Invalid routes and parameters are rejected", () => {

  const invalid = [

    "#/unknown",

    "#/gallery/videos/",

    "#/gallery/videos/a/b",

    "#/plantation/plants/%ZZ",

    "#/plantation/plants/%2F",

    "#/plantation/plants/..",

    "#/plantation/plants/%3Cscript%3E"

  ];

  for (const hash of invalid) {

    assert.equal(
      matchRoute(hash).kind,
      "not-found",
      hash
    );
  }

  assert.throws(

    () => hrefFor(
      "PlantDetailActivity"
    ),

    /Invalid route parameter/

  );

  assert.throws(

    () => hrefFor(
      "FaqDetailActivity"
    ),

    /Unknown Activity/

  );

});


test("Router handles navigation and lifecycle correctly", () => {

  const listeners = new Set();

  const browser = {

    location: {
      hash: ""
    },

    history: {

      state: null,

      replaceState(state, title, hash) {

        browser.location.hash = hash;

      }

    },

    addEventListener(type, listener) {

      assert.equal(type, "hashchange");

      listeners.add(listener);

    },

    removeEventListener(type, listener) {

      assert.equal(type, "hashchange");

      listeners.delete(listener);

    }

  };

  function emitHashChange() {

    for (const listener of listeners) {

      listener();

    }

  }

  const visited = [];

  const router = createRouter({

    browser,

    onChange(result) {

      visited.push(result.hash);

    }

  });

  router.start();

  router.start();

  assert.equal(listeners.size, 1);

  assert.deepEqual(visited, [
    "#/welcome"
  ]);

  router.navigate("#/home");

  emitHashChange();

  assert.deepEqual(visited, [

    "#/welcome",
    "#/home"

  ]);

  router.navigate(
    "#/waste",
    { replace: true }
  );

  assert.equal(
    router.getCurrent().route.activity,
    "WasteManagementActivity"
  );

  browser.location.hash = "#/welcome";

  emitHashChange();

  browser.location.hash = "#/unknown";

  emitHashChange();

  assert.deepEqual(visited, [

    "#/welcome",
    "#/home",
    "#/waste",
    "#/welcome",
    "#/unknown"

  ]);

  assert.equal(
    router.getCurrent().kind,
    "not-found"
  );

  router.stop();

  assert.equal(listeners.size, 0);

  browser.location.hash = "#/home";

  emitHashChange();

  assert.equal(visited.length, 5);

});
