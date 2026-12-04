/**
 * RELEAF
 * Shared DOM Utilities
 */

import { hrefFor } from "../core/router.mjs";


/**
 * Create a DOM element without interpreting user text as HTML.
 */

export function element(

  tag,

  {
    className = "",
    text,
    attrs = {}
  } = {}

) {

  const node = document.createElement(tag);

  if (className) {

    node.className = className;

  }

  if (text !== undefined) {

    node.textContent = String(text);

  }

  for (const [name, value] of Object.entries(attrs)) {

    if (value !== undefined && value !== null) {

      node.setAttribute(
        name,
        String(value)
      );

    }

  }

  return node;

}


/**
 * Create a link from an approved Activity route.
 */

export function routeLink(

  activity,

  label,

  {
    className = "",
    params = {}
  } = {}

) {

  return element("a", {

    className,

    text: label,

    attrs: {
      href: hrefFor(activity, params)
    }

  });

}


/**
 * Use an audited SVG icon as a monochrome mask.
 *
 * This changes only its browser presentation.
 * The original SVG file remains unchanged.
 */

export function createIcon(filename) {

  if (
    typeof filename !== "string" ||
    !/^ic_[a-z0-9_]+\.svg$/.test(filename)
  ) {

    throw new TypeError(
      "Invalid application icon filename."
    );

  }

  const icon = element("span", {

    className: "ui-icon",

    attrs: {
      "aria-hidden": "true"
    }

  });

  const url = new URL(
    `./img/icons/${filename}`,
    document.baseURI
  ).href;

  const mask = `url("${url}")`;

  icon.style.maskImage = mask;

  icon.style.webkitMaskImage = mask;

  return icon;

}


/**
 * Retrieve a required shell element.
 */

export function requireElement(root, selector) {

  const node = root.querySelector(selector);

  if (!node) {

    throw new Error(
      `Required RELEAF element missing: ${selector}`
    );

  }

  return node;

}
