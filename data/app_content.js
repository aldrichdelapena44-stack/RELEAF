// AUTO-GENERATED FROM ANDROID SOURCE.
// Do not edit manually.
// Source: java/com/example/releaf/MainActivity.java
// Source: java/com/example/releaf/activities/HomeActivity.java
// Source: java/com/example/releaf/activities/ProfileSetupActivity.java
// Source: java/com/example/releaf/activities/ProfileActivity.java
// Source: java/com/example/releaf/info/MenuActivity.java
// Source: java/com/example/releaf/waste/WasteManagementActivity.java
// Source: java/com/example/releaf/plantation/PlantationManagementActivity.java
// Source: java/com/example/releaf/pest/PestControlActivity.java
// Source: res/values/strings.xml

export const appContent = {
  "strings": {
    "app_name": "RELEAF",
    "releaf_logo_description": "RELEAF",
    "app_description": "Your Guide to Sustainable Living\nWaste · Plantation · Pest Control",
    "get_started": "GET STARTED",
    "home": "HOME",
    "waste_management": "Waste Management",
    "plantation_management": "Plantation Management",
    "pest_control": "Pest Control",
    "waste_classification": "Waste Classification",
    "waste_segregation": "Waste Segregation",
    "recyclable_materials": "Recyclable Materials Guide",
    "recycling_concepts": "Recycling Concepts and Practices",
    "recycling_tips": "Recycling Tips",
    "seasonal_planting": "Seasonal Planting Guide",
    "recommended_plants": "Recommended Plants for Different Season",
    "plant_information": "Plant Information and Descriptions",
    "plant_care": "Basic Plant-care Instructions",
    "soil_requirements": "Soil Requirements",
    "common_pests": "Common Plant Pest Information",
    "pest_identification": "Pest Identification Guide",
    "pest_characteristics": "Pest Characteristics and Descriptions",
    "pest_causes": "Causes of Pest Problems",
    "pest_prevention": "Pest Prevention Methods",
    "pest_techniques": "Basic Pest-control Techniques",
    "image": "IMAGE",
    "video": "VIDEO",
    "notification": "NOTIFICATIONS",
    "faq": "FAQ",
    "about_us": "About Us",
    "terms_conditions": "Terms and Conditions",
    "exit": "Exit",
    "cancel": "Cancel",
    "yes": "Yes",
    "no": "No",
    "exit_confirmation_title": "Exit and reset user data?",
    "exit_confirmation_message": "Yes permanently deletes the profile, harvest reminders, and photos and videos saved in RELEAF, then returns to Get Started. This cannot be undone. No keeps the data.",
    "exit_confirmation_yes": "Yes, reset",
    "exit_confirmation_no": "No, keep",
    "biodegradable": "BIODEGRADABLE",
    "non_biodegradable": "NON-BIODEGRADABLE",
    "recyclable": "RECYCLABLE",
    "notification_harvest_section_title": "HARVEST SCHEDULE",
    "notification_default_section_title": "GARDEN REMINDERS",
    "notification_mark_all_read": "Mark all as read",
    "notification_all_read": "All harvest reminders read",
    "notification_no_harvest_dates": "Set a planting date on a plant profile to see its expected harvest date here.",
    "notification_expected_harvest": "EXPECTED HARVEST",
    "notification_planted_on": "Planted on %1$s",
    "notification_date_unavailable": "Date unavailable",
    "notification_read_state": "Read notification.",
    "notification_unread_state": "Unread notification. Tap to mark as read.",
    "profile_clear_data_confirmation": "Permanently delete your RELEAF profile, saved planting dates and harvest reminders, captured photos and videos, and app preferences from this device? You will return to GET STARTED and need to set up your profile again. This action cannot be undone.",
    "profile_garden_activity_note": "Planted Plants shows plants with a saved planting date. Plants to Harvest shows plants whose estimated harvest date is today or earlier."
  },
  "plurals": {
    "plant_list_end": {
      "one": "End of list: %1$d plant",
      "other": "End of list: %1$d plants"
    },
    "pest_list_end": {
      "one": "End of list: %1$d pest",
      "other": "End of list: %1$d pests"
    }
  },
  "welcome": {
    "APP_DESCRIPTION_TEXT": "Your Guide to Sustainable Living\nWaste · Plantation · Pest Control",
    "KEYWORD_WASTE": "Waste",
    "KEYWORD_PLANTATION": "Plantation",
    "KEYWORD_PEST_CONTROL": "Pest Control"
  },
  "profileSetup": {
    "NAME_VALIDATION_PATTERN": "^[a-zA-Z\\s.'-]+$",
    "ERROR_EMPTY_NAME": "Please enter your name",
    "ERROR_INVALID_NAME": "Please enter a valid name",
    "HEADING_TEXT": "Welcome to RELEAF!",
    "DESCRIPTION_TEXT": "Let's personalize your learning journey. Your information is saved securely on your device only.",
    "INPUT_LABEL_TEXT": "What's your name?",
    "INPUT_HINT_TEXT": "e.g., Juan",
    "OFFLINE_INDICATOR_TEXT": "100% offline — Your data stays on your device only",
    "BUTTON_CONTINUE_TEXT": "CONTINUE",
    "BUTTON_SKIP_TEXT": "Skip for now"
  },
  "profile": {
    "DEFAULT_DISPLAY_NAME": "RELEAF User",
    "NAME_NOT_SET": "Not set",
    "SUBTITLE_TEXT": "Offline Profile",
    "CARD_TITLE_PERSONAL_INFO": "Personal Information",
    "CARD_TITLE_GARDEN_ACTIVITY": "Garden Activity",
    "FIELD_LABEL_NAME": "Name",
    "STAT_LABEL_PLANTED": "Planted Plants",
    "STAT_LABEL_HARVEST": "Plants to Harvest",
    "OFFLINE_MESSAGE": "All data stored locally on your device only",
    "OFFLINE_ICON": "🔒",
    "BUTTON_CLEAR_DATA": "Clear All Profile Data",
    "DIALOG_TITLE_CLEAR_DATA": "Clear All Profile Data",
    "DIALOG_BUTTON_CLEAR": "Clear All",
    "DIALOG_BUTTON_CANCEL": "Cancel"
  },
  "home": {
    "modules": [
      {
        "title": "Waste Management",
        "drawable": "home_waste_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/home_waste_icon.png"
        ],
        "image": "img/icons/home_waste_icon.png",
        "disposition": "copy-original-image",
        "description": "Waste classification, segregation,\nand recycling.",
        "androidActivity": "WasteManagementActivity",
        "route": "#/waste"
      },
      {
        "title": "Plantation Management",
        "drawable": "home_plant_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/home_plant_icon.png"
        ],
        "image": "img/icons/home_plant_icon.png",
        "disposition": "copy-original-image",
        "description": "Seasonal planting and plant care.",
        "androidActivity": "PlantationManagementActivity",
        "route": "#/plantation"
      },
      {
        "title": "Pest Control",
        "drawable": "home_pest_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/home_pest_icon.png"
        ],
        "image": "img/icons/home_pest_icon.png",
        "disposition": "copy-original-image",
        "description": "Pest identification, prevention,\nmanagement.",
        "androidActivity": "PestControlActivity",
        "route": "#/pests"
      }
    ],
    "mediaShortcuts": [
      {
        "title": "Photo",
        "drawable": "ic_photo_library_24",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable/ic_photo_library_24.xml"
        ],
        "image": "img/icons/ic_photo_library_24.svg",
        "disposition": "convert-vector-to-svg",
        "androidActivity": "ImageActivity",
        "route": "#/gallery/photos"
      },
      {
        "title": "Video",
        "drawable": "ic_play_20",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable/ic_play_20.xml"
        ],
        "image": "img/icons/ic_play_20.svg",
        "disposition": "convert-vector-to-svg",
        "androidActivity": "VideoActivity",
        "route": "#/gallery/videos"
      }
    ]
  },
  "menu": [
    {
      "title": "Profile",
      "androidActivity": "ProfileActivity",
      "route": "#/profile"
    },
    {
      "title": "FAQ",
      "androidActivity": "FAQActivity",
      "route": "#/faq"
    },
    {
      "title": "About Us",
      "androidActivity": "AboutActivity",
      "route": "#/about"
    },
    {
      "title": "Terms and Conditions",
      "androidActivity": "TermsActivity",
      "route": "#/terms"
    }
  ],
  "overviews": {
    "waste": [
      {
        "title": "Waste Classification",
        "drawable": "overview_waste_classification_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_waste_classification_icon.png"
        ],
        "image": "img/icons/overview_waste_classification_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "WasteClassificationActivity",
        "route": "#/waste/classification"
      },
      {
        "title": "Waste Segregation",
        "drawable": "overview_waste_segregation_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_waste_segregation_icon.png"
        ],
        "image": "img/icons/overview_waste_segregation_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "WasteSegregationActivity",
        "route": "#/waste/segregation"
      },
      {
        "title": "Recyclable Materials\nGuide",
        "drawable": "overview_recyclable_materials_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_recyclable_materials_icon.png"
        ],
        "image": "img/icons/overview_recyclable_materials_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "RecyclableMaterialsActivity",
        "route": "#/waste/materials"
      },
      {
        "title": "Recycling Concepts\nand Practices",
        "drawable": "overview_recycling_concepts_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_recycling_concepts_icon.png"
        ],
        "image": "img/icons/overview_recycling_concepts_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "RecyclingConceptsActivity",
        "route": "#/waste/recycling-concepts"
      },
      {
        "title": "Recycling Tips",
        "drawable": "overview_recycling_tips_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_recycling_tips_icon.png"
        ],
        "image": "img/icons/overview_recycling_tips_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "RecyclingTipsActivity",
        "route": "#/waste/recycling-tips"
      }
    ],
    "plantation": [
      {
        "title": "Seasonal Planting\nGuide",
        "drawable": "overview_seasonal_planting_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_seasonal_planting_icon.png"
        ],
        "image": "img/icons/overview_seasonal_planting_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "SeasonalPlantingGuideActivity",
        "route": "#/plantation/seasons"
      },
      {
        "title": "Recommended Plants\nfor Different Season",
        "drawable": "overview_recommended_plants_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_recommended_plants_icon.png"
        ],
        "image": "img/icons/overview_recommended_plants_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "RecommendedPlantsActivity",
        "route": "#/plantation/recommended"
      },
      {
        "title": "Plant Information and\nDescriptions",
        "drawable": "overview_plant_information_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_plant_information_icon.png"
        ],
        "image": "img/icons/overview_plant_information_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "PlantInformationActivity",
        "route": "#/plantation/plants"
      },
      {
        "title": "Basic Plant-care\nInstructions",
        "drawable": "overview_plant_care_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_plant_care_icon.png"
        ],
        "image": "img/icons/overview_plant_care_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "PlantCareActivity",
        "route": "#/plantation/care"
      },
      {
        "title": "Soil Requirements",
        "drawable": "overview_soil_requirements_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_soil_requirements_icon.png"
        ],
        "image": "img/icons/overview_soil_requirements_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "SoilRequirementsActivity",
        "route": "#/plantation/soil"
      }
    ],
    "pests": [
      {
        "title": "Common Plant Pest\nInformation",
        "drawable": "overview_common_pests_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_common_pests_icon.png"
        ],
        "image": "img/icons/overview_common_pests_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "CommonPestsActivity",
        "route": "#/pests/common"
      },
      {
        "title": "Pest Characteristics\nand Descriptions",
        "drawable": "overview_pest_characteristics_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_pest_characteristics_icon.png"
        ],
        "image": "img/icons/overview_pest_characteristics_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "PestCharacteristicsActivity",
        "route": "#/pests/characteristics"
      },
      {
        "title": "Causes of Pest\nProblems",
        "drawable": "overview_pest_causes_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_pest_causes_icon.png"
        ],
        "image": "img/icons/overview_pest_causes_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "PestCausesActivity",
        "route": "#/pests/causes"
      },
      {
        "title": "Pest Prevention\nMethods",
        "drawable": "overview_pest_prevention_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_pest_prevention_icon.png"
        ],
        "image": "img/icons/overview_pest_prevention_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "PestPreventionActivity",
        "route": "#/pests/prevention"
      },
      {
        "title": "Basic Pest-control\nTechniques",
        "drawable": "overview_pest_techniques_icon",
        "androidResourceType": "drawable",
        "androidResourceFiles": [
          "res/drawable-nodpi/overview_pest_techniques_icon.png"
        ],
        "image": "img/icons/overview_pest_techniques_icon.png",
        "disposition": "copy-original-image",
        "androidActivity": "PestTechniquesActivity",
        "route": "#/pests/techniques"
      }
    ]
  },
  "sourceTextInventory": [
    {
      "source": "java/com/example/releaf/activities/HomeActivity.java",
      "literals": [
        {
          "line": 102,
          "value": "Waste Management"
        },
        {
          "line": 102,
          "value": "Waste classification, segregation,\nand recycling."
        },
        {
          "line": 105,
          "value": "Plantation Management"
        },
        {
          "line": 105,
          "value": "Seasonal planting and plant care."
        },
        {
          "line": 108,
          "value": "Pest Control"
        },
        {
          "line": 108,
          "value": "Pest identification, prevention,\nmanagement."
        },
        {
          "line": 122,
          "value": "search_query"
        },
        {
          "line": 128,
          "value": "search_query"
        },
        {
          "line": 131,
          "value": "Home"
        },
        {
          "line": 173,
          "value": "Hello, "
        },
        {
          "line": 173,
          "value": "!"
        },
        {
          "line": 230,
          "value": "Open RELEAF menu"
        },
        {
          "line": 250,
          "value": "Notifications"
        },
        {
          "line": 267,
          "value": "sans-serif-medium"
        },
        {
          "line": 270,
          "value": "Search here"
        },
        {
          "line": 283,
          "value": "Search RELEAF topics"
        },
        {
          "line": 324,
          "value": "Photo"
        },
        {
          "line": 328,
          "value": "Video"
        },
        {
          "line": 340,
          "value": "Open "
        },
        {
          "line": 407,
          "value": "A Greener Tomorrow Starts with You"
        },
        {
          "line": 408,
          "value": "Protect Nature, Preserve Life"
        },
        {
          "line": 409,
          "value": "Healthy Plants, Healthier Living"
        },
        {
          "line": 410,
          "value": "Better Care for a Better Environment"
        },
        {
          "line": 420,
          "value": "RELEAF featured cards"
        },
        {
          "line": 459,
          "value": "What we offer"
        },
        {
          "line": 468,
          "value": "Tools and guides for a healthier environment."
        },
        {
          "line": 494,
          "value": ". "
        }
      ]
    },
    {
      "source": "java/com/example/releaf/activities/ProfileActivity.java",
      "literals": [
        {
          "line": 100,
          "value": "RELEAF User"
        },
        {
          "line": 103,
          "value": "Not set"
        },
        {
          "line": 106,
          "value": "Offline Profile"
        },
        {
          "line": 109,
          "value": "Personal Information"
        },
        {
          "line": 112,
          "value": "Garden Activity"
        },
        {
          "line": 115,
          "value": "Name"
        },
        {
          "line": 118,
          "value": "Planted Plants"
        },
        {
          "line": 121,
          "value": "Plants to Harvest"
        },
        {
          "line": 124,
          "value": "All data stored locally on your device only"
        },
        {
          "line": 127,
          "value": "🔒"
        },
        {
          "line": 130,
          "value": "Clear All Profile Data"
        },
        {
          "line": 133,
          "value": "Clear All Profile Data"
        },
        {
          "line": 136,
          "value": "Clear All"
        },
        {
          "line": 139,
          "value": "Cancel"
        },
        {
          "line": 190,
          "value": "PROFILE"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/activities/ProfileSetupActivity.java",
      "literals": [
        {
          "line": 101,
          "value": "^[a-zA-Z\\s.'-]+$"
        },
        {
          "line": 104,
          "value": "Please enter your name"
        },
        {
          "line": 107,
          "value": "Please enter a valid name"
        },
        {
          "line": 110,
          "value": "Welcome to RELEAF!"
        },
        {
          "line": 114,
          "value": "Let's personalize your learning journey. Your information is saved securely on your device only."
        },
        {
          "line": 117,
          "value": "What's your name?"
        },
        {
          "line": 120,
          "value": "e.g., Juan"
        },
        {
          "line": 126,
          "value": "100% offline — Your data stays on your device only"
        },
        {
          "line": 129,
          "value": "CONTINUE"
        },
        {
          "line": 132,
          "value": "Skip for now"
        },
        {
          "line": 264,
          "value": "PROFILE"
        },
        {
          "line": 390,
          "value": "✓"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/info/FAQActivity.java",
      "literals": [
        {
          "line": 50,
          "value": "FAQ"
        },
        {
          "line": 116,
          "value": "Expand answer"
        },
        {
          "line": 119,
          "value": "Collapse answer"
        },
        {
          "line": 122,
          "value": ". Collapse answer."
        },
        {
          "line": 125,
          "value": ". Expand answer."
        },
        {
          "line": 256,
          "value": ". "
        }
      ]
    },
    {
      "source": "java/com/example/releaf/info/MenuActivity.java",
      "literals": [
        {
          "line": 83,
          "value": "Close menu"
        },
        {
          "line": 108,
          "value": "Profile"
        },
        {
          "line": 109,
          "value": "FAQ"
        },
        {
          "line": 110,
          "value": "About Us"
        },
        {
          "line": 111,
          "value": "Terms and Conditions"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/info/MenuHelper.java",
      "literals": []
    },
    {
      "source": "java/com/example/releaf/info/TermsActivity.java",
      "literals": [
        {
          "line": 51,
          "value": "TERMS & CONDITIONS"
        },
        {
          "line": 97,
          "value": "Welcome to the Waste and Plantation Management Application. By using this "
        },
        {
          "line": 98,
          "value": "application, you agree to the following Terms and Conditions."
        },
        {
          "line": 102,
          "value": "Thank you for using the Waste and Plantation Management Application and for "
        },
        {
          "line": 103,
          "value": "supporting responsible environmental practices."
        },
        {
          "line": 229,
          "value": "1. Purpose of the Application"
        },
        {
          "line": 230,
          "value": "This application provides educational information and guides about waste "
        },
        {
          "line": 231,
          "value": "management and plantation management. It aims to help users learn proper waste "
        },
        {
          "line": 232,
          "value": "segregation, recycling, disposal, planting practices, and basic plant care."
        },
        {
          "line": 236,
          "value": "2. Educational Use"
        },
        {
          "line": 237,
          "value": "The information provided in this application is intended for educational and "
        },
        {
          "line": 238,
          "value": "informational purposes. Users are encouraged to consider their local "
        },
        {
          "line": 239,
          "value": "environmental conditions and applicable guidelines when applying the information."
        },
        {
          "line": 243,
          "value": "3. Waste Management"
        },
        {
          "line": 244,
          "value": "Users are encouraged to practice proper waste segregation, recycling, and "
        },
        {
          "line": 245,
          "value": "disposal. The application does not replace official waste-management rules or "
        },
        {
          "line": 246,
          "value": "regulations implemented by local authorities."
        },
        {
          "line": 250,
          "value": "4. Plantation Management"
        },
        {
          "line": 251,
          "value": "The application provides general information about planting, including suitable "
        },
        {
          "line": 252,
          "value": "planting periods, soil conditions, sunlight, watering, and basic plant care. "
        },
        {
          "line": 253,
          "value": "Results may vary depending on environmental conditions and location."
        },
        {
          "line": 257,
          "value": "5. User Responsibility"
        },
        {
          "line": 258,
          "value": "Users are responsible for properly applying the information provided by the "
        },
        {
          "line": 259,
          "value": "application. Appropriate safety precautions should always be observed when "
        },
        {
          "line": 260,
          "value": "handling waste, gardening tools, plants, or other materials."
        },
        {
          "line": 264,
          "value": "6. Accuracy of Information"
        },
        {
          "line": 265,
          "value": "We aim to provide reliable and useful information. However, environmental and "
        },
        {
          "line": 266,
          "value": "plantation conditions may vary. Therefore, we cannot guarantee that all "
        },
        {
          "line": 267,
          "value": "recommendations will produce the same results in every location or situation."
        },
        {
          "line": 271,
          "value": "7. Offline Access"
        },
        {
          "line": 272,
          "value": "The application may provide its educational resources without an internet "
        },
        {
          "line": 273,
          "value": "connection. Some information or features may only be updated when a newer "
        },
        {
          "line": 274,
          "value": "version of the application is installed."
        },
        {
          "line": 278,
          "value": "8. Changes to the Terms"
        },
        {
          "line": 279,
          "value": "These Terms and Conditions may be updated when necessary to improve the "
        },
        {
          "line": 280,
          "value": "application, its content, or its features."
        },
        {
          "line": 284,
          "value": "9. Acceptance of Terms"
        },
        {
          "line": 285,
          "value": "By using this application, you acknowledge that you have read, understood, and "
        },
        {
          "line": 286,
          "value": "agreed to these Terms and Conditions."
        }
      ]
    },
    {
      "source": "java/com/example/releaf/MainActivity.java",
      "literals": [
        {
          "line": 71,
          "value": "Your Guide to Sustainable Living\nWaste · Plantation · Pest Control"
        },
        {
          "line": 74,
          "value": "Waste"
        },
        {
          "line": 75,
          "value": "Plantation"
        },
        {
          "line": 76,
          "value": "Pest Control"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/CameraActivity.java",
      "literals": [
        {
          "line": 103,
          "value": ""
        },
        {
          "line": 106,
          "value": "CAMERA"
        },
        {
          "line": 118,
          "value": "CAPTURE WITH RELEAF"
        },
        {
          "line": 168,
          "value": "Take a photo or record a video. Your captured media will automatically appear in the Image or Video section."
        },
        {
          "line": 197,
          "value": "TAKE PHOTO"
        },
        {
          "line": 198,
          "value": "Capture a plant, pest, or garden condition."
        },
        {
          "line": 207,
          "value": "RECORD VIDEO"
        },
        {
          "line": 208,
          "value": "Record a short garden or plant-care video."
        },
        {
          "line": 423,
          "value": "ReLeaf media"
        },
        {
          "line": 473,
          "value": " >= ?"
        },
        {
          "line": 481,
          "value": " DESC"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/CaptureManager.java",
      "literals": [
        {
          "line": 26,
          "value": "releaf_captured_media"
        },
        {
          "line": 27,
          "value": "photos"
        },
        {
          "line": 28,
          "value": "videos"
        },
        {
          "line": 29,
          "value": "com.example.releaf.fileprovider"
        },
        {
          "line": 47,
          "value": "yyyyMMdd_HHmmss_SSS"
        },
        {
          "line": 48,
          "value": "ReLeaf_"
        },
        {
          "line": 48,
          "value": ".mp4"
        },
        {
          "line": 49,
          "value": "video/mp4"
        },
        {
          "line": 51,
          "value": "/ReLeaf"
        },
        {
          "line": 78,
          "value": "ReLeaf"
        },
        {
          "line": 82,
          "value": "yyyyMMdd_HHmmss_SSS"
        },
        {
          "line": 83,
          "value": "ReLeaf_"
        },
        {
          "line": 83,
          "value": ".mp4"
        },
        {
          "line": 83,
          "value": ".jpg"
        },
        {
          "line": 93,
          "value": "yyyyMMdd_HHmmss_SSS"
        },
        {
          "line": 94,
          "value": "ReLeaf_"
        },
        {
          "line": 94,
          "value": ".jpg"
        },
        {
          "line": 95,
          "value": "image/jpeg"
        },
        {
          "line": 98,
          "value": "/ReLeaf"
        },
        {
          "line": 118,
          "value": "CaptureManager"
        },
        {
          "line": 118,
          "value": "Failed to copy photo to gallery: "
        },
        {
          "line": 122,
          "value": "CaptureManager"
        },
        {
          "line": 122,
          "value": "Failed to save photo to gallery: "
        },
        {
          "line": 139,
          "value": "ReLeaf"
        },
        {
          "line": 143,
          "value": "yyyyMMdd_HHmmss_SSS"
        },
        {
          "line": 144,
          "value": "ReLeaf_"
        },
        {
          "line": 144,
          "value": ".mp4"
        },
        {
          "line": 148,
          "value": "Unable to open camera video"
        },
        {
          "line": 162,
          "value": "Camera returned an empty video"
        },
        {
          "line": 176,
          "value": "yes"
        },
        {
          "line": 177,
          "value": "Saved file has no playable video track"
        },
        {
          "line": 219,
          "value": "ReLeaf"
        },
        {
          "line": 261,
          "value": ""
        },
        {
          "line": 265,
          "value": "\\n"
        },
        {
          "line": 270,
          "value": "file"
        },
        {
          "line": 275,
          "value": "r"
        },
        {
          "line": 300,
          "value": "file"
        },
        {
          "line": 304,
          "value": "content"
        },
        {
          "line": 317,
          "value": "CaptureManager"
        },
        {
          "line": 317,
          "value": "Failed to delete media: "
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/ImageActivity.java",
      "literals": [
        {
          "line": 26,
          "value": "IMAGE"
        },
        {
          "line": 26,
          "value": "Media"
        },
        {
          "line": 30,
          "value": "MY CAPTURED PHOTOS"
        },
        {
          "line": 48,
          "value": "No photos captured yet. Use the CAMERA icon to add one."
        },
        {
          "line": 83,
          "value": "Captured photo"
        },
        {
          "line": 91,
          "value": "Delete photo"
        },
        {
          "line": 105,
          "value": "Captured photo"
        },
        {
          "line": 123,
          "value": "photo"
        },
        {
          "line": 131,
          "value": "Delete "
        },
        {
          "line": 131,
          "value": "?"
        },
        {
          "line": 132,
          "value": "This "
        },
        {
          "line": 132,
          "value": " will be permanently deleted."
        },
        {
          "line": 133,
          "value": "Delete"
        },
        {
          "line": 144,
          "value": " deleted"
        },
        {
          "line": 148,
          "value": "Failed to delete "
        },
        {
          "line": 152,
          "value": "Cancel"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/ImageViewerActivity.java",
      "literals": [
        {
          "line": 18,
          "value": "image_uri"
        },
        {
          "line": 40,
          "value": "Captured photo full screen"
        },
        {
          "line": 54,
          "value": "Close image viewer"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/MediaBaseActivity.java",
      "literals": [
        {
          "line": 18,
          "value": "Media"
        },
        {
          "line": 33,
          "value": "sans-serif"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/NotificationActivity.java",
      "literals": [
        {
          "line": 44,
          "value": "NOTIFICATIONS"
        },
        {
          "line": 44,
          "value": "Media"
        },
        {
          "line": 56,
          "value": "🌱 Plant care reminder"
        },
        {
          "line": 57,
          "value": "Check soil moisture before watering your plants."
        },
        {
          "line": 58,
          "value": "♻ Waste reminder"
        },
        {
          "line": 59,
          "value": "Separate biodegradable, recyclable, and non-biodegradable waste."
        },
        {
          "line": 60,
          "value": "🐛 Pest check"
        },
        {
          "line": 61,
          "value": "Inspect leaves and stems regularly for signs of common pests."
        },
        {
          "line": 239,
          "value": ""
        },
        {
          "line": 250,
          "value": ""
        },
        {
          "line": 255,
          "value": ""
        },
        {
          "line": 284,
          "value": ". "
        },
        {
          "line": 285,
          "value": " "
        },
        {
          "line": 286,
          "value": ". "
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/VideoActivity.java",
      "literals": [
        {
          "line": 25,
          "value": "VIDEO"
        },
        {
          "line": 25,
          "value": "Media"
        },
        {
          "line": 29,
          "value": "MY CAPTURED VIDEOS"
        },
        {
          "line": 47,
          "value": "No videos captured yet. Use the CAMERA icon to add one."
        },
        {
          "line": 65,
          "value": "content"
        },
        {
          "line": 68,
          "value": "file"
        },
        {
          "line": 94,
          "value": "VideoActivity"
        },
        {
          "line": 94,
          "value": "Failed to load video thumbnail: "
        },
        {
          "line": 98,
          "value": "VideoActivity"
        },
        {
          "line": 98,
          "value": "Error getting video thumbnail: "
        },
        {
          "line": 117,
          "value": "Recorded video preview"
        },
        {
          "line": 141,
          "value": "Delete video"
        },
        {
          "line": 155,
          "value": "Recorded video"
        },
        {
          "line": 166,
          "value": "Tap to play"
        },
        {
          "line": 182,
          "value": "video"
        },
        {
          "line": 190,
          "value": "Delete "
        },
        {
          "line": 190,
          "value": "?"
        },
        {
          "line": 191,
          "value": "This "
        },
        {
          "line": 191,
          "value": " will be permanently deleted."
        },
        {
          "line": 192,
          "value": "Delete"
        },
        {
          "line": 203,
          "value": " deleted"
        },
        {
          "line": 207,
          "value": "Failed to delete "
        },
        {
          "line": 211,
          "value": "Cancel"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/media/VideoViewerActivity.java",
      "literals": [
        {
          "line": 29,
          "value": "video_uri"
        },
        {
          "line": 43,
          "value": "No video URI provided"
        },
        {
          "line": 49,
          "value": "VideoViewerActivity"
        },
        {
          "line": 49,
          "value": "Video URI: "
        },
        {
          "line": 50,
          "value": "VideoViewerActivity"
        },
        {
          "line": 50,
          "value": "URI scheme: "
        },
        {
          "line": 53,
          "value": "file"
        },
        {
          "line": 55,
          "value": "VideoViewerActivity"
        },
        {
          "line": 55,
          "value": "File path: "
        },
        {
          "line": 56,
          "value": "VideoViewerActivity"
        },
        {
          "line": 56,
          "value": "File exists: "
        },
        {
          "line": 57,
          "value": "VideoViewerActivity"
        },
        {
          "line": 57,
          "value": "File size: "
        },
        {
          "line": 57,
          "value": " bytes"
        },
        {
          "line": 60,
          "value": "Video file not found"
        },
        {
          "line": 66,
          "value": "Video file is empty (0 bytes)"
        },
        {
          "line": 102,
          "value": "Close video viewer"
        },
        {
          "line": 118,
          "value": "VideoViewerActivity"
        },
        {
          "line": 118,
          "value": "Initializing ExoPlayer..."
        },
        {
          "line": 130,
          "value": "VideoViewerActivity"
        },
        {
          "line": 130,
          "value": "Playback state changed: "
        },
        {
          "line": 134,
          "value": "VideoViewerActivity"
        },
        {
          "line": 134,
          "value": "Player is IDLE"
        },
        {
          "line": 137,
          "value": "VideoViewerActivity"
        },
        {
          "line": 137,
          "value": "Player is BUFFERING"
        },
        {
          "line": 141,
          "value": "VideoViewerActivity"
        },
        {
          "line": 141,
          "value": "Player is READY - video can play!"
        },
        {
          "line": 145,
          "value": "VideoViewerActivity"
        },
        {
          "line": 145,
          "value": "Playback ENDED"
        },
        {
          "line": 153,
          "value": "VideoViewerActivity"
        },
        {
          "line": 153,
          "value": "Is playing: "
        },
        {
          "line": 167,
          "value": "VideoViewerActivity"
        },
        {
          "line": 167,
          "value": "ExoPlayer error: "
        },
        {
          "line": 170,
          "value": "Cannot play video: "
        },
        {
          "line": 177,
          "value": "File access error."
        },
        {
          "line": 181,
          "value": "Video file is corrupted or malformed."
        },
        {
          "line": 185,
          "value": "Video codec not supported or decoding failed."
        },
        {
          "line": 189,
          "value": "Audio playback error (video may still play)."
        },
        {
          "line": 209,
          "value": "VideoViewerActivity"
        },
        {
          "line": 209,
          "value": "ExoPlayer prepared with URI: "
        },
        {
          "line": 214,
          "value": "VideoViewerActivity"
        },
        {
          "line": 214,
          "value": "Releasing ExoPlayer"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/CommonPestsActivity.java",
      "literals": [
        {
          "line": 25,
          "value": "COMMON PLANT PEST"
        },
        {
          "line": 27,
          "value": "Explore common pests that may affect garden plants."
        },
        {
          "line": 35,
          "value": "#D4E8D6"
        },
        {
          "line": 37,
          "value": "#2E7D32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/PestCausesActivity.java",
      "literals": [
        {
          "line": 11,
          "value": "Poor Plant Health and Stress"
        },
        {
          "line": 12,
          "value": "Improper Watering Practices"
        },
        {
          "line": 13,
          "value": "Overcrowding and Poor Air Circulation"
        },
        {
          "line": 14,
          "value": "Unclean Garden Environment"
        },
        {
          "line": 15,
          "value": "Nutrient Imbalances"
        },
        {
          "line": 16,
          "value": "Wrong Plant Selection"
        },
        {
          "line": 17,
          "value": "Environmental Stress Factors"
        },
        {
          "line": 18,
          "value": "Lack of Regular Monitoring"
        },
        {
          "line": 22,
          "value": "Weak, stressed, or unhealthy plants are more susceptible to pest attacks. Plants suffering from disease, poor nutrition, or physical damage emit chemical signals that attract pests. Maintaining overall plant health is the first line of defense against infestation."
        },
        {
          "line": 23,
          "value": "Both overwatering and underwatering create conditions favorable for pests. Overwatering leads to root rot and fungal growth which attracts pests, while underwatered plants become weak and vulnerable. Consistent, appropriate watering schedules help plants resist pest damage."
        },
        {
          "line": 24,
          "value": "Plants grown too close together restrict airflow and create humid microclimates that pests prefer. Poor air circulation also prevents foliage from drying properly, creating ideal breeding conditions for many pest species. Proper spacing allows better pest management and healthier growth."
        },
        {
          "line": 25,
          "value": "Weeds, fallen leaves, dead plant material, and garden debris provide shelter and breeding grounds for pests. These areas also harbor pest eggs and larvae that can emerge to infest healthy plants. Regular garden cleanup significantly reduces pest populations and hiding places."
        },
        {
          "line": 26,
          "value": "Excess nitrogen promotes soft, succulent growth that attracts sap-feeding pests like aphids and whiteflies. Deficiencies in essential nutrients weaken plants and reduce their natural pest resistance. Balanced fertilization supports stronger plants that better withstand pest pressure."
        },
        {
          "line": 27,
          "value": "Growing plants unsuited to local climate or soil conditions results in stressed plants that are pest magnets. Non-native species may lack natural defenses against local pest populations. Choosing appropriate, adapted varieties reduces pest susceptibility and management needs."
        },
        {
          "line": 28,
          "value": "Extreme temperatures, drought, excessive sunlight, or other environmental stressors weaken plants and make them vulnerable to pest attacks. Plants under environmental stress cannot properly defend themselves or recover from pest damage. Providing suitable growing conditions is essential for pest resistance."
        },
        {
          "line": 29,
          "value": "Failure to regularly inspect plants allows small pest populations to grow into major infestations. Early detection is critical for effective pest management. Routine monitoring of leaf undersides, stems, and new growth helps identify problems before they become severe."
        },
        {
          "line": 35,
          "value": "Causes of Pest Problems"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/PestCharacteristicsActivity.java",
      "literals": [
        {
          "line": 24,
          "value": "PEST CHARACTERISTICS\nAND DESCRIPTIONS"
        },
        {
          "line": 26,
          "value": "Review key traits to support pest identification."
        },
        {
          "line": 34,
          "value": "#D4E8D6"
        },
        {
          "line": 36,
          "value": "#2E7D32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/PestControlActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "Pest Control"
        },
        {
          "line": 15,
          "value": "Common Plant Pest\nInformation"
        },
        {
          "line": 17,
          "value": "Pest Characteristics\nand Descriptions"
        },
        {
          "line": 19,
          "value": "Causes of Pest\nProblems"
        },
        {
          "line": 21,
          "value": "Pest Prevention\nMethods"
        },
        {
          "line": 23,
          "value": "Basic Pest-control\nTechniques"
        },
        {
          "line": 25,
          "value": "Pest"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/PestDetailActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "pest_id"
        },
        {
          "line": 15,
          "value": "show_characteristics"
        },
        {
          "line": 28,
          "value": "PEST CHARACTERISTICS AND\nDESCRIPTIONS"
        },
        {
          "line": 29,
          "value": "COMMON PLANT PEST"
        },
        {
          "line": 32,
          "value": "Learn about common pests that may affect plants and crops."
        },
        {
          "line": 59,
          "value": "Description"
        },
        {
          "line": 60,
          "value": "Characteristics"
        },
        {
          "line": 60,
          "value": "Affects: "
        },
        {
          "line": 60,
          "value": "\nMain problem: "
        },
        {
          "line": 61,
          "value": "How to Identify"
        },
        {
          "line": 64,
          "value": "Meaning"
        },
        {
          "line": 67,
          "value": "Scientific Name"
        },
        {
          "line": 68,
          "value": "Classification"
        },
        {
          "line": 69,
          "value": "Effects"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/PestIdentificationActivity.java",
      "literals": []
    },
    {
      "source": "java/com/example/releaf/pest/PestPreventionActivity.java",
      "literals": [
        {
          "line": 12,
          "value": "Regular Plant Inspection"
        },
        {
          "line": 13,
          "value": "Proper Watering Techniques"
        },
        {
          "line": 14,
          "value": "Maintain Adequate Plant Spacing"
        },
        {
          "line": 15,
          "value": "Remove Damaged Plant Material"
        },
        {
          "line": 16,
          "value": "Keep Garden Areas Clean"
        },
        {
          "line": 17,
          "value": "Use Healthy Soil and Compost"
        },
        {
          "line": 18,
          "value": "Practice Crop Rotation"
        },
        {
          "line": 19,
          "value": "Encourage Beneficial Insects"
        },
        {
          "line": 20,
          "value": "Apply Mulch Properly"
        },
        {
          "line": 21,
          "value": "Select Resistant Plant Varieties"
        },
        {
          "line": 22,
          "value": "Monitor Environmental Conditions"
        },
        {
          "line": 23,
          "value": "Sanitize Garden Tools"
        },
        {
          "line": 27,
          "value": "Inspect plants at least twice weekly, checking both upper and lower leaf surfaces, stems, and new growth. Look for discoloration, holes, sticky residue, webbing, or visible pests. Early detection allows for immediate action before populations explode. Use a magnifying glass for small pests like spider mites or thrips."
        },
        {
          "line": 28,
          "value": "Water plants early in the morning to allow foliage to dry during the day. Avoid overhead watering when possible; instead use drip irrigation or water at the soil level. Ensure proper drainage to prevent waterlogged soil. Adjust watering frequency based on weather, plant type, and soil moisture levels."
        },
        {
          "line": 29,
          "value": "Follow recommended spacing guidelines for each plant species. Proper spacing improves air circulation, reduces humidity around plants, and makes it harder for pests to move between plants. Adequate spacing also ensures each plant receives sufficient light and nutrients for strong, pest-resistant growth."
        },
        {
          "line": 30,
          "value": "Promptly remove and dispose of infected leaves, stems, or entire plants showing severe pest damage. Do not compost diseased material as this can spread pests. Prune dead or dying plant parts regularly. Clean pruning tools between cuts to avoid spreading infestations."
        },
        {
          "line": 31,
          "value": "Remove weeds regularly as they compete with crops and harbor pests. Clear fallen leaves, plant debris, and organic matter that provide pest hiding places. Keep the area around plants free of clutter. Maintain clean pathways and borders to reduce pest movement into growing areas."
        },
        {
          "line": 32,
          "value": "Use well-composted organic matter and ensure soil has proper drainage and structure. Healthy soil supports beneficial microorganisms that help plants resist disease and pests. Test soil regularly and amend as needed. Avoid over-fertilization which can promote pest-attractive soft growth."
        },
        {
          "line": 33,
          "value": "Rotate plant families to different locations each season to break pest life cycles. Many pests are crop-specific and overwinter in soil near their host plants. Rotation confuses pests and reduces buildup of pest populations. Plan rotations on at least a 3-year cycle for best results."
        },
        {
          "line": 34,
          "value": "Plant flowers and herbs that attract natural predators like ladybugs, lacewings, parasitic wasps, and predatory beetles. Avoid broad-spectrum pesticides that kill beneficial insects. Provide water sources and shelter for beneficial species. Learn to identify helpful insects and protect them."
        },
        {
          "line": 35,
          "value": "Apply 2-3 inches of organic mulch around plants while keeping it away from stems. Mulch suppresses weeds, regulates soil temperature and moisture, and provides habitat for ground beetles and other beneficial organisms that prey on pest insects and their eggs."
        },
        {
          "line": 36,
          "value": "Choose plant varieties bred or selected for pest and disease resistance. Native plants are often more resistant to local pests. Check plant labels and descriptions for resistance traits. Resistant varieties may still need monitoring but require less intensive pest management."
        },
        {
          "line": 37,
          "value": "Track temperature, humidity, and rainfall patterns as these affect pest activity. Many pests thrive in specific conditions. Use this knowledge to time preventive actions. Protect plants during periods of environmental stress when they are most vulnerable to pest attack."
        },
        {
          "line": 38,
          "value": "Clean and disinfect pruning shears, shovels, and other tools regularly. Use a 10% bleach solution or rubbing alcohol between plants. Dirty tools can transfer pest eggs, diseases, and pathogens from infected to healthy plants. Store tools properly to prevent rust and maintain effectiveness."
        },
        {
          "line": 44,
          "value": "Pest Prevention Methods"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/pest/PestTechniquesActivity.java",
      "literals": [
        {
          "line": 12,
          "value": "Water Spray Method"
        },
        {
          "line": 13,
          "value": "Neem Oil Application"
        },
        {
          "line": 14,
          "value": "Insecticidal Soap Treatment"
        },
        {
          "line": 15,
          "value": "Hand-Picking Pests"
        },
        {
          "line": 16,
          "value": "Diatomaceous Earth"
        },
        {
          "line": 17,
          "value": "Beneficial Nematodes"
        },
        {
          "line": 18,
          "value": "Biological Control Agents"
        },
        {
          "line": 19,
          "value": "Companion Planting"
        },
        {
          "line": 20,
          "value": "Physical Barriers and Traps"
        },
        {
          "line": 21,
          "value": "Horticultural Oils"
        },
        {
          "line": 22,
          "value": "Bacillus Thuringiensis (Bt)"
        },
        {
          "line": 23,
          "value": "Proper Cultural Practices"
        },
        {
          "line": 27,
          "value": "Use a strong stream of water from a hose to physically remove soft-bodied pests like aphids, whiteflies, spider mites, and thrips from plant surfaces. Target the undersides of leaves where pests congregate. Repeat every 2-3 days for 2 weeks. Most effective on sturdy plants. Avoid excessive pressure that could damage delicate foliage."
        },
        {
          "line": 28,
          "value": "Neem oil is a botanical insecticide that disrupts pest feeding, growth, and reproduction. Mix according to label directions and spray thoroughly on all plant surfaces. Effective against aphids, whiteflies, mealybugs, and many other pests. Apply in early morning or evening to avoid leaf burn. Repeat every 7-14 days as needed."
        },
        {
          "line": 29,
          "value": "Insecticidal soaps contain fatty acids that penetrate and disrupt the cell membranes of soft-bodied insects. Mix with water as directed and spray directly on pests. Effective against aphids, mites, whiteflies, and mealybugs. Ensure complete coverage. Rinse off after 2-3 hours if plants are sensitive. Repeat applications weekly."
        },
        {
          "line": 30,
          "value": "For larger pests like caterpillars, beetles, and slugs, manual removal is effective and chemical-free. Inspect plants daily and remove visible pests by hand, dropping them into soapy water. Wear gloves if needed. Check undersides of leaves and soil surface. Most effective for small gardens or potted plants."
        },
        {
          "line": 31,
          "value": "Food-grade diatomaceous earth is a powder made from fossilized algae that damages the protective coating of insects, causing dehydration. Dust lightly on plant foliage and around the base of plants. Effective against crawling insects, slugs, and snails. Reapply after rain or heavy dew. Wear a mask during application."
        },
        {
          "line": 32,
          "value": "Beneficial nematodes are microscopic worms that parasitize soil-dwelling pest larvae including grubs, root weevils, and fungus gnat larvae. Mix with water and apply to moist soil according to package directions. Best applied in early morning or evening. Requires consistent soil moisture for establishment."
        },
        {
          "line": 33,
          "value": "Introduce or encourage natural predators like ladybugs for aphids, lacewings for various soft-bodied pests, and parasitic wasps for caterpillars. Purchase from reputable suppliers and release according to instructions. Provide habitat and avoid pesticides that harm beneficials. Effective as part of integrated pest management."
        },
        {
          "line": 34,
          "value": "Plant pest-repelling species near susceptible crops. Marigolds deter aphids and whiteflies. Basil repels thrips and mosquitoes. Garlic and onions discourage many pests. Nasturtiums attract aphids away from other plants. Research compatible combinations for specific pest problems and growing conditions."
        },
        {
          "line": 35,
          "value": "Use row covers to exclude flying pests from crops. Install copper tape around pots to deter slugs and snails. Set up yellow sticky traps for whiteflies and fungus gnats. Use cutworm collars around seedling stems. Create beer traps for slugs. Physical controls are safe, non-toxic, and can be very effective."
        },
        {
          "line": 36,
          "value": "Horticultural oils smother pest eggs, larvae, and adults by coating their bodies and blocking breathing pores. Dormant oils applied in winter kill overwintering pests. Summer oils are lighter and can be used on actively growing plants. Follow dilution rates carefully. Apply in cool weather to avoid plant damage."
        },
        {
          "line": 37,
          "value": "Bt is a naturally occurring soil bacterium that produces proteins toxic to certain insect larvae, particularly caterpillars. It is safe for humans, pets, and beneficial insects. Mix with water and spray on plant foliage where caterpillars are feeding. Most effective on young larvae. Repeat applications as needed since Bt breaks down quickly in sunlight."
        },
        {
          "line": 38,
          "value": "Strong, healthy plants naturally resist pest damage better than stressed plants. Provide appropriate sunlight, water, nutrients, and growing conditions for each species. Avoid over-fertilizing with nitrogen which promotes soft, pest-attractive growth. Remove plant debris promptly. Maintain good garden hygiene. Healthy cultural practices are the foundation of effective pest management."
        },
        {
          "line": 44,
          "value": "Pest Control Techniques"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/PlantationManagementActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "Plantation Management"
        },
        {
          "line": 15,
          "value": "Seasonal Planting\nGuide"
        },
        {
          "line": 17,
          "value": "Recommended Plants\nfor Different Season"
        },
        {
          "line": 19,
          "value": "Plant Information and\nDescriptions"
        },
        {
          "line": 21,
          "value": "Basic Plant-care\nInstructions"
        },
        {
          "line": 23,
          "value": "Soil Requirements"
        },
        {
          "line": 25,
          "value": "Plantation"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/PlantCareActivity.java",
      "literals": [
        {
          "line": 26,
          "value": "BASIC PLANT CARE\nINSTRUCTIONS"
        },
        {
          "line": 28,
          "value": "Explore practical care guidance for healthy plants."
        },
        {
          "line": 36,
          "value": "#D4E8D6"
        },
        {
          "line": 38,
          "value": "#2E7D32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/PlantCareDetailActivity.java",
      "literals": [
        {
          "line": 21,
          "value": "BASIC PLANT CARE\nINSTRUCTIONS"
        },
        {
          "line": 35,
          "value": "Plant Care"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/PlantDetailActivity.java",
      "literals": [
        {
          "line": 23,
          "value": "plant_id"
        },
        {
          "line": 36,
          "value": "PLANT INFORMATION AND\nDESCRIPTIONS"
        },
        {
          "line": 49,
          "value": "Plant Care"
        },
        {
          "line": 50,
          "value": "Sunlight"
        },
        {
          "line": 51,
          "value": "Watering"
        },
        {
          "line": 52,
          "value": "Soil"
        },
        {
          "line": 53,
          "value": "Planting Period"
        },
        {
          "line": 86,
          "value": "Garden reminders"
        },
        {
          "line": 92,
          "value": "Track your planting date and receive harvest notifications based on actual growth periods."
        },
        {
          "line": 101,
          "value": "Estimated harvest check: about "
        },
        {
          "line": 101,
          "value": " days after planting"
        },
        {
          "line": 109,
          "value": "START REMINDERS FOR "
        },
        {
          "line": 163,
          "value": "Reminder set! You'll be notified to harvest on "
        },
        {
          "line": 164,
          "value": " ("
        },
        {
          "line": 164,
          "value": " days from planting date)"
        },
        {
          "line": 172,
          "value": "Select Planting Date"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/PlantInformationActivity.java",
      "literals": [
        {
          "line": 24,
          "value": "PLANT INFORMATION AND\nDESCRIPTIONS"
        },
        {
          "line": 26,
          "value": "Explore plant profiles and essential growing details."
        },
        {
          "line": 34,
          "value": "#D4E8D6"
        },
        {
          "line": 36,
          "value": "#2E7D32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/RecommendedPlantsActivity.java",
      "literals": [
        {
          "line": 25,
          "value": "COOL SEASON"
        },
        {
          "line": 25,
          "value": "cool"
        },
        {
          "line": 25,
          "value": "lettuce"
        },
        {
          "line": 25,
          "value": "broccoli"
        },
        {
          "line": 25,
          "value": "radish"
        },
        {
          "line": 25,
          "value": "cabbage"
        },
        {
          "line": 25,
          "value": "carrot"
        },
        {
          "line": 26,
          "value": "chinese_cabbage"
        },
        {
          "line": 26,
          "value": "cauliflower"
        },
        {
          "line": 26,
          "value": "celery"
        },
        {
          "line": 26,
          "value": "snow_pea"
        },
        {
          "line": 26,
          "value": "potato"
        },
        {
          "line": 27,
          "value": "RAINY SEASON"
        },
        {
          "line": 27,
          "value": "rainy"
        },
        {
          "line": 27,
          "value": "squash"
        },
        {
          "line": 27,
          "value": "cucumber"
        },
        {
          "line": 27,
          "value": "kangkong"
        },
        {
          "line": 27,
          "value": "rice"
        },
        {
          "line": 27,
          "value": "corn"
        },
        {
          "line": 28,
          "value": "alugbati"
        },
        {
          "line": 28,
          "value": "bottle_gourd"
        },
        {
          "line": 28,
          "value": "ridge_gourd"
        },
        {
          "line": 28,
          "value": "sweet_potato"
        },
        {
          "line": 28,
          "value": "taro"
        },
        {
          "line": 29,
          "value": "DRY SEASON"
        },
        {
          "line": 29,
          "value": "dry"
        },
        {
          "line": 29,
          "value": "eggplant"
        },
        {
          "line": 29,
          "value": "tomato"
        },
        {
          "line": 29,
          "value": "string_beans"
        },
        {
          "line": 29,
          "value": "okra"
        },
        {
          "line": 29,
          "value": "pechay"
        },
        {
          "line": 30,
          "value": "chili_pepper"
        },
        {
          "line": 30,
          "value": "bell_pepper"
        },
        {
          "line": 30,
          "value": "bitter_gourd"
        },
        {
          "line": 30,
          "value": "lettuce"
        },
        {
          "line": 30,
          "value": "peanut"
        },
        {
          "line": 37,
          "value": "RECOMMENDED PLANTS\nFOR DIFFERENT SEASON"
        },
        {
          "line": 119,
          "value": "rainy"
        },
        {
          "line": 120,
          "value": "cool"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/SeasonalPlantingGuideActivity.java",
      "literals": [
        {
          "line": 9,
          "value": "SEASONAL PLANTING GUIDE"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/SeasonDetailActivity.java",
      "literals": [
        {
          "line": 15,
          "value": "season_id"
        },
        {
          "line": 21,
          "value": "SEASONAL PLANTING GUIDE"
        },
        {
          "line": 34,
          "value": "Recommended Crops"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/SeasonPickerBaseActivity.java",
      "literals": [
        {
          "line": 51,
          "value": "rainy"
        },
        {
          "line": 52,
          "value": "cool"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/SoilDetailActivity.java",
      "literals": [
        {
          "line": 11,
          "value": "soil_topic"
        },
        {
          "line": 16,
          "value": "Soil Requirements"
        },
        {
          "line": 19,
          "value": "drainage"
        },
        {
          "line": 20,
          "value": "Drainage"
        },
        {
          "line": 21,
          "value": "Proper soil drainage allows excess water to move away from plant roots while maintaining enough moisture for growth. Good drainage prevents water from staying too long around the roots."
        },
        {
          "line": 22,
          "value": "• Prevents root rot and fungal diseases caused by excess moisture.\n• Allows oxygen to reach plant roots.\n• Helps plants absorb nutrients more effectively.\n• Prevents soil from becoming compacted and unhealthy."
        },
        {
          "line": 23,
          "value": "• Add organic matter to improve soil structure.\n• Avoid planting in areas where water easily accumulates."
        },
        {
          "line": 24,
          "value": "nutrients"
        },
        {
          "line": 25,
          "value": "Soil Nutrients"
        },
        {
          "line": 26,
          "value": "Plants need essential nutrients from the soil for healthy growth, leaf development, flowering, and fruit production. Healthy soil contains a suitable balance of nutrients and organic matter."
        },
        {
          "line": 27,
          "value": "• Nitrogen (N) supports leafy and vegetative growth.\n• Phosphorus (P) supports roots, flowers, and fruit development.\n• Potassium (K) supports overall plant strength and health.\n• Calcium (Ca), magnesium (Mg), and sulfur (S) also support plant development."
        },
        {
          "line": 28,
          "value": "• Add properly prepared compost or suitable organic matter.\n• Test the soil before adding fertilizer.\n• Avoid applying more fertilizer than the plant needs."
        },
        {
          "line": 29,
          "value": "ph"
        },
        {
          "line": 30,
          "value": "Soil pH"
        },
        {
          "line": 31,
          "value": "Soil pH measures how acidic or alkaline the soil is. Keeping the soil within a suitable pH range helps plants absorb nutrients efficiently."
        },
        {
          "line": 32,
          "value": "• Most vegetables prefer slightly acidic to neutral soil.\n• A common range for many vegetables is about pH 5.5–7.0.\n• The ideal range can vary depending on the plant."
        },
        {
          "line": 33,
          "value": "• Use a soil pH test kit before making adjustments.\n• Change soil conditions gradually.\n• Follow the pH requirements of the selected plant."
        },
        {
          "line": 34,
          "value": "preparation"
        },
        {
          "line": 35,
          "value": "Soil Preparation Tips"
        },
        {
          "line": 36,
          "value": "Prepare the soil before planting so roots can grow through a clean, loose, fertile, and well-drained area."
        },
        {
          "line": 37,
          "value": "1. Test your soil.\n2. Add suitable organic matter.\n3. Loosen compacted soil.\n4. Remove weeds and debris.\n5. Check drainage.\n6. Level the planting area."
        },
        {
          "line": 38,
          "value": "• Choose preparation methods that match the plant and existing soil.\n• Work the soil when it is not overly wet.\n• Add compost gradually and mix it into the planting area."
        },
        {
          "line": 40,
          "value": "Soil Loam"
        },
        {
          "line": 41,
          "value": "Loamy soil contains a balanced mixture of sand, silt, and clay. It provides space for roots while retaining enough moisture and nutrients for many plants."
        },
        {
          "line": 42,
          "value": "• Holds enough moisture for plant growth.\n• Allows excess water to drain.\n• Provides air spaces for roots.\n• Retains useful nutrients.\n• Supports healthy root development."
        },
        {
          "line": 43,
          "value": "• Mix suitable compost into garden soil to improve structure.\n• Avoid compacting the soil around plant roots.\n• Check drainage before planting."
        },
        {
          "line": 52,
          "value": "Description:"
        },
        {
          "line": 54,
          "value": "Importance:"
        },
        {
          "line": 56,
          "value": "Tips:"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/plantation/SoilRequirementsActivity.java",
      "literals": [
        {
          "line": 21,
          "value": "loam"
        },
        {
          "line": 21,
          "value": "drainage"
        },
        {
          "line": 21,
          "value": "nutrients"
        },
        {
          "line": 21,
          "value": "ph"
        },
        {
          "line": 21,
          "value": "preparation"
        },
        {
          "line": 22,
          "value": "Soil Loam"
        },
        {
          "line": 22,
          "value": "Drainage"
        },
        {
          "line": 22,
          "value": "Soil Nutrients"
        },
        {
          "line": 22,
          "value": "Soil PH"
        },
        {
          "line": 22,
          "value": "Soil Preparation\nTips"
        },
        {
          "line": 31,
          "value": "Soil Requirements"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/ui/GridSpacingItemDecoration.java",
      "literals": []
    },
    {
      "source": "java/com/example/releaf/ui/LiveSearchController.java",
      "literals": [
        {
          "line": 127,
          "value": ""
        },
        {
          "line": 161,
          "value": "No matching topic, plant, or pest"
        },
        {
          "line": 192,
          "value": ", "
        }
      ]
    },
    {
      "source": "java/com/example/releaf/ui/PaginatedGridLayoutManager.java",
      "literals": []
    },
    {
      "source": "java/com/example/releaf/ui/PestCatalogAdapter.java",
      "literals": [
        {
          "line": 49,
          "value": "#E0E0E0"
        },
        {
          "line": 106,
          "value": "#F5F5F5"
        },
        {
          "line": 108,
          "value": "#E0E0E0"
        },
        {
          "line": 127,
          "value": "#2D5E32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/ui/PestGridAdapter.java",
      "literals": [
        {
          "line": 49,
          "value": "#E0E0E0"
        },
        {
          "line": 99,
          "value": "#F5F5F5"
        },
        {
          "line": 101,
          "value": "#E0E0E0"
        },
        {
          "line": 120,
          "value": "#2D5E32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/ui/PlantCatalogAdapter.java",
      "literals": [
        {
          "line": 49,
          "value": "#E0E0E0"
        },
        {
          "line": 106,
          "value": "#F5F5F5"
        },
        {
          "line": 108,
          "value": "#E0E0E0"
        },
        {
          "line": 127,
          "value": "#2D5E32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/ui/PlantGridAdapter.java",
      "literals": [
        {
          "line": 49,
          "value": "#E0E0E0"
        },
        {
          "line": 99,
          "value": "#F5F5F5"
        },
        {
          "line": 101,
          "value": "#E0E0E0"
        },
        {
          "line": 120,
          "value": "#2D5E32"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/ui/ReleafBaseActivity.java",
      "literals": [
        {
          "line": 180,
          "value": "Open RELEAF menu"
        },
        {
          "line": 201,
          "value": "Back"
        },
        {
          "line": 228,
          "value": "Open RELEAF menu"
        },
        {
          "line": 279,
          "value": "Close menu"
        },
        {
          "line": 327,
          "value": "Profile"
        },
        {
          "line": 328,
          "value": "FAQ"
        },
        {
          "line": 329,
          "value": "About Us"
        },
        {
          "line": 330,
          "value": "Terms and Conditions"
        },
        {
          "line": 537,
          "value": "Home"
        },
        {
          "line": 539,
          "value": "Home"
        },
        {
          "line": 542,
          "value": "Waste"
        },
        {
          "line": 544,
          "value": "Waste"
        },
        {
          "line": 557,
          "value": "Plantation"
        },
        {
          "line": 559,
          "value": "Plantation"
        },
        {
          "line": 562,
          "value": "Pest"
        },
        {
          "line": 564,
          "value": "Pest"
        },
        {
          "line": 582,
          "value": "Open Camera"
        },
        {
          "line": 640,
          "value": "kern"
        },
        {
          "line": 641,
          "value": "sans-serif"
        },
        {
          "line": 883,
          "value": "Home"
        },
        {
          "line": 884,
          "value": "Images"
        },
        {
          "line": 885,
          "value": "Videos"
        },
        {
          "line": 886,
          "value": "Notifications"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/utils/AppDataResetter.java",
      "literals": []
    },
    {
      "source": "java/com/example/releaf/utils/NotificationHelper.java",
      "literals": [
        {
          "line": 26,
          "value": "plant_harvest_reminders"
        },
        {
          "line": 27,
          "value": "Plant Harvest Reminders"
        },
        {
          "line": 28,
          "value": "Notifications for when your plants are ready to harvest"
        },
        {
          "line": 46,
          "value": "plant_id"
        },
        {
          "line": 47,
          "value": "plant_name"
        },
        {
          "line": 145,
          "value": "🌱 Time to Harvest!"
        },
        {
          "line": 146,
          "value": " is ready to harvest today!"
        },
        {
          "line": 165,
          "value": "plant_id"
        },
        {
          "line": 166,
          "value": "plant_name"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/utils/ThemeManager.java",
      "literals": [
        {
          "line": 13,
          "value": "ReleafThemePrefs"
        },
        {
          "line": 14,
          "value": "dark_mode_enabled"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/BiodegradableActivity.java",
      "literals": [
        {
          "line": 18,
          "value": "Food scraps"
        },
        {
          "line": 19,
          "value": "Leaves"
        },
        {
          "line": 20,
          "value": "Plant materials"
        },
        {
          "line": 21,
          "value": "Paper products"
        },
        {
          "line": 22,
          "value": "Cardboard"
        },
        {
          "line": 23,
          "value": "Wood"
        },
        {
          "line": 24,
          "value": "Cotton fabric"
        },
        {
          "line": 25,
          "value": "Animal waste"
        },
        {
          "line": 26,
          "value": "Eggshells"
        },
        {
          "line": 27,
          "value": "Coffee grounds"
        },
        {
          "line": 44,
          "value": "Fruit peels, vegetable scraps, leftover food"
        },
        {
          "line": 45,
          "value": "Dry or fresh leaves from plants and trees"
        },
        {
          "line": 46,
          "value": "Grass clippings, branches, stems, and roots"
        },
        {
          "line": 47,
          "value": "Newspapers, magazines, tissue paper (uncoated)"
        },
        {
          "line": 48,
          "value": "Boxes and packaging (remove tape/staples)"
        },
        {
          "line": 49,
          "value": "Sawdust, wood chips, untreated lumber"
        },
        {
          "line": 50,
          "value": "Natural fiber clothing, rags, towels"
        },
        {
          "line": 51,
          "value": "Pet waste, manure (for composting only)"
        },
        {
          "line": 52,
          "value": "Crushed shells add calcium to compost"
        },
        {
          "line": 53,
          "value": "Used grounds and filters, tea bags"
        },
        {
          "line": 56,
          "value": "BIODEGRADABLE"
        },
        {
          "line": 57,
          "value": "Waste that naturally decomposes and returns nutrients to the soil. These materials break down through the action of microorganisms, typically within weeks to months."
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/NonBiodegradableActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "Plastic bags"
        },
        {
          "line": 15,
          "value": "Styrofoam"
        },
        {
          "line": 16,
          "value": "Rubber"
        },
        {
          "line": 17,
          "value": "Synthetic fabrics"
        },
        {
          "line": 18,
          "value": "Batteries"
        },
        {
          "line": 19,
          "value": "Electronics"
        },
        {
          "line": 20,
          "value": "Ceramics"
        },
        {
          "line": 21,
          "value": "Treated wood"
        },
        {
          "line": 36,
          "value": "Single-use bags, wrappers (take centuries to decompose)"
        },
        {
          "line": 37,
          "value": "Foam containers, packaging (never fully decomposes)"
        },
        {
          "line": 38,
          "value": "Tires, rubber bands, gloves (extremely persistent)"
        },
        {
          "line": 39,
          "value": "Polyester, nylon clothing (synthetic materials)"
        },
        {
          "line": 40,
          "value": "Toxic chemicals, must be disposed properly"
        },
        {
          "line": 41,
          "value": "Phones, computers (contain hazardous materials)"
        },
        {
          "line": 42,
          "value": "Plates, cups, tiles (inert, do not decompose)"
        },
        {
          "line": 43,
          "value": "Painted or varnished wood (contains chemicals)"
        },
        {
          "line": 46,
          "value": "NON-BIODEGRADABLE"
        },
        {
          "line": 47,
          "value": "Waste that cannot decompose naturally and persists in the environment for hundreds or thousands of years. These materials require special disposal methods."
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/RecyclableActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "Paper"
        },
        {
          "line": 15,
          "value": "Glass"
        },
        {
          "line": 16,
          "value": "Metal"
        },
        {
          "line": 17,
          "value": "Plastics (#1-#2)"
        },
        {
          "line": 18,
          "value": "Aluminum"
        },
        {
          "line": 19,
          "value": "Steel cans"
        },
        {
          "line": 20,
          "value": "Cardboard boxes"
        },
        {
          "line": 21,
          "value": "Magazines"
        },
        {
          "line": 36,
          "value": "Office paper, newspapers (clean, dry, uncoated)"
        },
        {
          "line": 37,
          "value": "Bottles, jars (rinse before recycling)"
        },
        {
          "line": 38,
          "value": "Aluminum cans, foil, metal containers"
        },
        {
          "line": 39,
          "value": "PET & HDPE bottles (check recycling symbol)"
        },
        {
          "line": 40,
          "value": "Soda cans, foil trays (rinse and flatten)"
        },
        {
          "line": 41,
          "value": "Food cans, soup tins (remove labels, rinse)"
        },
        {
          "line": 42,
          "value": "Flatten boxes to save space"
        },
        {
          "line": 43,
          "value": "Glossy paper, catalogs (remove plastic wrap)"
        },
        {
          "line": 46,
          "value": "RECYCLABLE"
        },
        {
          "line": 47,
          "value": "Materials that can be processed and transformed into new products. Recycling reduces waste, conserves resources, and helps protect the environment."
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/RecyclableMaterialsActivity.java",
      "literals": [
        {
          "line": 18,
          "value": "PAPER"
        },
        {
          "line": 18,
          "value": "CARDBOARD"
        },
        {
          "line": 18,
          "value": "GLASS"
        },
        {
          "line": 18,
          "value": "METAL"
        },
        {
          "line": 18,
          "value": "PLASTIC"
        },
        {
          "line": 27,
          "value": "Common paper materials that may be recyclable"
        },
        {
          "line": 28,
          "value": "Common cardboard packaging materials"
        },
        {
          "line": 29,
          "value": "Common glass containers that may be recyclable"
        },
        {
          "line": 30,
          "value": "Common metal containers that may be recyclable"
        },
        {
          "line": 31,
          "value": "Common plastic items that may be recyclable"
        },
        {
          "line": 34,
          "value": "Newspaper"
        },
        {
          "line": 34,
          "value": "Office Paper"
        },
        {
          "line": 34,
          "value": "Magazine"
        },
        {
          "line": 34,
          "value": "Paper Envelope"
        },
        {
          "line": 35,
          "value": "Shipping Box"
        },
        {
          "line": 35,
          "value": "Cardboard Packaging"
        },
        {
          "line": 35,
          "value": "Carton Box"
        },
        {
          "line": 36,
          "value": "Glass Bottle"
        },
        {
          "line": 36,
          "value": "Glass Jar"
        },
        {
          "line": 36,
          "value": "Glass Container"
        },
        {
          "line": 37,
          "value": "Aluminum Can"
        },
        {
          "line": 37,
          "value": "Tin Can"
        },
        {
          "line": 37,
          "value": "Steel Food Can"
        },
        {
          "line": 38,
          "value": "Plastic Bottle"
        },
        {
          "line": 38,
          "value": "Selected Plastics"
        },
        {
          "line": 38,
          "value": "Recyclable Containers"
        },
        {
          "line": 54,
          "value": "Recyclable Materials Guide"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/RecyclingConceptsActivity.java",
      "literals": [
        {
          "line": 16,
          "value": "Separate"
        },
        {
          "line": 16,
          "value": "Prepare"
        },
        {
          "line": 16,
          "value": "Reuse"
        },
        {
          "line": 16,
          "value": "Recycle"
        },
        {
          "line": 18,
          "value": "Separate recyclable materials from other waste."
        },
        {
          "line": 19,
          "value": "Keep materials properly prepared according to recycling requirements."
        },
        {
          "line": 20,
          "value": "Consider whether an item can be used again before disposing of it."
        },
        {
          "line": 21,
          "value": "Place suitable recyclable materials in the appropriate collection or recycling system."
        },
        {
          "line": 31,
          "value": "RECYCLING CONCEPTS AND\nPRACTICES"
        },
        {
          "line": 37,
          "value": "Recycling symbol"
        },
        {
          "line": 46,
          "value": "What is Recycling?"
        },
        {
          "line": 51,
          "value": "Recycling is the process of recovering and processing suitable waste materials so they can be used again or made into new products."
        },
        {
          "line": 56,
          "value": "RECYCLING PRACTICES"
        },
        {
          "line": 91,
          "value": "#5C6E58"
        },
        {
          "line": 100,
          "value": "↓"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/RecyclingTipsActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "SORT PROPERLY"
        },
        {
          "line": 15,
          "value": "REUSE WHEN POSSIBLE"
        },
        {
          "line": 16,
          "value": "KEEP MATERIALS SORTED"
        },
        {
          "line": 17,
          "value": "PRACTICE RESPONSIBILITY"
        },
        {
          "line": 18,
          "value": "RINSE BEFORE RECYCLING"
        },
        {
          "line": 19,
          "value": "REMOVE LABELS AND CAPS"
        },
        {
          "line": 20,
          "value": "FLATTEN CARDBOARD"
        },
        {
          "line": 21,
          "value": "KNOW LOCAL GUIDELINES"
        },
        {
          "line": 22,
          "value": "AVOID CONTAMINATION"
        },
        {
          "line": 23,
          "value": "REDUCE FIRST"
        },
        {
          "line": 26,
          "value": "Separate waste according to its appropriate type. Place paper with paper, plastic with plastic, and metal with metal."
        },
        {
          "line": 27,
          "value": "Consider reusing items before disposal. Many containers and materials can serve a second purpose before recycling."
        },
        {
          "line": 28,
          "value": "Keep recyclable materials properly organized. Store them in clearly labeled containers to avoid mixing."
        },
        {
          "line": 29,
          "value": "Follow proper waste handling practices. Wear gloves when handling waste and keep recyclables clean and dry."
        },
        {
          "line": 30,
          "value": "Empty and rinse containers before recycling. Food residue can contaminate entire batches of recyclable materials."
        },
        {
          "line": 31,
          "value": "Remove caps, lids, and labels when possible. These small items are often made of different materials that need separate processing."
        },
        {
          "line": 32,
          "value": "Break down boxes and flatten cardboard. This saves storage space and makes collection and transportation more efficient."
        },
        {
          "line": 33,
          "value": "Check your local recycling program rules. Not all facilities accept the same materials, and guidelines vary by location."
        },
        {
          "line": 34,
          "value": "Never bag recyclables unless required. Loose materials are easier to sort. Keep food waste and hazardous items separate."
        },
        {
          "line": 35,
          "value": "The best recycling is prevention. Reduce your consumption first, then reuse what you can, and recycle as a last resort."
        },
        {
          "line": 41,
          "value": "RECYCLING TIPS"
        },
        {
          "line": 42,
          "value": "Simple practices for responsible\nwaste handling and recycling."
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/WasteClassificationActivity.java",
      "literals": [
        {
          "line": 20,
          "value": "WASTE CLASSIFICATION"
        },
        {
          "line": 21,
          "value": "BIODEGRADABLE"
        },
        {
          "line": 22,
          "value": "NON-BIODEGRADABLE"
        },
        {
          "line": 23,
          "value": "RECYCLABLE"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/WasteExamplesBaseActivity.java",
      "literals": [
        {
          "line": 15,
          "value": "WASTE CLASSIFICATION"
        },
        {
          "line": 35,
          "value": "WASTE CLASSIFICATION"
        },
        {
          "line": 45,
          "value": "#37474F"
        },
        {
          "line": 88,
          "value": "#546E7A"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/WasteManagementActivity.java",
      "literals": [
        {
          "line": 14,
          "value": "Waste Management"
        },
        {
          "line": 15,
          "value": "Waste Classification"
        },
        {
          "line": 17,
          "value": "Waste Segregation"
        },
        {
          "line": 19,
          "value": "Recyclable Materials\nGuide"
        },
        {
          "line": 21,
          "value": "Recycling Concepts\nand Practices"
        },
        {
          "line": 23,
          "value": "Recycling Tips"
        },
        {
          "line": 25,
          "value": "Waste"
        }
      ]
    },
    {
      "source": "java/com/example/releaf/waste/WasteSegregationActivity.java",
      "literals": [
        {
          "line": 16,
          "value": "Identify the waste"
        },
        {
          "line": 17,
          "value": "Prepare separate containers"
        },
        {
          "line": 18,
          "value": "Remove food residue"
        },
        {
          "line": 19,
          "value": "Check the material category"
        },
        {
          "line": 20,
          "value": "Separate biodegradables"
        },
        {
          "line": 21,
          "value": "Sort recyclables"
        },
        {
          "line": 22,
          "value": "Keep non-biodegradables apart"
        },
        {
          "line": 23,
          "value": "Handle hazardous or special waste separately"
        },
        {
          "line": 24,
          "value": "Store and label each group clearly"
        },
        {
          "line": 25,
          "value": "Dispose, compost, or deliver correctly"
        },
        {
          "line": 28,
          "value": "Look at the item and determine what it is made of before placing it in a bin."
        },
        {
          "line": 29,
          "value": "Use clearly marked containers so biodegradable, recyclable, and residual waste do not become mixed again."
        },
        {
          "line": 30,
          "value": "Empty liquids and scrape or rinse food residue from containers when appropriate. Clean recyclables are easier to recover."
        },
        {
          "line": 31,
          "value": "Decide whether the item is biodegradable, recyclable, non-biodegradable/residual, or a special waste that needs separate handling."
        },
        {
          "line": 32,
          "value": "Place kitchen scraps, garden trimmings, and other organic matter into a biodegradable-waste container or compost bin."
        },
        {
          "line": 33,
          "value": "Group clean paper, cardboard, glass bottles, metal cans, and acceptable plastics together in a recyclable-waste container."
        },
        {
          "line": 34,
          "value": "Place non-recyclable plastics, contaminated packaging, and other residual materials in the correct residual-waste container."
        },
        {
          "line": 35,
          "value": "Do not mix batteries, chemicals, bulbs, medicines, or electronic waste with ordinary household waste. Use authorized collection points."
        },
        {
          "line": 36,
          "value": "Keep containers covered where needed and label them so everyone in the household or garden can segregate consistently."
        },
        {
          "line": 37,
          "value": "Compost suitable organics, send accepted recyclables to recovery programs, and place residual or special waste in the proper collection system."
        },
        {
          "line": 43,
          "value": "WASTE SEGREGATION"
        },
        {
          "line": 44,
          "value": "How to Segregate Waste"
        },
        {
          "line": 51,
          "value": "Step "
        }
      ]
    }
  ],
  "layoutTexts": [
    {
      "source": "res/layout/activity_biodegradable.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 22,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 33,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 42,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 56,
          "value": "BIODEGRADABLE WASTE"
        },
        {
          "attribute": "android:text",
          "line": 76,
          "value": "🌿"
        },
        {
          "attribute": "android:text",
          "line": 83,
          "value": "What is Biodegradable Waste?"
        },
        {
          "attribute": "android:text",
          "line": 92,
          "value": "Biodegradable waste is waste that can naturally break down or decompose through the action of microorganisms and other natural processes."
        },
        {
          "attribute": "android:text",
          "line": 101,
          "value": "Examples"
        },
        {
          "attribute": "android:text",
          "line": 110,
          "value": "• Fruit and vegetable scraps\n• Leftover food\n• Leaves and grass clippings\n• Paper and cardboard\n• Eggshells\n• Coffee grounds and tea leaves"
        },
        {
          "attribute": "android:text",
          "line": 119,
          "value": "Why is proper disposal important?"
        },
        {
          "attribute": "android:text",
          "line": 128,
          "value": "Properly managing biodegradable waste can reduce the amount of waste sent to disposal areas. Organic waste can also be composted and converted into useful material for plants and soil."
        },
        {
          "attribute": "android:text",
          "line": 137,
          "value": "Proper Practices"
        },
        {
          "attribute": "android:text",
          "line": 146,
          "value": "• Separate biodegradable waste from other waste.\n• Place food and plant waste in the proper container.\n• Compost suitable organic waste when possible.\n• Avoid mixing biodegradable waste with plastics, glass, and other non-biodegradable materials."
        },
        {
          "attribute": "android:text",
          "line": 155,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 164,
          "value": "Biodegradable does not mean waste should simply be thrown anywhere. Proper segregation and disposal are still necessary to keep the environment clean."
        }
      ]
    },
    {
      "source": "res/layout/activity_common_pests.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "COMMON PESTS"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Learn about common pests that may damage vegetables, garden plants, and crops."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🐛 Aphids"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Small, soft-bodied insects that often gather on young leaves, shoots, and stems."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Curled or distorted leaves\n• Yellowing leaves\n• Sticky material on plant surfaces\n• Clusters of small insects"
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "🐛 Caterpillars"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "Caterpillars are the larval stage of butterflies and moths. Some species feed heavily on plant leaves."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Large or irregular holes in leaves\n• Chewed leaf edges\n• Missing leaf sections\n• Visible larvae on leaves or stems"
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "🪰 Whiteflies"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Tiny winged insects commonly found on the underside of leaves."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "• Small white insects flying when leaves are disturbed\n• Yellowing leaves\n• Weak plant growth\n• Sticky residue on leaves"
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "🐞 Mealybugs"
        },
        {
          "attribute": "android:text",
          "line": 236,
          "value": "Small insects often covered with a white, waxy or cotton-like coating."
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "• White cotton-like clusters\n• Sticky leaves\n• Yellowing or weakened growth\n• Insects around leaf joints and stems"
        },
        {
          "attribute": "android:text",
          "line": 275,
          "value": "🕷 Mites"
        },
        {
          "attribute": "android:text",
          "line": 283,
          "value": "Mites are very small pests that may be difficult to see without close inspection."
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 301,
          "value": "• Tiny yellow or pale spots on leaves\n• Dry or damaged-looking leaves\n• Fine webbing in some infestations\n• Weak plant growth"
        },
        {
          "attribute": "android:text",
          "line": 322,
          "value": "🪲 Beetles"
        },
        {
          "attribute": "android:text",
          "line": 330,
          "value": "Some beetle species and their larvae feed on leaves, stems, roots, flowers, or fruits."
        },
        {
          "attribute": "android:text",
          "line": 339,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 348,
          "value": "• Holes in leaves\n• Damaged flowers or fruits\n• Chewed stems\n• Visible adult beetles or larvae"
        },
        {
          "attribute": "android:text",
          "line": 369,
          "value": "🐌 Snails and Slugs"
        },
        {
          "attribute": "android:text",
          "line": 377,
          "value": "Snails and slugs may feed on young leaves, seedlings, and soft plant tissues."
        },
        {
          "attribute": "android:text",
          "line": 386,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 395,
          "value": "• Irregular holes in leaves\n• Damaged seedlings\n• Slime trails\n• Damage that appears after moist or rainy conditions"
        },
        {
          "attribute": "android:text",
          "line": 417,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 426,
          "value": "Seeing an insect does not automatically mean it is harmful. Identify the organism and observe the plant damage before taking action."
        }
      ]
    },
    {
      "source": "res/layout/activity_faq.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 21,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 30,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 39,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 51,
          "value": "FAQ"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "What is RELEAF?"
        },
        {
          "attribute": "android:text",
          "line": 78,
          "value": "RELEAF is an offline environmental learning application designed to help students learn about proper waste management, plantation practices, and pest control. It provides educational resources that can be accessed without an internet connection."
        },
        {
          "attribute": "android:text",
          "line": 98,
          "value": "What is the Purpose of RELEAF?"
        },
        {
          "attribute": "android:text",
          "line": 106,
          "value": "RELEAF aims to provide students with an accessible offline environmental learning application that promotes proper waste management, sustainable plantation practices, and effective pest control awareness."
        },
        {
          "attribute": "android:text",
          "line": 126,
          "value": "What can I learn from the Waste Management feature?"
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "The Waste Management feature helps users learn how to properly identify, classify, segregate, and manage different types of waste. It includes biodegradable, non-biodegradable, and recyclable materials, proper disposal methods, and recycling practices."
        },
        {
          "attribute": "android:text",
          "line": 154,
          "value": "What information is available in the Plantation Guide?"
        },
        {
          "attribute": "android:text",
          "line": 162,
          "value": "The Plantation Guide provides information about proper planting practices based on seasonal climate conditions, suitable plants for different seasons, planting periods, plant descriptions, soil requirements, sunlight needs, watering practices, and basic plant-care instructions."
        },
        {
          "attribute": "android:text",
          "line": 182,
          "value": "How does RELEAF help identify plant pests?"
        },
        {
          "attribute": "android:text",
          "line": 190,
          "value": "The Pest Control feature helps users identify common plant pests by providing educational information about their characteristics, appearance, effects on plant growth, possible causes, prevention methods, and basic pest-control practices."
        },
        {
          "attribute": "android:text",
          "line": 211,
          "value": "Can RELEAF replace professional agricultural advice?"
        },
        {
          "attribute": "android:text",
          "line": 219,
          "value": "No. RELEAF is intended for educational and informational purposes. Users should still consider local environmental conditions and seek appropriate professional or agricultural guidance when necessary."
        }
      ]
    },
    {
      "source": "res/layout/activity_home.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 22,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 33,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 42,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 56,
          "value": "HOME"
        },
        {
          "attribute": "android:hint",
          "line": 67,
          "value": "Search text"
        },
        {
          "attribute": "android:text",
          "line": 92,
          "value": "🏠"
        },
        {
          "attribute": "android:text",
          "line": 103,
          "value": "🖼"
        },
        {
          "attribute": "android:text",
          "line": 114,
          "value": "▶"
        },
        {
          "attribute": "android:text",
          "line": 126,
          "value": "🔔"
        },
        {
          "attribute": "android:text",
          "line": 152,
          "value": "🌱 Waste Management"
        },
        {
          "attribute": "android:text",
          "line": 161,
          "value": "Waste classification, segregation, recycling."
        },
        {
          "attribute": "android:text",
          "line": 185,
          "value": "🌿 Plantation Guide Based on Climate"
        },
        {
          "attribute": "android:text",
          "line": 194,
          "value": "Seasonal planting and plant care."
        },
        {
          "attribute": "android:text",
          "line": 219,
          "value": "🐛 Pest Control"
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "Pest identification, prevention, management."
        }
      ]
    },
    {
      "source": "res/layout/activity_image.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 35,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 44,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 60,
          "value": "IMAGE"
        },
        {
          "attribute": "android:text",
          "line": 79,
          "value": "🏠"
        },
        {
          "attribute": "android:text",
          "line": 90,
          "value": "🖼"
        },
        {
          "attribute": "android:text",
          "line": 101,
          "value": "▶"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "🔔"
        },
        {
          "attribute": "android:text",
          "line": 138,
          "value": "🖼"
        },
        {
          "attribute": "android:text",
          "line": 145,
          "value": "Environmental Images"
        },
        {
          "attribute": "android:text",
          "line": 155,
          "value": "Images related to waste management, plantation, plant care, and pest control will be displayed here."
        }
      ]
    },
    {
      "source": "res/layout/activity_main.xml",
      "entries": [
        {
          "attribute": "android:contentDescription",
          "line": 12,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 26,
          "value": "Your Guide to Sustainable Living\nWaste · Plantation · Pest Control"
        },
        {
          "attribute": "android:text",
          "line": 44,
          "value": "GET STARTED"
        },
        {
          "attribute": "android:contentDescription",
          "line": 63,
          "value": ""
        },
        {
          "attribute": "android:contentDescription",
          "line": 80,
          "value": ""
        }
      ]
    },
    {
      "source": "res/layout/activity_non_biodegradable.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "NON-BIODEGRADABLE WASTE"
        },
        {
          "attribute": "android:text",
          "line": 79,
          "value": "🗑"
        },
        {
          "attribute": "android:text",
          "line": 88,
          "value": "What is Non-Biodegradable Waste?"
        },
        {
          "attribute": "android:text",
          "line": 97,
          "value": "Non-biodegradable waste refers to materials that do not easily decompose through natural biological processes. Some of these materials can remain in the environment for many years if they are not properly managed."
        },
        {
          "attribute": "android:text",
          "line": 108,
          "value": "Examples"
        },
        {
          "attribute": "android:text",
          "line": 117,
          "value": "• Plastic bags and wrappers\n• Plastic bottles and containers\n• Glass bottles and jars\n• Metal cans\n• Styrofoam products\n• Rubber materials\n• Some synthetic materials"
        },
        {
          "attribute": "android:text",
          "line": 128,
          "value": "Why is proper disposal important?"
        },
        {
          "attribute": "android:text",
          "line": 137,
          "value": "Improperly discarded non-biodegradable waste can accumulate in communities, waterways, and natural areas. Proper segregation and disposal help prevent pollution and make recyclable materials easier to recover."
        },
        {
          "attribute": "android:text",
          "line": 148,
          "value": "Proper Practices"
        },
        {
          "attribute": "android:text",
          "line": 157,
          "value": "• Separate non-biodegradable waste from biodegradable waste.\n• Identify items that can still be recycled.\n• Reuse containers and materials when appropriate.\n• Place remaining waste in the proper disposal container.\n• Avoid throwing plastics and other waste into streets, rivers, and drainage systems."
        },
        {
          "attribute": "android:text",
          "line": 168,
          "value": "Remember the 3Rs"
        },
        {
          "attribute": "android:text",
          "line": 177,
          "value": "REDUCE — Avoid unnecessary waste.\n\nREUSE — Use materials again whenever possible.\n\nRECYCLE — Properly separate recyclable materials so they can be processed and used again."
        },
        {
          "attribute": "android:text",
          "line": 188,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 197,
          "value": "Not all non-biodegradable materials should immediately be treated as useless waste. Many materials such as glass, metal, and certain plastics can still be reused or recycled."
        }
      ]
    },
    {
      "source": "res/layout/activity_notification.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "NOTIFICATIONS"
        },
        {
          "attribute": "android:text",
          "line": 77,
          "value": "🏠"
        },
        {
          "attribute": "android:text",
          "line": 88,
          "value": "🖼"
        },
        {
          "attribute": "android:text",
          "line": 99,
          "value": "▶"
        },
        {
          "attribute": "android:text",
          "line": 111,
          "value": "🔔"
        },
        {
          "attribute": "android:text",
          "line": 136,
          "value": "🔔"
        },
        {
          "attribute": "android:text",
          "line": 143,
          "value": "Notifications"
        },
        {
          "attribute": "android:text",
          "line": 153,
          "value": "No notifications available."
        },
        {
          "attribute": "android:text",
          "line": 162,
          "value": "Environmental reminders and application updates will appear here."
        }
      ]
    },
    {
      "source": "res/layout/activity_pest_causes.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "CAUSES OF PEST PROBLEMS"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Pest problems can be influenced by plant condition, garden cleanliness, weather, and the surrounding environment."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🌱 Weak or Stressed Plants"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Plants experiencing stress may be more vulnerable to certain pest problems."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Possible Causes of Plant Stress"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Too much or too little water\n• Poor soil conditions\n• Inadequate sunlight\n• Root damage\n• Extreme weather\n• Lack of proper plant care"
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "💧 Excess Moisture"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "Constantly wet conditions may create favorable hiding or breeding conditions for some pests, especially around dense vegetation and garden debris."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Avoid unnecessary overwatering and make sure excess water can drain properly."
        },
        {
          "attribute": "android:text",
          "line": 171,
          "value": "🍂 Garden Debris"
        },
        {
          "attribute": "android:text",
          "line": 179,
          "value": "Fallen leaves, damaged plant material, weeds, and other debris may provide shelter for some pests."
        },
        {
          "attribute": "android:text",
          "line": 188,
          "value": "Good Practice"
        },
        {
          "attribute": "android:text",
          "line": 197,
          "value": "Regularly remove unnecessary debris and dispose of heavily damaged plant material responsibly."
        },
        {
          "attribute": "android:text",
          "line": 218,
          "value": "🌿 Overcrowded Plants"
        },
        {
          "attribute": "android:text",
          "line": 226,
          "value": "Plants growing too closely together may have reduced airflow and can make it easier for pests to move from one plant to another."
        },
        {
          "attribute": "android:text",
          "line": 235,
          "value": "Provide appropriate spacing based on the type and mature size of the plant."
        },
        {
          "attribute": "android:text",
          "line": 255,
          "value": "🌾 Uncontrolled Weeds"
        },
        {
          "attribute": "android:text",
          "line": 263,
          "value": "Weeds may compete with garden plants and may also provide food or shelter for certain pest species."
        },
        {
          "attribute": "android:text",
          "line": 272,
          "value": "Regular weed management helps keep the planting area easier to inspect and maintain."
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "🪴 Introducing Infested Plants"
        },
        {
          "attribute": "android:text",
          "line": 300,
          "value": "New plants may already carry insects, eggs, or other unwanted organisms that can spread to nearby plants."
        },
        {
          "attribute": "android:text",
          "line": 309,
          "value": "Before Adding New Plants"
        },
        {
          "attribute": "android:text",
          "line": 318,
          "value": "• Inspect leaves and stems.\n• Check underneath leaves.\n• Look for eggs or insects.\n• Observe unusual damage or discoloration."
        },
        {
          "attribute": "android:text",
          "line": 339,
          "value": "🌦 Weather and Seasonal Conditions"
        },
        {
          "attribute": "android:text",
          "line": 347,
          "value": "Temperature, rainfall, humidity, and seasonal changes can influence the activity and population of different pests."
        },
        {
          "attribute": "android:text",
          "line": 356,
          "value": "Regularly inspect plants when weather conditions change."
        },
        {
          "attribute": "android:text",
          "line": 376,
          "value": "🐞 Garden Balance"
        },
        {
          "attribute": "android:text",
          "line": 384,
          "value": "Gardens contain many organisms. Some insects and other animals may help control pest populations or support pollination."
        },
        {
          "attribute": "android:text",
          "line": 393,
          "value": "Avoid treating every insect as harmful. Identify the organism before taking action."
        },
        {
          "attribute": "android:text",
          "line": 413,
          "value": "✅ Reduce the Risk"
        },
        {
          "attribute": "android:text",
          "line": 421,
          "value": "1. Keep plants healthy.\n\n2. Avoid unnecessary overwatering.\n\n3. Maintain good drainage.\n\n4. Remove weeds and unnecessary debris.\n\n5. Give plants enough growing space.\n\n6. Inspect new plants before adding them.\n\n7. Check plants regularly for early signs of pests."
        },
        {
          "attribute": "android:text",
          "line": 443,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 452,
          "value": "Pest problems usually involve several factors. Healthy plants, regular observation, and a clean growing area can help reduce pest risks."
        }
      ]
    },
    {
      "source": "res/layout/activity_pest_characteristics.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PEST CHARACTERISTICS"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Understanding how pests look, behave, feed, and damage plants can help with proper identification."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🔍 Size and Appearance"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Pests differ in size, shape, color, and body structure. Some are easy to see, while others are very small and require close inspection."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Observe"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Approximate size\n• Body color\n• Number and shape of wings\n• Presence of legs or antennae\n• Body covering or unusual markings"
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "🍃 Feeding Behavior"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "Different pests feed on different plant parts. The type of feeding damage can provide clues about the pest involved."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Examples"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Chewing pests may create holes or missing leaf sections.\n• Sap-feeding pests may cause yellowing, curling, or weakened growth.\n• Some pests may attack stems, roots, flowers, or fruits."
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "📍 Where Pests May Be Found"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Pests may hide or feed in different parts of the plant and surrounding area."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Common Locations"
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "• Under leaves\n• On young shoots\n• Around stems and branches\n• Inside damaged fruits\n• Near the plant base\n• In soil or garden debris"
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "🐞 Movement and Behavior"
        },
        {
          "attribute": "android:text",
          "line": 236,
          "value": "Some pests crawl slowly, while others jump, fly, or remain attached to plant surfaces for long periods."
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Observe Whether the Pest"
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "• Crawls\n• Flies\n• Jumps\n• Hides when disturbed\n• Appears alone or in groups"
        },
        {
          "attribute": "android:text",
          "line": 275,
          "value": "👥 Grouping Patterns"
        },
        {
          "attribute": "android:text",
          "line": 283,
          "value": "Some pest species may gather in large numbers, while others are usually seen individually."
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "Clusters of small insects on young leaves, stems, or leaf undersides can be an important identification clue."
        },
        {
          "attribute": "android:text",
          "line": 312,
          "value": "🥚 Different Life Stages"
        },
        {
          "attribute": "android:text",
          "line": 320,
          "value": "A pest can look very different during different stages of its life cycle. Eggs, larvae, nymphs, and adults may not have the same appearance."
        },
        {
          "attribute": "android:text",
          "line": 329,
          "value": "For example, a caterpillar and the adult butterfly or moth it becomes can look completely different."
        },
        {
          "attribute": "android:text",
          "line": 349,
          "value": "⚠ Common Damage Patterns"
        },
        {
          "attribute": "android:text",
          "line": 357,
          "value": "The pattern of plant damage can help narrow down the possible cause."
        },
        {
          "attribute": "android:text",
          "line": 366,
          "value": "Look For"
        },
        {
          "attribute": "android:text",
          "line": 375,
          "value": "• Holes in leaves\n• Chewed edges\n• Curling or distorted leaves\n• Yellow or pale spots\n• Sticky residue\n• Damaged fruits\n• Weak seedlings\n• Fine webbing"
        },
        {
          "attribute": "android:text",
          "line": 396,
          "value": "🕒 Activity Patterns"
        },
        {
          "attribute": "android:text",
          "line": 404,
          "value": "Pest activity can vary depending on the species, time of day, weather, temperature, and moisture conditions."
        },
        {
          "attribute": "android:text",
          "line": 413,
          "value": "If damage is visible but the pest is not, inspect the plant again at another time."
        },
        {
          "attribute": "android:text",
          "line": 433,
          "value": "✅ Pest Observation Checklist"
        },
        {
          "attribute": "android:text",
          "line": 441,
          "value": "1. Observe the pest's appearance.\n\n2. Note where it is found.\n\n3. Observe how it moves.\n\n4. Check which plant part is damaged.\n\n5. Look at the type and pattern of damage.\n\n6. Check for eggs, larvae, or other life stages.\n\n7. Compare observations before deciding what pest may be present."
        },
        {
          "attribute": "android:text",
          "line": 463,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 472,
          "value": "Do not rely on only one sign. Observe the pest, the affected plant part, and the damage pattern together for better identification."
        }
      ]
    },
    {
      "source": "res/layout/activity_pest_control.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PEST CONTROL"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Learn how to identify common plant pests, understand their causes and characteristics, and practice responsible prevention and control."
        },
        {
          "attribute": "android:text",
          "line": 92,
          "value": "🔍 Pest Identification"
        },
        {
          "attribute": "android:text",
          "line": 100,
          "value": "Learn how to observe plants and identify possible signs of pest activity."
        },
        {
          "attribute": "android:text",
          "line": 123,
          "value": "🐛 Common Pests"
        },
        {
          "attribute": "android:text",
          "line": 131,
          "value": "Explore examples of pests that may affect vegetables, garden plants, and other crops."
        },
        {
          "attribute": "android:text",
          "line": 154,
          "value": "🌿 Causes of Pest Problems"
        },
        {
          "attribute": "android:text",
          "line": 162,
          "value": "Understand environmental and plant conditions that may contribute to pest problems."
        },
        {
          "attribute": "android:text",
          "line": 185,
          "value": "🐞 Pest Characteristics"
        },
        {
          "attribute": "android:text",
          "line": 193,
          "value": "Learn about common behaviors, feeding patterns, and signs associated with plant pests."
        },
        {
          "attribute": "android:text",
          "line": 216,
          "value": "🛡 Pest Prevention"
        },
        {
          "attribute": "android:text",
          "line": 224,
          "value": "Practice simple methods that can help reduce the likelihood of pest problems."
        },
        {
          "attribute": "android:text",
          "line": 248,
          "value": "🌱 Pest Control Techniques"
        },
        {
          "attribute": "android:text",
          "line": 256,
          "value": "Learn practical approaches for managing pests while protecting plants and the surrounding environment."
        }
      ]
    },
    {
      "source": "res/layout/activity_pest_identification.xml",
      "entries": [
        {
          "attribute": "android:contentDescription",
          "line": 26,
          "value": "Back"
        },
        {
          "attribute": "android:text",
          "line": 40,
          "value": "RELEAF"
        },
        {
          "attribute": "android:contentDescription",
          "line": 50,
          "value": "Open RELEAF menu"
        },
        {
          "attribute": "android:text",
          "line": 69,
          "value": "PEST IDENTIFICATION"
        },
        {
          "attribute": "android:text",
          "line": 79,
          "value": "Observe plant damage and visible pest activity before deciding how to manage a pest problem."
        },
        {
          "attribute": "android:text",
          "line": 98,
          "value": "🔍"
        },
        {
          "attribute": "android:text",
          "line": 105,
          "value": "Why Identify Pests?"
        },
        {
          "attribute": "android:text",
          "line": 114,
          "value": "Correct identification is important because different pests may cause different types of damage and may require different management methods."
        },
        {
          "attribute": "android:text",
          "line": 135,
          "value": "🍃 Check the Leaves"
        },
        {
          "attribute": "android:text",
          "line": 143,
          "value": "Look closely at both the upper and lower surfaces of leaves."
        },
        {
          "attribute": "android:text",
          "line": 152,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 161,
          "value": "• Holes in leaves\n• Chewed leaf edges\n• Curling leaves\n• Yellowing or discoloration\n• Sticky material on leaves\n• Tiny insects or eggs underneath leaves"
        },
        {
          "attribute": "android:text",
          "line": 182,
          "value": "🌿 Check Stems and Shoots"
        },
        {
          "attribute": "android:text",
          "line": 190,
          "value": "Some pests gather around young stems, shoots, buds, or branches."
        },
        {
          "attribute": "android:text",
          "line": 199,
          "value": "Look For"
        },
        {
          "attribute": "android:text",
          "line": 208,
          "value": "• Visible insects\n• Damaged stems\n• Weak or distorted new growth\n• Small holes or feeding marks\n• Clusters of insects around tender plant parts"
        },
        {
          "attribute": "android:text",
          "line": 229,
          "value": "🍅 Check Flowers and Fruits"
        },
        {
          "attribute": "android:text",
          "line": 237,
          "value": "Pests may also feed on flowers, developing fruits, and seeds."
        },
        {
          "attribute": "android:text",
          "line": 246,
          "value": "Possible Signs"
        },
        {
          "attribute": "android:text",
          "line": 255,
          "value": "• Holes in fruits\n• Damaged flowers\n• Premature fruit drop\n• Visible insects on fruits or flowers\n• Feeding marks or surface damage"
        },
        {
          "attribute": "android:text",
          "line": 276,
          "value": "🪴 Check the Soil and Plant Base"
        },
        {
          "attribute": "android:text",
          "line": 284,
          "value": "Some pests may hide in soil, mulch, debris, or around the lower parts of plants."
        },
        {
          "attribute": "android:text",
          "line": 293,
          "value": "Observe"
        },
        {
          "attribute": "android:text",
          "line": 302,
          "value": "• Insects near the base of the plant\n• Damaged young stems\n• Disturbed soil\n• Weak seedlings\n• Unusual root or lower-stem damage"
        },
        {
          "attribute": "android:text",
          "line": 323,
          "value": "🕒 Observe at Different Times"
        },
        {
          "attribute": "android:text",
          "line": 331,
          "value": "Some pests may be easier to observe at particular times of day. If you notice damage but cannot see the pest, inspect the plant again later."
        },
        {
          "attribute": "android:text",
          "line": 352,
          "value": "✅ Simple Identification Steps"
        },
        {
          "attribute": "android:text",
          "line": 360,
          "value": "1. Identify which part of the plant is damaged.\n\n2. Observe the type of damage.\n\n3. Look for visible insects, eggs, larvae, or other pest signs.\n\n4. Check nearby plants for similar damage.\n\n5. Observe whether the problem is spreading.\n\n6. Identify the pest as accurately as possible before choosing a control method."
        },
        {
          "attribute": "android:text",
          "line": 381,
          "value": "⚠ Not Every Insect is a Pest"
        },
        {
          "attribute": "android:text",
          "line": 389,
          "value": "Some insects may be harmless or beneficial to the garden. Avoid assuming that every insect found on a plant must be removed."
        },
        {
          "attribute": "android:text",
          "line": 411,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 420,
          "value": "Observe first, identify carefully, and choose an appropriate management method only after understanding the problem."
        }
      ]
    },
    {
      "source": "res/layout/activity_pest_prevention.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PEST PREVENTION"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Good garden practices can reduce the risk of pest problems before they become difficult to manage."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🌱 Keep Plants Healthy"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Healthy plants are generally better able to tolerate environmental stress and minor pest damage."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Basic Practices"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Give plants suitable sunlight.\n• Water according to plant needs.\n• Maintain healthy soil.\n• Provide adequate growing space.\n• Observe plants regularly."
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "🧹 Keep the Garden Clean"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "Unnecessary plant debris and weeds may provide places where some pests can hide or reproduce."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Keep the Area Clean By"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Removing unnecessary weeds.\n• Collecting heavily damaged plant material.\n• Cleaning fallen fruits and leaves when needed.\n• Keeping pathways and planting areas manageable."
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "🔍 Inspect Plants Regularly"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Early detection can make pest problems easier to understand and manage."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Inspect"
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "• Upper leaf surfaces\n• Undersides of leaves\n• Young shoots and stems\n• Flowers and fruits\n• Soil and plant bases"
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "🪴 Check New Plants"
        },
        {
          "attribute": "android:text",
          "line": 236,
          "value": "Inspect new plants before placing them near other plants. This can help prevent accidentally introducing pests into the garden."
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Look For"
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "• Visible insects\n• Eggs or larvae\n• Sticky leaves\n• Leaf damage\n• Unusual spots or discoloration"
        },
        {
          "attribute": "android:text",
          "line": 275,
          "value": "↔ Proper Plant Spacing"
        },
        {
          "attribute": "android:text",
          "line": 283,
          "value": "Giving plants enough space can improve airflow, make inspection easier, and reduce excessive crowding."
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "Spacing requirements depend on the type of plant and its expected mature size."
        },
        {
          "attribute": "android:text",
          "line": 312,
          "value": "💧 Manage Water Properly"
        },
        {
          "attribute": "android:text",
          "line": 320,
          "value": "Avoid keeping the growing area unnecessarily wet. Excess moisture may favor some pests and can also stress plant roots."
        },
        {
          "attribute": "android:text",
          "line": 329,
          "value": "Good Practices"
        },
        {
          "attribute": "android:text",
          "line": 338,
          "value": "• Check soil moisture before watering.\n• Make sure excess water can drain.\n• Adjust watering during rainy periods.\n• Avoid standing water around containers."
        },
        {
          "attribute": "android:text",
          "line": 359,
          "value": "🛠 Keep Tools Clean"
        },
        {
          "attribute": "android:text",
          "line": 367,
          "value": "Clean gardening tools help maintain good garden hygiene, especially after working with damaged or unhealthy plants."
        },
        {
          "attribute": "android:text",
          "line": 388,
          "value": "🐞 Protect Helpful Organisms"
        },
        {
          "attribute": "android:text",
          "line": 396,
          "value": "Not every insect in the garden is harmful. Some organisms may help with pollination or naturally reduce pest populations."
        },
        {
          "attribute": "android:text",
          "line": 405,
          "value": "Identify organisms before deciding whether they need to be controlled."
        },
        {
          "attribute": "android:text",
          "line": 425,
          "value": "✅ Simple Prevention Routine"
        },
        {
          "attribute": "android:text",
          "line": 433,
          "value": "1. Inspect plants regularly.\n\n2. Remove unnecessary weeds and debris.\n\n3. Keep plants properly watered.\n\n4. Maintain appropriate spacing.\n\n5. Check new plants before introducing them.\n\n6. Observe changes in leaves, stems, flowers, and fruits.\n\n7. Identify pests before deciding on a control method."
        },
        {
          "attribute": "android:text",
          "line": 455,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 464,
          "value": "Prevention starts with regular observation, healthy plants, good sanitation, and early identification of problems."
        }
      ]
    },
    {
      "source": "res/layout/activity_pest_techniques.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PEST CONTROL TECHNIQUES"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Use simple and appropriate pest management methods only after identifying the pest and observing the damage."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🔍 1. Observe First"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Before taking action, inspect the affected plant carefully and confirm whether a pest is actually present."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Check"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• What part of the plant is damaged\n• What type of damage is present\n• Whether the pest is visible\n• Whether nearby plants are also affected"
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "✋ 2. Manual Removal"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "For small pest problems, visible pests or eggs may sometimes be removed manually."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Examples"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Remove visible caterpillars when safe to do so.\n• Remove heavily infested leaves when appropriate.\n• Collect fallen fruits that may contain pests.\n• Remove visible egg clusters from affected plant parts."
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "✂ 3. Remove Heavily Damaged Parts"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Removing severely damaged leaves, stems, or fruits may help reduce pest hiding places and make the plant easier to monitor."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Avoid removing healthy plant material unnecessarily."
        },
        {
          "attribute": "android:text",
          "line": 218,
          "value": "💧 4. Gentle Water Removal"
        },
        {
          "attribute": "android:text",
          "line": 226,
          "value": "For some small insects found on sturdy plants, a gentle stream of water may help dislodge pests from leaves and stems."
        },
        {
          "attribute": "android:text",
          "line": 235,
          "value": "Use care with seedlings, delicate leaves, flowers, and fragile stems."
        },
        {
          "attribute": "android:text",
          "line": 255,
          "value": "🛡 5. Physical Barriers"
        },
        {
          "attribute": "android:text",
          "line": 263,
          "value": "Physical barriers can help prevent certain pests from reaching plants when used appropriately."
        },
        {
          "attribute": "android:text",
          "line": 272,
          "value": "Examples"
        },
        {
          "attribute": "android:text",
          "line": 281,
          "value": "• Protective netting\n• Plant covers\n• Screens\n• Simple barriers around young plants"
        },
        {
          "attribute": "android:text",
          "line": 302,
          "value": "🧹 6. Garden Sanitation"
        },
        {
          "attribute": "android:text",
          "line": 310,
          "value": "Keeping the planting area clean can reduce places where some pests hide or reproduce."
        },
        {
          "attribute": "android:text",
          "line": 319,
          "value": "Good Practices"
        },
        {
          "attribute": "android:text",
          "line": 328,
          "value": "• Remove unnecessary weeds.\n• Dispose of heavily damaged plant material responsibly.\n• Remove fallen fruits when necessary.\n• Keep gardening tools clean."
        },
        {
          "attribute": "android:text",
          "line": 349,
          "value": "🌱 7. Improve Plant Health"
        },
        {
          "attribute": "android:text",
          "line": 357,
          "value": "Proper watering, suitable sunlight, healthy soil, and appropriate spacing help reduce plant stress."
        },
        {
          "attribute": "android:text",
          "line": 366,
          "value": "Strong plant care should remain part of pest management even after pests are found."
        },
        {
          "attribute": "android:text",
          "line": 386,
          "value": "🐞 8. Protect Helpful Organisms"
        },
        {
          "attribute": "android:text",
          "line": 394,
          "value": "Some insects and other organisms naturally feed on plant pests or help pollinate plants."
        },
        {
          "attribute": "android:text",
          "line": 403,
          "value": "Avoid removing an organism until you have identified whether it is harmful or beneficial."
        },
        {
          "attribute": "android:text",
          "line": 423,
          "value": "📋 9. Continue Monitoring"
        },
        {
          "attribute": "android:text",
          "line": 431,
          "value": "After applying a control method, continue observing the plant to determine whether the pest problem is decreasing, unchanged, or becoming worse."
        },
        {
          "attribute": "android:text",
          "line": 440,
          "value": "Monitor"
        },
        {
          "attribute": "android:text",
          "line": 449,
          "value": "• New plant damage\n• Number of visible pests\n• New growth\n• Condition of nearby plants"
        },
        {
          "attribute": "android:text",
          "line": 470,
          "value": "✅ Simple Pest Management Process"
        },
        {
          "attribute": "android:text",
          "line": 478,
          "value": "1. Observe the plant.\n\n2. Identify the pest or problem.\n\n3. Determine the amount of damage.\n\n4. Begin with an appropriate low-impact method.\n\n5. Continue monitoring the plant.\n\n6. Adjust the approach only when necessary."
        },
        {
          "attribute": "android:text",
          "line": 499,
          "value": "⚠ Safety Reminder"
        },
        {
          "attribute": "android:text",
          "line": 507,
          "value": "Avoid using unknown substances or unverified mixtures on plants. For any commercial pest-control product, follow the official product label and applicable safety instructions."
        },
        {
          "attribute": "android:text",
          "line": 529,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 538,
          "value": "Identify first, use the least disruptive suitable method, and continue monitoring the plant."
        }
      ]
    },
    {
      "source": "res/layout/activity_plant_care.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PLANT CARE"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Proper plant care helps support healthy growth and reduces avoidable plant stress."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "💧 Watering"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Plants need water, but the amount and frequency depend on the plant, soil, weather, and growing environment."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Good Practices"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Check soil moisture before watering.\n• Water near the base of the plant.\n• Avoid keeping soil constantly waterlogged.\n• Adjust watering during rainy or dry periods."
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "☀ Sunlight"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "Sunlight is important for photosynthesis. Different plants require different amounts of light."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Tips"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Place plants where they receive suitable light.\n• Observe leaves for signs of stress.\n• Avoid moving shade-loving plants suddenly into intense sunlight.\n• Consider nearby buildings or trees that may block light."
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "🪴 Soil Care"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Healthy soil helps provide roots with water, air, nutrients, and physical support."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Good Practices"
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "• Keep soil loose enough for roots and drainage.\n• Avoid excessive compaction.\n• Add suitable organic matter when needed.\n• Make sure containers have drainage holes."
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "🌿 Weed Management"
        },
        {
          "attribute": "android:text",
          "line": 236,
          "value": "Unwanted weeds may compete with garden plants for water, light, space, and nutrients."
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Tips"
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "• Remove weeds regularly.\n• Remove them before they spread seeds when possible.\n• Avoid damaging the roots of the desired plant.\n• Keep the growing area clean."
        },
        {
          "attribute": "android:text",
          "line": 275,
          "value": "👀 Regular Inspection"
        },
        {
          "attribute": "android:text",
          "line": 283,
          "value": "Check plants regularly so changes in appearance can be noticed early."
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "Look For"
        },
        {
          "attribute": "android:text",
          "line": 301,
          "value": "• Yellow or damaged leaves\n• Wilting\n• Unusual spots or discoloration\n• Holes or damaged leaves\n• Visible insects\n• Signs of poor drainage"
        },
        {
          "attribute": "android:text",
          "line": 322,
          "value": "✂ Basic Maintenance"
        },
        {
          "attribute": "android:text",
          "line": 330,
          "value": "Removing dead or severely damaged plant material can help keep the growing area clean and make plants easier to monitor."
        },
        {
          "attribute": "android:text",
          "line": 339,
          "value": "Use clean tools and avoid unnecessary cutting of healthy plant parts."
        },
        {
          "attribute": "android:text",
          "line": 359,
          "value": "✅ Simple Plant Care Routine"
        },
        {
          "attribute": "android:text",
          "line": 367,
          "value": "1. Observe the plant regularly.\n\n2. Check soil moisture.\n\n3. Provide the appropriate amount of water.\n\n4. Check sunlight exposure.\n\n5. Remove weeds and unwanted debris.\n\n6. Look for signs of pests or plant damage.\n\n7. Adjust care according to weather and plant condition."
        },
        {
          "attribute": "android:text",
          "line": 389,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 398,
          "value": "Plant care should be adjusted to the specific plant, its growing environment, and current weather conditions."
        }
      ]
    },
    {
      "source": "res/layout/activity_plant_information.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PLANT INFORMATION"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Learn the basic parts, needs, and growth requirements of plants."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🌱"
        },
        {
          "attribute": "android:text",
          "line": 94,
          "value": "What is a Plant?"
        },
        {
          "attribute": "android:text",
          "line": 103,
          "value": "Plants are living organisms that grow in different environments. Most plants need light, water, air, nutrients, and suitable growing conditions to survive and develop."
        },
        {
          "attribute": "android:text",
          "line": 124,
          "value": "🪴 Roots"
        },
        {
          "attribute": "android:text",
          "line": 132,
          "value": "Roots help anchor the plant in the soil. They also absorb water and dissolved nutrients needed by the plant."
        },
        {
          "attribute": "android:text",
          "line": 153,
          "value": "🌿 Stem"
        },
        {
          "attribute": "android:text",
          "line": 161,
          "value": "The stem supports leaves, flowers, and fruits. It also helps transport water and nutrients between different parts of the plant."
        },
        {
          "attribute": "android:text",
          "line": 182,
          "value": "🍃 Leaves"
        },
        {
          "attribute": "android:text",
          "line": 190,
          "value": "Leaves are important for photosynthesis, the process plants use to make food using light energy, water, and carbon dioxide."
        },
        {
          "attribute": "android:text",
          "line": 211,
          "value": "🌸 Flowers"
        },
        {
          "attribute": "android:text",
          "line": 219,
          "value": "Flowers are reproductive structures found in many plants. After successful pollination and fertilization, some flowers may develop into fruits containing seeds."
        },
        {
          "attribute": "android:text",
          "line": 240,
          "value": "✅ Basic Plant Needs"
        },
        {
          "attribute": "android:text",
          "line": 248,
          "value": "• Light – helps plants produce food through photosynthesis.\n\n• Water – supports plant processes and transports nutrients.\n\n• Air – plants use carbon dioxide during photosynthesis and oxygen during respiration.\n\n• Nutrients – support growth and development.\n\n• Suitable temperature – plants grow best within appropriate temperature ranges.\n\n• Space – roots and stems need enough room to grow."
        },
        {
          "attribute": "android:text",
          "line": 269,
          "value": "☀ Photosynthesis"
        },
        {
          "attribute": "android:text",
          "line": 277,
          "value": "Photosynthesis allows plants to use light energy to make sugars from carbon dioxide and water. Oxygen is released as part of this process."
        },
        {
          "attribute": "android:text",
          "line": 298,
          "value": "🌱 Basic Growth Cycle"
        },
        {
          "attribute": "android:text",
          "line": 306,
          "value": "1. Seed\n\n2. Germination\n\n3. Seedling\n\n4. Vegetative growth\n\n5. Mature plant\n\n6. Flowering and reproduction for plants that produce flowers"
        },
        {
          "attribute": "android:text",
          "line": 327,
          "value": "👀 Observe Plant Condition"
        },
        {
          "attribute": "android:text",
          "line": 335,
          "value": "Regular observation can help identify changes in plant health. Watch for wilting, yellowing leaves, unusual spots, damaged leaves, slow growth, insects, and soil that remains excessively wet or dry."
        },
        {
          "attribute": "android:text",
          "line": 357,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 366,
          "value": "Different plants have different requirements. Knowing the type of plant you are growing helps you provide more appropriate care."
        }
      ]
    },
    {
      "source": "res/layout/activity_plantation_management.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "PLANTATION MANAGEMENT"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Learn about seasonal planting, suitable plants, soil requirements, and proper plant care."
        },
        {
          "attribute": "android:text",
          "line": 92,
          "value": "🌦 Seasonal Planting Guide"
        },
        {
          "attribute": "android:text",
          "line": 100,
          "value": "Learn how planting schedules can be adjusted according to seasonal and climate conditions."
        },
        {
          "attribute": "android:text",
          "line": 123,
          "value": "🌱 Recommended Plants"
        },
        {
          "attribute": "android:text",
          "line": 131,
          "value": "Explore plants that may be suitable for different growing conditions."
        },
        {
          "attribute": "android:text",
          "line": 154,
          "value": "🪴 Soil Requirements"
        },
        {
          "attribute": "android:text",
          "line": 162,
          "value": "Understand the basic soil characteristics needed for healthy plant growth."
        },
        {
          "attribute": "android:text",
          "line": 185,
          "value": "💧 Plant Care"
        },
        {
          "attribute": "android:text",
          "line": 193,
          "value": "Learn basic practices for watering, sunlight, maintenance, and plant health."
        },
        {
          "attribute": "android:text",
          "line": 217,
          "value": "📖 Plant Information"
        },
        {
          "attribute": "android:text",
          "line": 225,
          "value": "Read useful information about plants and their basic growing needs."
        }
      ]
    },
    {
      "source": "res/layout/activity_recommended_plants.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "RECOMMENDED PLANTS"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Examples of useful plants that may be suitable for home gardens and small planting areas."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🥬 Pechay"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Pechay is a leafy vegetable commonly grown in home gardens. It grows relatively quickly and can be planted in garden beds or suitable containers."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Basic Needs"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Adequate sunlight\n• Moist but well-drained soil\n• Regular watering\n• Enough space for leaf development"
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "🍅 Tomato"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "Tomatoes are popular garden plants that can be grown in open soil or large containers with sufficient sunlight and proper support."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Basic Needs"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Good sunlight\n• Well-drained soil\n• Consistent watering\n• Support as the plant grows"
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "🍆 Eggplant"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Eggplant is a common vegetable plant that prefers warm growing conditions and sufficient sunlight."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Basic Needs"
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "• Good sunlight\n• Fertile and well-drained soil\n• Regular watering\n• Space for proper growth"
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "🌱 Okra"
        },
        {
          "attribute": "android:text",
          "line": 236,
          "value": "Okra is suited to warm conditions and can be grown in garden plots with adequate sunlight and drainage."
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Basic Needs"
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "• Full or strong sunlight\n• Well-drained soil\n• Regular watering during dry conditions\n• Adequate spacing"
        },
        {
          "attribute": "android:text",
          "line": 275,
          "value": "🌶 Chili Pepper"
        },
        {
          "attribute": "android:text",
          "line": 283,
          "value": "Chili peppers can be suitable for small gardens and containers when they receive enough sunlight and proper care."
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "Basic Needs"
        },
        {
          "attribute": "android:text",
          "line": 301,
          "value": "• Good sunlight\n• Loose, well-drained soil\n• Moderate watering\n• Protection from prolonged waterlogging"
        },
        {
          "attribute": "android:text",
          "line": 322,
          "value": "🌿 Herbs"
        },
        {
          "attribute": "android:text",
          "line": 330,
          "value": "Some herbs can be practical choices for small home gardens because many can be grown in containers."
        },
        {
          "attribute": "android:text",
          "line": 339,
          "value": "Examples"
        },
        {
          "attribute": "android:text",
          "line": 348,
          "value": "• Basil\n• Oregano\n• Lemongrass\n• Mint"
        },
        {
          "attribute": "android:text",
          "line": 369,
          "value": "✅ Before Choosing a Plant"
        },
        {
          "attribute": "android:text",
          "line": 377,
          "value": "Consider the amount of available sunlight, planting space, water supply, soil condition, local climate, and the time you can provide for plant care."
        },
        {
          "attribute": "android:text",
          "line": 399,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 408,
          "value": "The best plant is one that matches the actual conditions of your growing area and the care you can consistently provide."
        }
      ]
    },
    {
      "source": "res/layout/activity_recyclable_materials.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "RECYCLABLE"
        },
        {
          "attribute": "android:text",
          "line": 78,
          "value": "♻"
        },
        {
          "attribute": "android:text",
          "line": 86,
          "value": "What are Recyclable Materials?"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Recyclable materials are items that can be collected, processed, and transformed into new products instead of being immediately discarded as waste."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Common Examples"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Paper and cardboard\n• Plastic bottles and containers\n• Glass bottles and jars\n• Aluminum cans\n• Tin and steel cans"
        },
        {
          "attribute": "android:text",
          "line": 122,
          "value": "Before Recycling"
        },
        {
          "attribute": "android:text",
          "line": 131,
          "value": "• Empty containers.\n• Remove leftover food or liquids.\n• Keep paper and cardboard dry.\n• Separate recyclable materials properly.\n• Follow local recycling rules."
        },
        {
          "attribute": "android:text",
          "line": 157,
          "value": "♻  View Recyclable Materials"
        },
        {
          "attribute": "android:text",
          "line": 166,
          "value": "See common examples of paper, plastic, glass, and metal recyclables."
        }
      ]
    },
    {
      "source": "res/layout/activity_recyclable.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "RECYCLABLE"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Learn about recyclable waste and materials that can be processed and used again."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "♻"
        },
        {
          "attribute": "android:text",
          "line": 94,
          "value": "What is Recyclable Waste?"
        },
        {
          "attribute": "android:text",
          "line": 103,
          "value": "Recyclable materials are items that can be collected, processed, and transformed into new products instead of immediately becoming waste."
        },
        {
          "attribute": "android:text",
          "line": 124,
          "value": "Common Examples"
        },
        {
          "attribute": "android:text",
          "line": 132,
          "value": "• Paper and cardboard\n• Plastic containers\n• Glass bottles and jars\n• Metal cans\n• Other accepted recyclable materials"
        },
        {
          "attribute": "android:text",
          "line": 157,
          "value": "♻ View Recyclable Materials"
        },
        {
          "attribute": "android:text",
          "line": 166,
          "value": "Learn which common materials can be recycled"
        },
        {
          "attribute": "android:text",
          "line": 188,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 196,
          "value": "Separate recyclable materials from other waste and keep them reasonably clean and dry when possible."
        }
      ]
    },
    {
      "source": "res/layout/activity_recycling_concepts.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "RECYCLING CONCEPTS"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Learn the basic ideas behind reducing waste, reusing materials, and recycling properly."
        },
        {
          "attribute": "android:text",
          "line": 90,
          "value": "♻"
        },
        {
          "attribute": "android:text",
          "line": 100,
          "value": "What is Recycling?"
        },
        {
          "attribute": "android:text",
          "line": 109,
          "value": "Recycling is the process of collecting and processing materials that would otherwise be discarded and turning them into materials that can be used again."
        },
        {
          "attribute": "android:text",
          "line": 120,
          "value": "The 3Rs"
        },
        {
          "attribute": "android:text",
          "line": 129,
          "value": "1. REDUCE"
        },
        {
          "attribute": "android:text",
          "line": 138,
          "value": "Reduce means using fewer materials and avoiding unnecessary waste whenever possible."
        },
        {
          "attribute": "android:text",
          "line": 147,
          "value": "2. REUSE"
        },
        {
          "attribute": "android:text",
          "line": 156,
          "value": "Reuse means using an item again instead of immediately throwing it away."
        },
        {
          "attribute": "android:text",
          "line": 165,
          "value": "3. RECYCLE"
        },
        {
          "attribute": "android:text",
          "line": 174,
          "value": "Recycle means properly separating suitable materials so they can be collected, processed, and made into new products."
        },
        {
          "attribute": "android:text",
          "line": 185,
          "value": "Basic Recycling Cycle"
        },
        {
          "attribute": "android:text",
          "line": 194,
          "value": "1. Waste materials are identified and separated.\n2. Recyclable materials are collected.\n3. Materials are sorted and prepared for processing.\n4. They are processed into usable materials.\n5. New products may be made from the recovered materials."
        },
        {
          "attribute": "android:text",
          "line": 205,
          "value": "Why Recycling Matters"
        },
        {
          "attribute": "android:text",
          "line": 214,
          "value": "• Helps reduce the amount of waste that requires disposal.\n• Helps conserve useful materials.\n• Encourages responsible consumption.\n• Supports cleaner surroundings.\n• Promotes better waste-management habits."
        },
        {
          "attribute": "android:text",
          "line": 225,
          "value": "Responsible Recycling"
        },
        {
          "attribute": "android:text",
          "line": 234,
          "value": "• Segregate recyclable materials correctly.\n• Keep recyclable items as clean and dry as practical.\n• Do not mix food waste with clean recyclables.\n• Reuse materials before disposing of them when practical.\n• Follow the recycling rules available in your local community."
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "Recycling is only one part of responsible waste management. Reducing unnecessary consumption and reusing materials should also be practiced whenever possible."
        }
      ]
    },
    {
      "source": "res/layout/activity_recycling_tips.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "RECYCLING TIPS"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Simple practices for responsible\nwaste handling and recycling."
        },
        {
          "attribute": "android:text",
          "line": 90,
          "value": "♻"
        },
        {
          "attribute": "android:text",
          "line": 100,
          "value": "1. Separate Waste Properly"
        },
        {
          "attribute": "android:text",
          "line": 109,
          "value": "Keep recyclable materials separate from food waste, biodegradable waste, and other residual waste."
        },
        {
          "attribute": "android:text",
          "line": 120,
          "value": "2. Empty Containers"
        },
        {
          "attribute": "android:text",
          "line": 129,
          "value": "Remove leftover food, liquids, and other contents from bottles, cans, jars, and containers before placing them with recyclables."
        },
        {
          "attribute": "android:text",
          "line": 140,
          "value": "3. Keep Recyclables Clean"
        },
        {
          "attribute": "android:text",
          "line": 149,
          "value": "Rinse containers when necessary and keep paper and cardboard as clean and dry as practical."
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "4. Reuse Before Recycling"
        },
        {
          "attribute": "android:text",
          "line": 169,
          "value": "Before throwing an item into a recycling container, consider whether it can still be safely reused for another purpose."
        },
        {
          "attribute": "android:text",
          "line": 180,
          "value": "5. Reduce Single-Use Items"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Use reusable bags, bottles, food containers, and other durable items when practical to reduce unnecessary waste."
        },
        {
          "attribute": "android:text",
          "line": 200,
          "value": "6. Do Not Mix Contaminated Items"
        },
        {
          "attribute": "android:text",
          "line": 209,
          "value": "Greasy, heavily soiled, or contaminated materials can make recycling more difficult. Keep them separate when they are not accepted for recycling."
        },
        {
          "attribute": "android:text",
          "line": 220,
          "value": "7. Flatten When Appropriate"
        },
        {
          "attribute": "android:text",
          "line": 229,
          "value": "Flatten cardboard boxes and suitable containers when appropriate to save space during storage and collection."
        },
        {
          "attribute": "android:text",
          "line": 240,
          "value": "8. Check Local Recycling Rules"
        },
        {
          "attribute": "android:text",
          "line": 249,
          "value": "Different communities may accept different recyclable materials. Follow the collection and segregation guidelines available in your area."
        },
        {
          "attribute": "android:text",
          "line": 260,
          "value": "Practice the 3Rs"
        },
        {
          "attribute": "android:text",
          "line": 269,
          "value": "REDUCE — Use only what you need.\n\nREUSE — Give useful materials another purpose.\n\nRECYCLE — Properly separate recyclable materials."
        },
        {
          "attribute": "android:text",
          "line": 280,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 289,
          "value": "Good recycling begins with correct segregation. Small daily habits can help reduce waste and keep the environment cleaner."
        }
      ]
    },
    {
      "source": "res/layout/activity_seasonal_planting_guide.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "SEASONAL PLANTING GUIDE"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "A simple guide for choosing suitable planting periods and caring for plants under changing seasonal conditions."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "☀ Dry Season"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "During drier months, plants may receive less natural rainfall and can require more careful watering."
        },
        {
          "attribute": "android:text",
          "line": 104,
          "value": "Recommended Practices"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "• Water plants according to their needs.\n• Water during cooler parts of the day when possible.\n• Use mulch to help reduce moisture loss.\n• Check soil moisture before watering again.\n• Protect sensitive young plants from excessive heat."
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "🌧 Rainy Season"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "During periods of frequent rainfall, excess water and poor drainage can affect plant roots and overall plant health."
        },
        {
          "attribute": "android:text",
          "line": 151,
          "value": "Recommended Practices"
        },
        {
          "attribute": "android:text",
          "line": 160,
          "value": "• Make sure planting areas have proper drainage.\n• Avoid unnecessary watering after heavy rain.\n• Check plants for signs of excess moisture.\n• Remove standing water around containers and planting areas.\n• Support plants that may be damaged by strong rain or wind."
        },
        {
          "attribute": "android:text",
          "line": 181,
          "value": "🌱 Before You Plant"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "1. Choose a plant suitable for your location.\n\n2. Check available sunlight.\n\n3. Observe current rainfall and weather conditions.\n\n4. Prepare soil with good drainage.\n\n5. Make sure a reliable water source is available.\n\n6. Leave enough space for the plant to grow."
        },
        {
          "attribute": "android:text",
          "line": 210,
          "value": "🌿 Factors to Consider"
        },
        {
          "attribute": "android:text",
          "line": 218,
          "value": "• Plant type\n• Sunlight availability\n• Water requirements\n• Soil condition\n• Drainage\n• Temperature\n• Rainfall\n• Available planting space"
        },
        {
          "attribute": "android:text",
          "line": 239,
          "value": "👀 Observe Your Plants"
        },
        {
          "attribute": "android:text",
          "line": 247,
          "value": "A planting schedule is only a guide. Continue observing your plants and adjust watering, protection, and maintenance according to actual weather and plant conditions."
        },
        {
          "attribute": "android:text",
          "line": 269,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 278,
          "value": "Successful planting depends not only on the season, but also on the needs of the plant, soil condition, water availability, and local weather."
        }
      ]
    },
    {
      "source": "res/layout/activity_soil_requirements.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "SOIL REQUIREMENTS"
        },
        {
          "attribute": "android:text",
          "line": 68,
          "value": "Healthy soil provides plants with support, water, air, and nutrients needed for proper growth."
        },
        {
          "attribute": "android:text",
          "line": 87,
          "value": "🌱 Why Soil Matters"
        },
        {
          "attribute": "android:text",
          "line": 95,
          "value": "Soil anchors plant roots and helps provide water, oxygen, and nutrients. Good soil conditions support strong roots and healthier plant development."
        },
        {
          "attribute": "android:text",
          "line": 116,
          "value": "💧 Good Drainage"
        },
        {
          "attribute": "android:text",
          "line": 124,
          "value": "Most garden plants need soil that can hold enough moisture while allowing excess water to drain away."
        },
        {
          "attribute": "android:text",
          "line": 133,
          "value": "Signs of poor drainage may include:"
        },
        {
          "attribute": "android:text",
          "line": 142,
          "value": "• Water remaining on the soil surface\n• Very muddy soil for long periods\n• Weak or yellowing plants\n• Unhealthy or damaged roots"
        },
        {
          "attribute": "android:text",
          "line": 163,
          "value": "🪴 Soil Texture"
        },
        {
          "attribute": "android:text",
          "line": 171,
          "value": "Sandy Soil"
        },
        {
          "attribute": "android:text",
          "line": 180,
          "value": "Feels coarse and usually drains water quickly. It may dry out faster and may need more frequent monitoring."
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "Clay Soil"
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "Has very fine particles and can hold more water. Heavy clay may become compacted and drain slowly."
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "Loamy Soil"
        },
        {
          "attribute": "android:text",
          "line": 216,
          "value": "A balanced soil mixture that can provide both moisture retention and drainage. Many garden plants grow well in loamy soil."
        },
        {
          "attribute": "android:text",
          "line": 237,
          "value": "🍂 Organic Matter"
        },
        {
          "attribute": "android:text",
          "line": 245,
          "value": "Adding suitable organic matter, such as properly prepared compost, can help improve soil structure and contribute nutrients to the soil."
        },
        {
          "attribute": "android:text",
          "line": 254,
          "value": "Possible benefits include:"
        },
        {
          "attribute": "android:text",
          "line": 263,
          "value": "• Improved soil structure\n• Better moisture management\n• Added organic nutrients\n• Support for soil organisms"
        },
        {
          "attribute": "android:text",
          "line": 284,
          "value": "💦 Soil Moisture"
        },
        {
          "attribute": "android:text",
          "line": 292,
          "value": "Different plants require different amounts of water. Soil should generally provide enough moisture without remaining continuously waterlogged."
        },
        {
          "attribute": "android:text",
          "line": 301,
          "value": "Tip: Check the soil before watering instead of following the same watering schedule regardless of conditions."
        },
        {
          "attribute": "android:text",
          "line": 321,
          "value": "🌿 Basic Soil Preparation"
        },
        {
          "attribute": "android:text",
          "line": 329,
          "value": "1. Remove unwanted weeds and debris.\n\n2. Loosen compacted soil carefully.\n\n3. Check whether water can drain properly.\n\n4. Add suitable organic matter when needed.\n\n5. Level and prepare the planting area.\n\n6. Match the soil condition to the needs of the plant."
        },
        {
          "attribute": "android:text",
          "line": 351,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 360,
          "value": "There is no single soil type that is perfect for every plant. Always consider the specific needs of the plant you are growing."
        }
      ]
    },
    {
      "source": "res/layout/activity_terms.xml",
      "entries": [
        {
          "attribute": "android:contentDescription",
          "line": 24,
          "value": "Back"
        },
        {
          "attribute": "android:text",
          "line": 36,
          "value": "RELEAF"
        },
        {
          "attribute": "android:contentDescription",
          "line": 46,
          "value": "Open RELEAF menu"
        },
        {
          "attribute": "android:text",
          "line": 62,
          "value": "TERMS & CONDITION"
        },
        {
          "attribute": "android:text",
          "line": 82,
          "value": "Welcome to the Waste and Plantation Management Application. By using this application, you agree to the following Terms and Conditions."
        },
        {
          "attribute": "android:text",
          "line": 90,
          "value": "1. Purpose of the Application"
        },
        {
          "attribute": "android:text",
          "line": 99,
          "value": "This application provides educational information and guides about waste management and plantation management. It aims to help users learn proper waste segregation, recycling, disposal, planting practices, and basic plant care."
        },
        {
          "attribute": "android:text",
          "line": 108,
          "value": "2. Educational Use"
        },
        {
          "attribute": "android:text",
          "line": 117,
          "value": "The information provided in this application is intended for educational and informational purposes. Users are encouraged to consider their local environmental conditions and applicable guidelines when applying the information."
        },
        {
          "attribute": "android:text",
          "line": 126,
          "value": "3. Waste Management"
        },
        {
          "attribute": "android:text",
          "line": 135,
          "value": "Users are encouraged to practice proper waste segregation, recycling, and disposal. The application does not replace official waste-management rules or regulations implemented by local authorities."
        },
        {
          "attribute": "android:text",
          "line": 144,
          "value": "4. Plantation Management"
        },
        {
          "attribute": "android:text",
          "line": 153,
          "value": "The application provides general information about planting, including suitable planting periods, soil conditions, sunlight, watering, and basic plant care. Results may vary depending on environmental conditions and location."
        },
        {
          "attribute": "android:text",
          "line": 162,
          "value": "5. User Responsibility"
        },
        {
          "attribute": "android:text",
          "line": 171,
          "value": "Users are responsible for properly applying the information provided by the application. Appropriate safety precautions should always be observed when handling waste, gardening tools, plants, or other materials."
        },
        {
          "attribute": "android:text",
          "line": 180,
          "value": "6. Accuracy of Information"
        },
        {
          "attribute": "android:text",
          "line": 189,
          "value": "We aim to provide reliable and useful information. However, environmental and plantation conditions may vary. Therefore, we cannot guarantee that all recommendations will produce the same results in every location or situation."
        },
        {
          "attribute": "android:text",
          "line": 198,
          "value": "7. Offline Access"
        },
        {
          "attribute": "android:text",
          "line": 207,
          "value": "The application may provide its educational resources without an internet connection. Some information or features may only be updated when a newer version of the application is installed."
        },
        {
          "attribute": "android:text",
          "line": 216,
          "value": "8. Changes to the Terms"
        },
        {
          "attribute": "android:text",
          "line": 225,
          "value": "These Terms and Conditions may be updated when necessary to improve the application, its content, or its features."
        },
        {
          "attribute": "android:text",
          "line": 234,
          "value": "9. Acceptance of Terms"
        },
        {
          "attribute": "android:text",
          "line": 243,
          "value": "By using this application, you acknowledge that you have read, understood, and agreed to these Terms and Conditions."
        },
        {
          "attribute": "android:text",
          "line": 252,
          "value": "Thank you for using the Waste and Plantation Management Application and for supporting responsible environmental practices."
        }
      ]
    },
    {
      "source": "res/layout/activity_video.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 35,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 44,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 60,
          "value": "VIDEO"
        },
        {
          "attribute": "android:text",
          "line": 79,
          "value": "🏠"
        },
        {
          "attribute": "android:text",
          "line": 90,
          "value": "🖼"
        },
        {
          "attribute": "android:text",
          "line": 101,
          "value": "▶"
        },
        {
          "attribute": "android:text",
          "line": 113,
          "value": "🔔"
        },
        {
          "attribute": "android:text",
          "line": 138,
          "value": "▶"
        },
        {
          "attribute": "android:text",
          "line": 146,
          "value": "Environmental Videos"
        },
        {
          "attribute": "android:text",
          "line": 156,
          "value": "Educational videos about waste management, plantation, plant care, and pest control will be displayed here."
        }
      ]
    },
    {
      "source": "res/layout/activity_waste_classification.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "WASTE CLASSIFICATION"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Select a type of waste to learn more about its characteristics and examples."
        },
        {
          "attribute": "android:text",
          "line": 93,
          "value": "🌿"
        },
        {
          "attribute": "android:text",
          "line": 99,
          "value": "Biodegradable"
        },
        {
          "attribute": "android:text",
          "line": 109,
          "value": "Waste that can naturally decompose through biological processes."
        },
        {
          "attribute": "android:text",
          "line": 134,
          "value": "🗑"
        },
        {
          "attribute": "android:text",
          "line": 140,
          "value": "Non-Biodegradable"
        },
        {
          "attribute": "android:text",
          "line": 150,
          "value": "Waste that does not easily decompose naturally."
        },
        {
          "attribute": "android:text",
          "line": 176,
          "value": "♻"
        },
        {
          "attribute": "android:text",
          "line": 183,
          "value": "Recyclable"
        },
        {
          "attribute": "android:text",
          "line": 193,
          "value": "Materials that can be collected, processed, and used again."
        }
      ]
    },
    {
      "source": "res/layout/activity_waste_management.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "WASTE MANAGEMENT"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Learn proper waste classification, segregation, recycling, and responsible waste-management practices."
        },
        {
          "attribute": "android:text",
          "line": 92,
          "value": "Waste Classification"
        },
        {
          "attribute": "android:text",
          "line": 100,
          "value": "Learn the different types of waste and how they are classified."
        },
        {
          "attribute": "android:text",
          "line": 123,
          "value": "Waste Segregation"
        },
        {
          "attribute": "android:text",
          "line": 131,
          "value": "Learn how to separate waste correctly before disposal."
        },
        {
          "attribute": "android:text",
          "line": 154,
          "value": "Recyclable Materials"
        },
        {
          "attribute": "android:text",
          "line": 162,
          "value": "Identify materials that can be reused or recycled."
        },
        {
          "attribute": "android:text",
          "line": 185,
          "value": "Recycling Concepts"
        },
        {
          "attribute": "android:text",
          "line": 193,
          "value": "Understand basic recycling concepts and responsible material use."
        },
        {
          "attribute": "android:text",
          "line": 217,
          "value": "Recycling Tips"
        },
        {
          "attribute": "android:text",
          "line": 225,
          "value": "Practical tips for reducing waste and improving recycling habits."
        }
      ]
    },
    {
      "source": "res/layout/activity_waste_segregation.xml",
      "entries": [
        {
          "attribute": "android:text",
          "line": 23,
          "value": "←"
        },
        {
          "attribute": "android:text",
          "line": 34,
          "value": "RELEAF"
        },
        {
          "attribute": "android:text",
          "line": 43,
          "value": "☰"
        },
        {
          "attribute": "android:text",
          "line": 58,
          "value": "WASTE SEGREGATION"
        },
        {
          "attribute": "android:text",
          "line": 70,
          "value": "Proper waste segregation means separating different types of waste before collection or disposal."
        },
        {
          "attribute": "android:text",
          "line": 92,
          "value": "🗑️"
        },
        {
          "attribute": "android:text",
          "line": 99,
          "value": "Why Segregate Waste?"
        },
        {
          "attribute": "android:text",
          "line": 108,
          "value": "Waste segregation helps keep recyclable and biodegradable materials separate from other waste. It also makes waste handling cleaner, safer, and more organized."
        },
        {
          "attribute": "android:text",
          "line": 119,
          "value": "1. Biodegradable Waste"
        },
        {
          "attribute": "android:text",
          "line": 128,
          "value": "Examples:\n• Fruit and vegetable scraps\n• Leftover food\n• Leaves and grass\n• Eggshells\n• Other suitable organic materials"
        },
        {
          "attribute": "android:text",
          "line": 139,
          "value": "2. Recyclable Waste"
        },
        {
          "attribute": "android:text",
          "line": 148,
          "value": "Examples:\n• Paper and cardboard\n• Plastic bottles\n• Glass bottles and jars\n• Aluminum and metal cans\n• Other accepted recyclable materials"
        },
        {
          "attribute": "android:text",
          "line": 159,
          "value": "3. Residual or Other Waste"
        },
        {
          "attribute": "android:text",
          "line": 168,
          "value": "Examples may include:\n• Contaminated wrappers\n• Used tissues\n• Materials that cannot be composted or recycled locally\n• Other properly identified residual waste"
        },
        {
          "attribute": "android:text",
          "line": 179,
          "value": "Simple Segregation Steps"
        },
        {
          "attribute": "android:text",
          "line": 188,
          "value": "1. Identify the type of waste.\n2. Separate biodegradable, recyclable, and residual materials.\n3. Keep recyclables as clean and dry as practical.\n4. Place each type in its proper container.\n5. Follow local waste collection rules."
        },
        {
          "attribute": "android:text",
          "line": 199,
          "value": "Avoid Mixing Waste"
        },
        {
          "attribute": "android:text",
          "line": 208,
          "value": "When food waste, liquids, and other contaminants are mixed with recyclable materials, recycling becomes more difficult. Segregating waste at the source helps prevent this problem."
        },
        {
          "attribute": "android:text",
          "line": 219,
          "value": "Remember"
        },
        {
          "attribute": "android:text",
          "line": 228,
          "value": "Segregation starts where waste is generated. Separating waste correctly at home, school, or work makes proper waste management easier."
        }
      ]
    }
  ]
};

export default appContent;
