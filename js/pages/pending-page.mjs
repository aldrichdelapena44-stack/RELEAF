/**
 * RELEAF
 * Temporary Registered-Route Page
 *
 * Feature pages replace these states in their
 * respective implementation milestones.
 */

import {

  element,
  routeLink

} from "../utils/dom.mjs";

import {

  PRIMARY_NAVIGATION,
  activeNavigationActivity

} from "../config/navigation.mjs";


export function createPendingPage(result) {

  const valid = result.kind === "route";

  const section = element("section", {

    className: "page-state",

    attrs: {
      "aria-labelledby": "route-page-title"
    }

  });


  const badge = element("span", {

    className: "status-badge",

    text: valid

      ? `Milestone ${result.route.milestone} · Planned feature`

      : "Invalid route"

  });


  const heading = element("h1", {

    text: valid

      ? result.route.title

      : "Page not found",

    attrs: {

      id: "route-page-title",

      tabindex: "-1"

    }

  });


  const description = element("p", {

    text: valid

      ? "This screen is registered in the RELEAF navigation system. Its educational content and interactive features will be implemented in the indicated milestone."

      : "The requested page does not exist. Use the navigation menu or return to a registered RELEAF page."

  });


  const actions = element("div", {

    className: "page-state__actions"

  });


  const activeSection = activeNavigationActivity(
    result
  );

  const parent = PRIMARY_NAVIGATION.find(

    entry =>

      entry.activity === activeSection &&

      entry.activity !== result.route?.activity

  );


  if (parent) {

    actions.append(

      routeLink(

        parent.activity,

        `Back to ${parent.label}`,

        { className: "btn btn-primary" }

      )

    );

  } else if (
    result.route?.activity === "HomeActivity"
  ) {

    actions.append(

      routeLink(

        "MainActivity",

        "Return to Welcome",

        { className: "btn btn-primary" }

      )

    );

  } else {

    actions.append(

      routeLink(

        "HomeActivity",

        "Go to Home",

        { className: "btn btn-primary" }

      )

    );

  }


  if (
    result.route?.activity !== "HomeActivity"
  ) {

    actions.append(

      routeLink(

        "MainActivity",

        "Welcome Screen",

        { className: "btn btn-secondary" }

      )

    );

  }


  section.append(

    badge,
    heading,
    description,
    actions

  );

  return section;

}
