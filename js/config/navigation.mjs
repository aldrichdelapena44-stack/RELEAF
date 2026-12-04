/**
 * RELEAF - Navigation Configuration
 */

export const BRAND_MARK = "img/branding/releaf_logo_mark.png";

export const BRAND_WORDMARK =
    "img/banners/releaf_logo_wordmark.png";

export const UI_ICONS = Object.freeze({
    home: "ic_home_24.svg",
    waste: "ic_recycling_24.svg",
    camera: "ic_camera_white_24.svg",
    plantation: "ic_plant_24.svg",
    pests: "ic_bug_24.svg",
    menu: "ic_menu_24.svg",
    close: "ic_close_24.svg",
    notifications: "ic_notifications_24.svg",
    search: "ic_search_18.svg"
});

function entry(activity, label, extra = {}) {
    return Object.freeze({ activity, label, ...extra });
}

function group(id, label, links) {
    return Object.freeze({
        id,
        label,
        links: Object.freeze(links)
    });
}

/* Preserve original navigation mappings */

export const PRIMARY_NAVIGATION = Object.freeze([
    entry("HomeActivity", "Home", { icon: UI_ICONS.home }),
    entry("WasteManagementActivity", "Waste", { icon: UI_ICONS.waste }),
    entry("CameraActivity", "Camera", { icon: UI_ICONS.camera }),
    entry("PlantationManagementActivity", "Plantation", { icon: UI_ICONS.plantation }),
    entry("PestControlActivity", "Pest", { icon: UI_ICONS.pests })
]);

export const MENU_LINKS = Object.freeze([
    entry("ProfileActivity", "Profile"),
    entry("FAQActivity", "FAQ"),
    entry("AboutActivity", "About Us"),
    entry("TermsActivity", "Terms and Conditions")
]);

export const FOOTER_LINKS = Object.freeze(
    MENU_LINKS.filter(item => item.activity !== "ProfileActivity")
);

/* Editorial header navigation */

export const TOP_NAVIGATION = Object.freeze([
    group("home", "Home", [
        entry("HomeActivity", "Home")
    ]),

    group("plants", "Plants", [
        entry("PlantationManagementActivity", "Plantation Management"),
        entry("PlantInformationActivity", "All Plants"),
        entry("RecommendedPlantsActivity", "Recommended Plants"),
        entry("PlantCareActivity", "Plant Care"),
    ]),

    group("pests", "Pests", [
        entry("PestControlActivity", "Pest Control"),
        entry("CommonPestsActivity", "Common Pests"),
        entry("PestIdentificationActivity", "Pest Identification"),
        entry("PestCharacteristicsActivity", "Pest Characteristics"),
        entry("PestCausesActivity", "Causes of Infestation"),
        entry("PestPreventionActivity", "Pest Prevention"),
        entry("PestTechniquesActivity", "Control Techniques")
    ]),

    group("waste-soil", "Waste & Soil", [
        entry("WasteManagementActivity", "Waste Management"),
        entry("WasteClassificationActivity", "Waste Classification"),
        entry("WasteSegregationActivity", "Waste Segregation"),
        entry("RecyclableMaterialsActivity", "Recyclable Materials"),
        entry("RecyclingConceptsActivity", "Recycling Concepts"),
        entry("RecyclingTipsActivity", "Recycling Tips"),
        entry("SoilRequirementsActivity", "Soil Requirements")
    ]),

    group("guides", "Guides & FAQ", [
        entry("FAQActivity", "Frequently Asked Questions"),
        entry("AboutActivity", "About RELEAF"),
        entry("TermsActivity", "Terms and Conditions"),
        entry("CameraActivity", "Camera"),
        entry("ImageActivity", "Photo Gallery"),
        entry("VideoActivity", "Video Gallery")
    ]),

    group("weather", "Weather", [
        entry("WeatherActivity", "Weather Dashboard")
    ])
]);

export const QUICK_NAVIGATION = Object.freeze([
    group("popular-plants", "Popular Plants", [
        entry("RecommendedPlantsActivity", "Recommended Plants"),
        entry("PlantInformationActivity", "Browse All Plants")
    ]),

    group("common-pests", "Common Pests", [
        entry("CommonPestsActivity", "Browse Common Pests"),
        entry("PestIdentificationActivity", "Identify Pests"),
        entry("PestPreventionActivity", "Pest Prevention")
    ])
]);

export const REMINDER_LINK = entry(
    "NotificationActivity", "Care Reminders"
);

export const FOOTER_EXPLORE_LINKS = Object.freeze([
    entry("PlantInformationActivity", "Explore Plants"),
    entry("CommonPestsActivity", "Common Pests"),
    entry("WasteManagementActivity", "Waste Management"),
    entry("SoilRequirementsActivity", "Soil Health"),
    entry("SeasonalPlantingGuideActivity", "Seasonal Guide")
]);


/* Existing active-navigation compatibility */

export function activeNavigationActivity(result) {
    if (result?.kind !== "route") return null;

    const path = result.route.pattern;

    if (path === "#/home") return "HomeActivity";
    if (path === "#/camera") return "CameraActivity";

    if (path === "#/waste" || path.startsWith("#/waste/")) {
        return "WasteManagementActivity";
    }

    if (path === "#/plantation" || path.startsWith("#/plantation/")) {
        return "PlantationManagementActivity";
    }

    if (path === "#/pests" || path.startsWith("#/pests/")) {
        return "PestControlActivity";
    }

    return null;
}

export function navigationCurrentValue(activity, result) {
    if (!activity || activeNavigationActivity(result) !== activity) {
        return null;
    }

    return result.route.activity === activity ? "page" : "location";
}

/* Editorial navigation grouping */

export function activeHeaderGroup(result) {
    if (result?.kind !== "route") return null;

    const path = result.route.pattern;

    if (path === "#/home") return "home";
    if (path === "#/weather") return "weather";

    if (
        path === "#/waste" ||
        path.startsWith("#/waste/") ||
        path === "#/plantation/soil" ||
        path.startsWith("#/plantation/soil/")
    ) {
        return "waste-soil";
    }

    if (path === "#/plantation" || path.startsWith("#/plantation/")) {
        return "plants";
    }

    if (path === "#/pests" || path.startsWith("#/pests/")) {
        return "pests";
    }

    if (
        ["#/faq", "#/about", "#/terms", "#/camera"].includes(path) ||
        path.startsWith("#/gallery/")
    ) {
        return "guides";
    }

    return null;
}
