/**
 * RELEAF
 * Shared Navigation Configuration
 */

export const BRAND_MARK =
  "img/branding/releaf_logo_mark.png";


export const UI_ICONS = Object.freeze({

  home: "ic_home_24.svg",

  waste: "ic_recycling_24.svg",

  camera: "ic_camera_white_24.svg",

  plantation: "ic_plant_24.svg",

  pests: "ic_bug_24.svg",

  menu: "ic_menu_24.svg",

  close: "ic_close_24.svg",

  notifications: "ic_notifications_24.svg"

});


function freezeEntries(entries) {

  return Object.freeze(
    entries.map(entry => Object.freeze(entry))
  );

}


/**
 * Original Android primary navigation destinations.
 */

export const PRIMARY_NAVIGATION = freezeEntries([

  {
    activity: "HomeActivity",
    label: "Home",
    icon: UI_ICONS.home
  },

  {
    activity: "WasteManagementActivity",
    label: "Waste",
    icon: UI_ICONS.waste
  },

  {
    activity: "CameraActivity",
    label: "Camera",
    icon: UI_ICONS.camera
  },

  {
    activity: "PlantationManagementActivity",
    label: "Plantation",
    icon: UI_ICONS.plantation
  },

  {
    activity: "PestControlActivity",
    label: "Pest",
    icon: UI_ICONS.pests
  }

]);


/**
 * Original Android MenuActivity destinations.
 */

export const MENU_LINKS = freezeEntries([

  {
    activity: "ProfileActivity",
    label: "Profile"
  },

  {
    activity: "FAQActivity",
    label: "FAQ"
  },

  {
    activity: "AboutActivity",
    label: "About Us"
  },

  {
    activity: "TermsActivity",
    label: "Terms and Conditions"
  }

]);


export const FOOTER_LINKS = Object.freeze(

  MENU_LINKS.filter(
    entry => entry.activity !== "ProfileActivity"
  )

);


/**
 * Identify the top-level navigation section.
 */

export function activeNavigationActivity(result) {

  if (result?.kind !== "route") {
    return null;
  }

  const pattern = result.route.pattern;

  if (pattern === "#/home") {

    return "HomeActivity";

  }

  if (
    pattern === "#/waste" ||
    pattern.startsWith("#/waste/")
  ) {

    return "WasteManagementActivity";

  }

  if (pattern === "#/camera") {

    return "CameraActivity";

  }

  if (
    pattern === "#/plantation" ||
    pattern.startsWith("#/plantation/")
  ) {

    return "PlantationManagementActivity";

  }

  if (
    pattern === "#/pests" ||
    pattern.startsWith("#/pests/")
  ) {

    return "PestControlActivity";

  }

  return null;

}


/**
 * Use aria-current="page" for the exact destination.
 * Use aria-current="location" for its child pages.
 */

export function navigationCurrentValue(activity, result) {

  if (activeNavigationActivity(result) !== activity) {
    return null;
  }

  return result.route.activity === activity
    ? "page"
    : "location";

}
