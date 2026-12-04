/**
 * RELEAF
 * Official Application Route Registry
 *
 * Preserves the accepted Android Activity mapping.
 */

export const DEFAULT_ROUTE = "#/welcome";

export const MENU_ACTIVITY = "MenuActivity";

export const LEGACY_ACTIVITIES = Object.freeze([
  "FaqDetailActivity",
  "SeasonalPlantingActivity"
]);


/**
 * Route definitions:
 *
 * Android Activity
 * Website hash pattern
 * Page title
 * Feature milestone
 */

const definitions = [

  [
    "ProfileSetupActivity",
    "#/profile/setup",
    "Profile Setup",
    4
  ],

  [
    "ProfileActivity",
    "#/profile",
    "My Profile",
    4
  ],

  [
    "FAQActivity",
    "#/faq",
    "Frequently Asked Questions",
    9
  ],

  [
    "AboutActivity",
    "#/about",
    "About RELEAF",
    9
  ],

  [
    "TermsActivity",
    "#/terms",
    "Terms and Conditions",
    9
  ],

  [
    "CameraActivity",
    "#/camera",
    "Camera",
    10
  ],

  [
    "ImageActivity",
    "#/gallery/photos",
    "Photo Gallery",
    10
  ],

  [
    "VideoActivity",
    "#/gallery/videos",
    "Video Gallery",
    10
  ],

  [
    "ImageViewerActivity",
    "#/gallery/photos/:id",
    "Photo Viewer",
    10
  ],

  [
    "VideoViewerActivity",
    "#/gallery/videos/:id",
    "Video Viewer",
    10
  ],

  [
    "NotificationActivity",
    "#/notifications",
    "Notifications",
    11
  ],

  [
    "PestTechniquesActivity",
    "#/pests/techniques",
    "Pest Control Techniques",
    8
  ],

  [
    "PestDetailActivity",
    "#/pests/details/:id",
    "Pest Information",
    8
  ],

  [
    "PestPreventionActivity",
    "#/pests/prevention",
    "Pest Prevention",
    8
  ],

  [
    "PestCausesActivity",
    "#/pests/causes",
    "Causes of Pest Infestation",
    8
  ],

  [
    "PestCharacteristicsActivity",
    "#/pests/characteristics",
    "Pest Characteristics",
    8
  ],

  [
    "PestIdentificationActivity",
    "#/pests/identification",
    "Pest Identification",
    8
  ],

  [
    "CommonPestsActivity",
    "#/pests/common",
    "Common Pests",
    8
  ],

  [
    "PestControlActivity",
    "#/pests",
    "Pest Control",
    8
  ],

  [
    "SoilRequirementsActivity",
    "#/plantation/soil",
    "Soil Requirements",
    6
  ],

  [
    "SoilDetailActivity",
    "#/plantation/soil/:topic",
    "Soil Information",
    6
  ],

  [
    "PlantDetailActivity",
    "#/plantation/plants/:id",
    "Plant Information",
    6
  ],

  [
    "PlantCareDetailActivity",
    "#/plantation/care/:id",
    "Plant Care Guide",
    6
  ],

  [
    "SeasonDetailActivity",
    "#/plantation/seasons/:id",
    "Seasonal Planting Details",
    6
  ],

  [
    "PlantCareActivity",
    "#/plantation/care",
    "Plant Care",
    6
  ],

  [
    "PlantInformationActivity",
    "#/plantation/plants",
    "Plant Information",
    6
  ],

  [
    "RecommendedPlantsActivity",
    "#/plantation/recommended",
    "Recommended Plants",
    6
  ],

  [
    "SeasonalPlantingGuideActivity",
    "#/plantation/seasons",
    "Seasonal Planting Guide",
    6
  ],

  [
    "PlantationManagementActivity",
    "#/plantation",
    "Plantation Management",
    6
  ],

  [
    "RecyclingTipsActivity",
    "#/waste/recycling-tips",
    "Recycling Tips",
    5
  ],

  [
    "RecyclingConceptsActivity",
    "#/waste/recycling-concepts",
    "Recycling Concepts",
    5
  ],

  [
    "RecyclableMaterialsActivity",
    "#/waste/materials",
    "Recyclable Materials",
    5
  ],

  [
    "WasteSegregationActivity",
    "#/waste/segregation",
    "Waste Segregation",
    5
  ],

  [
    "BiodegradableActivity",
    "#/waste/classification/biodegradable",
    "Biodegradable Waste",
    5
  ],

  [
    "NonBiodegradableActivity",
    "#/waste/classification/non-biodegradable",
    "Non-Biodegradable Waste",
    5
  ],

  [
    "RecyclableActivity",
    "#/waste/classification/recyclable",
    "Recyclable Waste",
    5
  ],

  [
    "WasteClassificationActivity",
    "#/waste/classification",
    "Waste Classification",
    5
  ],

  [
    "WasteManagementActivity",
    "#/waste",
    "Waste Management",
    5
  ],

  [
    "HomeActivity",
    "#/home",
    "Home",
    4
  ],

  [
    "MainActivity",
    "#/welcome",
    "Welcome",
    4
  ]
];


/**
 * Public, immutable route registry.
 */

export const ROUTES = Object.freeze(

  definitions.map(
    ([activity, pattern, title, milestone]) =>
      Object.freeze({
        activity,
        pattern,
        title,
        milestone
      })
  )

);


/**
 * RELEAF web-only routes extend the Android-derived route registry without
 * changing the original Android Activity inventory.
 */
export const WEB_ROUTES = Object.freeze([
  Object.freeze({
    activity: "WeatherActivity",
    pattern: "#/weather",
    title: "Weather Intelligence",
    milestone: 12
  })
]);

export const ALL_ROUTES = Object.freeze([
  ...ROUTES,
  ...WEB_ROUTES
]);

/**
 * Retrieve a route using its Activity identifier.
 */
export function getRouteByActivity(activity) {
  return ALL_ROUTES.find(
    route => route.activity === activity
  ) ?? null;
}
