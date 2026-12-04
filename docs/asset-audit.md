# RELEAF — Android Asset Audit

## Scope

Milestone 2: Android Assets and Data Parity.

The original Android source remains read-only. The website
retains its existing design and protected images.

## Inventory

| Resource | Count |
|---|---:|
| Java files | 68 |
| XML files including Manifest | 120 |
| Referenced resources | 193 |
| Physical PNG files | 196 |
| Distinct PNG filenames | 188 |
| Referenced PNG resources | 143 |
| Referenced physical PNG copies | 150 |
| Unreferenced distinct PNG names | 45 |
| Unreferenced physical PNG files | 46 |
| XML vector icons | 21 |
| XML shapes/selectors | 23 |
| XML composites | 5 |
| Known unresolved resources | 1 |

## Duplicate decisions

| Resource | Selected source | Reason |
|---|---|---|
| plant_border_design | res/drawable/plant_border_design.png | All six versions are byte-identical |
| soil_loam | res/drawable-nodpi/soil_loam.png | Explicit user selection |
| soil_nutrients | res/drawable-nodpi/soil_nutrients.png | Explicit user selection |

The selected soil loam image is 440 x 421 pixels,
264932 bytes.

The selected soil nutrients image is 429 x 440 pixels,
242029 bytes.

No PNG was resized, recompressed or converted.

## Protected website images

| Image | Android comparison | Decision |
|---|---|---|
| ic_greeting_bird.png | Identical | Retain website file |
| releaf_logo_wordmark.png | Different | Retain website file |
| splash_bottom_art.png | Identical | Retain website file |

The Android wordmark differs from the existing website
wordmark. This is an intentional approved exception.

## Missing logo

releaf_logo was not found as a standalone drawable
after examining the resource tree.

The name found inside releaf_splash_mark_vector.xml
is not a standalone drawable resource.

No substitution has been performed.

## XML resources

All 21 ordinary path-based vector icons were converted
to standalone SVG files.

The audited vectors do not require gradient, trim-path,
theme-attribute, group or clipping conversions.

Android color references were resolved during conversion.

The 23 shapes and selectors are CSS implementation
references only. They were not copied as images.

Five composite and launcher resources remain deferred
for later implementation.

## Image optimization

Twelve Android source PNG files exceed 300000 bytes.

Five of those files are unreferenced and excluded.

Seven are referenced, including the existing greeting
bird image, four quote banners, the recycling symbol,
and the soil pH image.

Future optimization may consider responsive image sizes,
lazy loading, WebP or AVIF alternatives, and measured
loading performance.

Optimization requires separate approval. Preserve the
original PNG files.

## Local copy execution results

| Operation | Actual |
|---|---:|
| New PNG copies | 141 |
| SVG conversions | 21 |
| New image files | 162 |
| Referenced protected PNGs retained | 2 |
| Data image paths checked | 137 |
| Missing data image paths | 0 |
| Existing images overwritten | 0 |
| Unreferenced PNGs copied | 0 |
| Android source files written | 0 |
| PNG recompression operations | 0 |
| PNG resizing operations | 0 |

## Known limitations

Asset licensing and redistribution permissions have
not been independently verified.

SVG appearance has not been visually reviewed in the
browser.

Full website integration and route testing belong to
later milestones.

## Appendix A — Original read-only audit evidence

The following local report includes source paths,
dimensions, sizes, SHA-256 hashes, duplicate comparisons,
vector features, source references, and CSS resource usage.

Some table border characters may reflect Windows terminal
encoding. The numerical results remain readable.

~~~text
ANDROID ASSET AUDIT
Source: C:\Users\aldrich\Downloads\Releaf_final\Re_Leaf\app\src\main
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé (index)                  Γöé Values Γöé
Γö£ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö╝ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöñ
Γöé javaFiles                Γöé 68     Γöé
Γöé xmlFiles                 Γöé 120    Γöé
Γöé referencedResources      Γöé 193    Γöé
Γöé physicalImageFiles       Γöé 196    Γöé
Γöé physicalPngFiles         Γöé 196    Γöé
Γöé distinctPngNames         Γöé 188    Γöé
Γöé referencedPngResources   Γöé 143    Γöé
Γöé referencedPngCopies      Γöé 150    Γöé
Γöé unreferencedPhysicalPngs Γöé 46     Γöé
Γöé unreferencedDistinctPngs Γöé 45     Γöé
Γöé xmlVectors               Γöé 21     Γöé
Γöé xmlShapesAndSelectors    Γöé 23     Γöé
Γöé xmlComposites            Γöé 5      Γöé
Γöé otherImageResources      Γöé 0      Γöé
Γöé unresolvedResources      Γöé 1      Γöé
Γöé duplicateGroups          Γöé 3      Γöé
Γöé pngsOver300KB            Γöé 12     Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö┤ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ

RELEAF_LOGO SEARCH
NOT FOUND as a standalone drawable resource
XML name marker: res/drawable/releaf_splash_mark_vector.xml:5
No replacement logo will be selected.

DUPLICATE RESOURCE REPORT

drawable:plant_border_design
res/drawable/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-hdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-mdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
Identical: YES
Recommended: res/drawable-hdpi/plant_border_design.png

drawable:soil_loam
res/drawable/soil_loam.png | dimensions=153x146 | bytes=38590 | sha256=be3c3363b8ba7a7ecd0bd3e761ab8846bc469ccb839f8c0cc8067bc9e212040a
res/drawable-nodpi/soil_loam.png | dimensions=440x421 | bytes=264932 | sha256=98ee9b274d0e2a8e0815401fde502549618edf3bf6101559748038a03692d240
Identical: NO
Recommended: res/drawable-nodpi/soil_loam.png
USER CHOICE REQUIRED. No variant selected.

drawable:soil_nutrients
res/drawable/soil_nutrients.png | dimensions=143x147 | bytes=31824 | sha256=23b0e4abd65ac7a025c8c13afd42ab9cf273b83dde07a414df1a40856946af2c
res/drawable-nodpi/soil_nutrients.png | dimensions=429x440 | bytes=242029 | sha256=cce8ba7f90fa2e0a29bcbb8dadc2ee572581951ec2c3869e2742cb734189344b
Identical: NO
Recommended: res/drawable-nodpi/soil_nutrients.png
USER CHOICE REQUIRED. No variant selected.

PROTECTED WEBSITE IMAGES

img/banners/ic_greeting_bird.png
Website: img/banners/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
Android: res/drawable-nodpi/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
SHA-256 match: YES
Action: NEVER OVERWRITE

img/banners/releaf_logo_wordmark.png
Website: img/banners/releaf_logo_wordmark.png | dimensions=2000x2000 | bytes=111944 | sha256=021d764d23eec2e5cf8e49029be248927e22c15dddd4bf5a413785ca97422800
Android: res/drawable-nodpi/releaf_logo_wordmark.png | dimensions=906x310 | bytes=92107 | sha256=7e9d41a7a2d687122e56d018ec4e419e6ff8cdd6926f62a6823a7ef9eb365df8
SHA-256 match: NO
Action: NEVER OVERWRITE

img/banners/splash_bottom_art.png
Website: img/banners/splash_bottom_art.png | dimensions=402x244 | bytes=133258 | sha256=9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6
Android: res/drawable-nodpi/splash_bottom_art.png | dimensions=402x244 | bytes=133258 | sha256=9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6
SHA-256 match: YES
Action: NEVER OVERWRITE

XML VECTOR REPORT
res/drawable/ic_arrow_back_white_24.xml | convertible
{"colorReferences":["@color/white"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_arrow_forward_dark_20.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_bug_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_camera_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_camera_white_24.xml | convertible
{"colorReferences":["@color/white"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_chevron_right_20.xml | convertible
{"colorReferences":["@color/releaf_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_close_24.xml | convertible
{"colorReferences":["@color/black"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_delete_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_faq_expand_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_home_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_menu_24.xml | convertible
{"colorReferences":["@color/black"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_menu_close_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_notifications_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_overview_chevron.xml | convertible
{"colorReferences":["@color/releaf_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_photo_library_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_plant_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_play_20.xml | convertible
{"colorReferences":["@color/black"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_profile_faceless.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_recycling_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_search_18.xml | convertible
{"colorReferences":["@color/releaf_search_icon"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_video_camera_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}

ALL REFERENCED RESOURCES

drawable:aluminum | PNG
Destination: img/waste/aluminum.png
res/drawable/aluminum.png | dimensions=155x110 | bytes=23553 | sha256=8f9f1a4517aeba8c2ca21c1902531aebebc7cda1e8739a7f8a6132fe88dbe3e5
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:29

drawable:animal_waste | PNG
Destination: img/waste/animal_waste.png
res/drawable/animal_waste.png | dimensions=151x110 | bytes=18633 | sha256=5475284af9a14318f69b2793f719322773215038a309a9cd1eb5fad8e24a3060
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:38

drawable:batteries | PNG
Destination: img/waste/batteries.png
res/drawable/batteries.png | dimensions=99x83 | bytes=9208 | sha256=7aeec45848af438123f4ae3e11cf0cbe5a673e2e9c4eeecc72a476c31272029c
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:29

drawable:bg_back_button | XML-shape-selector
Destination: not an image destination
res/drawable/bg_back_button.xml | dimensions=N/A | bytes=494 | sha256=86dae51ff55ed77e07a65200b7a88dd12e57607f5029351ca8aa2403c8874686
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:200
  res/layout/activity_pest_identification.xml:31
  res/layout/activity_terms.xml:29

drawable:bg_dark_panel | XML-shape-selector
Destination: not an image destination
res/drawable/bg_dark_panel.xml | dimensions=N/A | bytes=397 | sha256=cb5f99ae6c3abf46e739ba0117b658e0c4eeb634f7846d71d2e20c43e757fc1a
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:231
  java/com/example/releaf/ui/ReleafBaseActivity.java:771
  java/com/example/releaf/ui/ReleafBaseActivity.java:795

drawable:bg_faq_answer | XML-shape-selector
Destination: not an image destination
res/drawable/bg_faq_answer.xml | dimensions=N/A | bytes=280 | sha256=775b8be72b9bae45b28254ae3faa5d78503814c7f3a8b76d597620339453e4de
Referenced by:
  java/com/example/releaf/info/FAQActivity.java:301

drawable:bg_faq_expand | XML-shape-selector
Destination: not an image destination
res/drawable/bg_faq_expand.xml | dimensions=N/A | bytes=180 | sha256=c91d2c99d588259c8fb9ddbb10bf39dfb43f34f912f16187666b3570894d89c9
Referenced by:
  java/com/example/releaf/info/FAQActivity.java:273

drawable:bg_get_started_arrow | XML-shape-selector
Destination: not an image destination
res/drawable/bg_get_started_arrow.xml | dimensions=N/A | bytes=174 | sha256=4b0af3c97d680aa00a77d0098517008b6f03f4cea35d5d19817f95d7a9248155
Referenced by:
  res/layout/activity_main.xml:67

drawable:bg_green_button | XML-shape-selector
Destination: not an image destination
res/drawable/bg_green_button.xml | dimensions=N/A | bytes=760 | sha256=95335ee47031ef20ac9bea4dff3f371a76cd64772653d0742c5e95a3e2471842
Referenced by:
  java/com/example/releaf/activities/ProfileActivity.java:507
  java/com/example/releaf/activities/ProfileSetupActivity.java:424
  java/com/example/releaf/media/ImageActivity.java:89
  java/com/example/releaf/media/NotificationActivity.java:89
  java/com/example/releaf/media/VideoActivity.java:139
  java/com/example/releaf/plantation/PlantDetailActivity.java:112
  java/com/example/releaf/plantation/SeasonDetailActivity.java:29
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:43
  java/com/example/releaf/ui/ReleafBaseActivity.java:406
  java/com/example/releaf/ui/ReleafBaseActivity.java:711
  java/com/example/releaf/waste/WasteClassificationActivity.java:44
  java/com/example/releaf/waste/WasteSegregationActivity.java:53
  res/layout/activity_get_started.xml:52
  res/layout/activity_home.xml:98
  res/layout/activity_home.xml:109
  res/layout/activity_home.xml:120
  res/layout/activity_home.xml:132
  res/layout/activity_image.xml:85
  res/layout/activity_image.xml:96
  res/layout/activity_image.xml:107
  res/layout/activity_image.xml:119
  res/layout/activity_main.xml:48
  res/layout/activity_notification.xml:83
  res/layout/activity_notification.xml:94
  res/layout/activity_notification.xml:105
  res/layout/activity_notification.xml:117
  res/layout/activity_video.xml:85
  res/layout/activity_video.xml:96
  res/layout/activity_video.xml:107
  res/layout/activity_video.xml:119

drawable:bg_green_card | XML-shape-selector
Destination: not an image destination
res/drawable/bg_green_card.xml | dimensions=N/A | bytes=382 | sha256=d794d917499b05edd24ceec98ef0e1d94363e0f9de6530670e32022c5cdff1cb
Referenced by:
  res/layout/activity_common_pests.xml:413
  res/layout/activity_pest_causes.xml:439
  res/layout/activity_pest_characteristics.xml:459
  res/layout/activity_pest_identification.xml:407
  res/layout/activity_pest_prevention.xml:451
  res/layout/activity_pest_techniques.xml:525
  res/layout/activity_plant_care.xml:385
  res/layout/activity_plant_information.xml:353
  res/layout/activity_recommended_plants.xml:395
  res/layout/activity_recyclable_materials.xml:150
  res/layout/activity_recyclable.xml:150
  res/layout/activity_seasonal_planting_guide.xml:265
  res/layout/activity_seasonal_planting.xml:178
  res/layout/activity_soil_requirements.xml:347

drawable:bg_home_card | XML-shape-selector
Destination: not an image destination
res/drawable/bg_home_card.xml | dimensions=N/A | bytes=986 | sha256=f47a584f7128a398e4fa33914b6e939eeba9cd31f4111d9776d58b8507b95e9e
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:490

drawable:bg_home_nav_item | XML-shape-selector
Destination: not an image destination
res/drawable/bg_home_nav_item.xml | dimensions=N/A | bytes=519 | sha256=c75766f893b9ba30107fa0ad327e6bd50ccc4caf5097cc84bf98d2aa11be6c49
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:608

drawable:bg_home_navigation | XML-shape-selector
Destination: not an image destination
res/drawable/bg_home_navigation.xml | dimensions=N/A | bytes=298 | sha256=92f2edfec716b4ec87ffc99e098d0593d5dd53d65a3b49954ea9ab427f47bf75
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:527

drawable:bg_home_search | XML-shape-selector
Destination: not an image destination
res/drawable/bg_home_search.xml | dimensions=N/A | bytes=217 | sha256=b4ccf78764e541fceb21febea67106efbcc12f0a7a882992f45269a5476ba0e5
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:274

drawable:bg_home_shortcut | XML-shape-selector
Destination: not an image destination
res/drawable/bg_home_shortcut.xml | dimensions=N/A | bytes=222 | sha256=c0f9725749400ba036798f14e420117cd8de20ad0c68f0c4159453b07b85d931
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:336

drawable:bg_menu_close | XML-shape-selector
Destination: not an image destination
res/drawable/bg_menu_close.xml | dimensions=N/A | bytes=257 | sha256=ff5e879c100ec558f4e90da1795adf3417c7a7cf1454a444fc8df4ff1f18b0e5
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:90
  java/com/example/releaf/ui/ReleafBaseActivity.java:286

drawable:bg_menu_panel | XML-shape-selector
Destination: not an image destination
res/drawable/bg_menu_panel.xml | dimensions=N/A | bytes=196 | sha256=10c8a4067819c4eb91fb9b844ae41962f2270f7525460f63cf23194793ef5fa8
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:49
  java/com/example/releaf/ui/ReleafBaseActivity.java:249

drawable:bg_menu_pill | XML-shape-selector
Destination: not an image destination
res/drawable/bg_menu_pill.xml | dimensions=N/A | bytes=554 | sha256=adf19524c6bf7385fbcb18b2d760b4575f8aae3bc62e522c651a811730e85dfb
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:199
  java/com/example/releaf/info/MenuActivity.java:217
  java/com/example/releaf/ui/ReleafBaseActivity.java:349
  java/com/example/releaf/ui/ReleafBaseActivity.java:368

drawable:bg_menu_shadow | XML-shape-selector
Destination: not an image destination
res/drawable/bg_menu_shadow.xml | dimensions=N/A | bytes=277 | sha256=5e80436e848ccb51ef8f3064ea4a23cd647a99b4774ae42c75bcde0926b88836
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:59

drawable:bg_nav_button | XML-shape-selector
Destination: not an image destination
res/drawable/bg_nav_button.xml | dimensions=N/A | bytes=753 | sha256=084d5170ea3f710cdb271f3d84bcf2b91d3024ae4bab2745a47546e7174be415
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:908

drawable:bg_overview_card | XML-shape-selector
Destination: not an image destination
res/drawable/bg_overview_card.xml | dimensions=N/A | bytes=837 | sha256=f69f035b99470ad1f84626e700fa65326acffb51cfd748e7df13c9caf5be93e0
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:484

drawable:bg_releaf_gradient | XML-shape-selector
Destination: not an image destination
res/drawable/bg_releaf_gradient.xml | dimensions=N/A | bytes=309 | sha256=94fb1189ef5f5358bea745c1ee79151825532e064d30f845832a106f0dafbb30
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:58
  java/com/example/releaf/activities/ProfileSetupActivity.java:167
  java/com/example/releaf/activities/ProfileSetupActivity.java:213
  java/com/example/releaf/ui/ReleafBaseActivity.java:102
  java/com/example/releaf/ui/ReleafBaseActivity.java:139
  res/layout/activity_about.xml:5
  res/layout/activity_biodegradable.xml:6
  res/layout/activity_common_pests.xml:6
  res/layout/activity_faq.xml:5
  res/layout/activity_get_started.xml:6
  res/layout/activity_home.xml:6
  res/layout/activity_image.xml:6
  res/layout/activity_main.xml:7
  res/layout/activity_non_biodegradable.xml:6
  res/layout/activity_notification.xml:6
  res/layout/activity_pest_causes.xml:6
  res/layout/activity_pest_characteristics.xml:6
  res/layout/activity_pest_control.xml:6
  res/layout/activity_pest_identification.xml:6
  res/layout/activity_pest_prevention.xml:6
  res/layout/activity_pest_techniques.xml:6
  res/layout/activity_plant_care.xml:6
  res/layout/activity_plant_information.xml:6
  res/layout/activity_plantation_management.xml:6
  res/layout/activity_recommended_plants.xml:6
  res/layout/activity_recyclable_materials.xml:6
  res/layout/activity_recyclable.xml:6
  res/layout/activity_recycling_concepts.xml:6
  res/layout/activity_recycling_tips.xml:6
  res/layout/activity_seasonal_planting_guide.xml:6
  res/layout/activity_seasonal_planting.xml:6
  res/layout/activity_soil_requirements.xml:6
  res/layout/activity_terms.xml:5
  res/layout/activity_video.xml:6
  res/layout/activity_waste_classification.xml:6
  res/layout/activity_waste_management.xml:6
  res/layout/activity_waste_segregation.xml:6
  res/values/themes.xml:12
  res/values-night/themes.xml:12

drawable:bg_search | XML-shape-selector
Destination: not an image destination
res/drawable/bg_search.xml | dimensions=N/A | bytes=329 | sha256=84b16527b074c808965fd4c8d211f21fc3bcb3598531119d36db70bf7a3337d7
Referenced by:
  java/com/example/releaf/activities/ProfileSetupActivity.java:363
  java/com/example/releaf/ui/ReleafBaseActivity.java:842

drawable:bg_search_result | XML-shape-selector
Destination: not an image destination
res/drawable/bg_search_result.xml | dimensions=N/A | bytes=721 | sha256=7c1767b2d1b486de4a9889aa1278e05381bb3df7f1bcad2d61a427e83c463ae9
Referenced by:
  java/com/example/releaf/ui/LiveSearchController.java:189

drawable:bg_white_card | XML-shape-selector
Destination: not an image destination
res/drawable/bg_white_card.xml | dimensions=N/A | bytes=461 | sha256=68170a7017b8e80149c1976dde7c18f1fd12e484ad73f9cde2acaa69d1089d7b
Referenced by:
  java/com/example/releaf/info/TermsActivity.java:197
  java/com/example/releaf/ui/LiveSearchController.java:74
  java/com/example/releaf/ui/ReleafBaseActivity.java:380
  java/com/example/releaf/ui/ReleafBaseActivity.java:783
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:67
  java/com/example/releaf/waste/WasteExamplesBaseActivity.java:71
  res/layout/activity_about.xml:66
  res/layout/activity_biodegradable.xml:72
  res/layout/activity_common_pests.xml:83
  res/layout/activity_common_pests.xml:130
  res/layout/activity_common_pests.xml:177
  res/layout/activity_common_pests.xml:224
  res/layout/activity_common_pests.xml:271
  res/layout/activity_common_pests.xml:318
  res/layout/activity_common_pests.xml:365
  res/layout/activity_faq.xml:66
  res/layout/activity_faq.xml:94
  res/layout/activity_faq.xml:122
  res/layout/activity_faq.xml:150
  res/layout/activity_faq.xml:178
  res/layout/activity_faq.xml:207
  res/layout/activity_home.xml:74
  res/layout/activity_home.xml:145
  res/layout/activity_home.xml:178
  res/layout/activity_home.xml:212
  res/layout/activity_image.xml:133
  res/layout/activity_non_biodegradable.xml:75
  res/layout/activity_notification.xml:131
  res/layout/activity_pest_causes.xml:83
  res/layout/activity_pest_causes.xml:130
  res/layout/activity_pest_causes.xml:167
  res/layout/activity_pest_causes.xml:214
  res/layout/activity_pest_causes.xml:251
  res/layout/activity_pest_causes.xml:288
  res/layout/activity_pest_causes.xml:335
  res/layout/activity_pest_causes.xml:372
  res/layout/activity_pest_causes.xml:409
  res/layout/activity_pest_characteristics.xml:83
  res/layout/activity_pest_characteristics.xml:130
  res/layout/activity_pest_characteristics.xml:177
  res/layout/activity_pest_characteristics.xml:224
  res/layout/activity_pest_characteristics.xml:271
  res/layout/activity_pest_characteristics.xml:308
  res/layout/activity_pest_characteristics.xml:345
  res/layout/activity_pest_characteristics.xml:392
  res/layout/activity_pest_characteristics.xml:429
  res/layout/activity_pest_control.xml:86
  res/layout/activity_pest_control.xml:117
  res/layout/activity_pest_control.xml:148
  res/layout/activity_pest_control.xml:179
  res/layout/activity_pest_control.xml:210
  res/layout/activity_pest_control.xml:242
  res/layout/activity_pest_identification.xml:94
  res/layout/activity_pest_identification.xml:131
  res/layout/activity_pest_identification.xml:178
  res/layout/activity_pest_identification.xml:225
  res/layout/activity_pest_identification.xml:272
  res/layout/activity_pest_identification.xml:319
  res/layout/activity_pest_identification.xml:348
  res/layout/activity_pest_identification.xml:377
  res/layout/activity_pest_prevention.xml:83
  res/layout/activity_pest_prevention.xml:130
  res/layout/activity_pest_prevention.xml:177
  res/layout/activity_pest_prevention.xml:224
  res/layout/activity_pest_prevention.xml:271
  res/layout/activity_pest_prevention.xml:308
  res/layout/activity_pest_prevention.xml:355
  res/layout/activity_pest_prevention.xml:384
  res/layout/activity_pest_prevention.xml:421
  res/layout/activity_pest_techniques.xml:83
  res/layout/activity_pest_techniques.xml:130
  res/layout/activity_pest_techniques.xml:177
  res/layout/activity_pest_techniques.xml:214
  res/layout/activity_pest_techniques.xml:251
  res/layout/activity_pest_techniques.xml:298
  res/layout/activity_pest_techniques.xml:345
  res/layout/activity_pest_techniques.xml:382
  res/layout/activity_pest_techniques.xml:419
  res/layout/activity_pest_techniques.xml:466
  res/layout/activity_pest_techniques.xml:495
  res/layout/activity_plant_care.xml:83
  res/layout/activity_plant_care.xml:130
  res/layout/activity_plant_care.xml:177
  res/layout/activity_plant_care.xml:224
  res/layout/activity_plant_care.xml:271
  res/layout/activity_plant_care.xml:318
  res/layout/activity_plant_care.xml:355
  res/layout/activity_plant_information.xml:83
  res/layout/activity_plant_information.xml:120
  res/layout/activity_plant_information.xml:149
  res/layout/activity_plant_information.xml:178
  res/layout/activity_plant_information.xml:207
  res/layout/activity_plant_information.xml:236
  res/layout/activity_plant_information.xml:265
  res/layout/activity_plant_information.xml:294
  res/layout/activity_plant_information.xml:323
  res/layout/activity_plantation_management.xml:86
  res/layout/activity_plantation_management.xml:117
  res/layout/activity_plantation_management.xml:148
  res/layout/activity_plantation_management.xml:179
  res/layout/activity_plantation_management.xml:211
  res/layout/activity_recommended_plants.xml:83
  res/layout/activity_recommended_plants.xml:130
  res/layout/activity_recommended_plants.xml:177
  res/layout/activity_recommended_plants.xml:224
  res/layout/activity_recommended_plants.xml:271
  res/layout/activity_recommended_plants.xml:318
  res/layout/activity_recommended_plants.xml:365
  res/layout/activity_recyclable_materials.xml:74
  res/layout/activity_recyclable.xml:83
  res/layout/activity_recyclable.xml:120
  res/layout/activity_recyclable.xml:184
  res/layout/activity_recycling_concepts.xml:86
  res/layout/activity_recycling_tips.xml:86
  res/layout/activity_seasonal_planting_guide.xml:83
  res/layout/activity_seasonal_planting_guide.xml:130
  res/layout/activity_seasonal_planting_guide.xml:177
  res/layout/activity_seasonal_planting_guide.xml:206
  res/layout/activity_seasonal_planting_guide.xml:235
  res/layout/activity_seasonal_planting.xml:85
  res/layout/activity_soil_requirements.xml:83
  res/layout/activity_soil_requirements.xml:112
  res/layout/activity_soil_requirements.xml:159
  res/layout/activity_soil_requirements.xml:233
  res/layout/activity_soil_requirements.xml:280
  res/layout/activity_soil_requirements.xml:317
  res/layout/activity_terms.xml:78
  res/layout/activity_video.xml:133
  res/layout/activity_waste_classification.xml:86
  res/layout/activity_waste_classification.xml:127
  res/layout/activity_waste_classification.xml:169
  res/layout/activity_waste_management.xml:86
  res/layout/activity_waste_management.xml:117
  res/layout/activity_waste_management.xml:148
  res/layout/activity_waste_management.xml:179
  res/layout/activity_waste_management.xml:211
  res/layout/activity_waste_segregation.xml:86

drawable:bg_white_card_interactive | XML-shape-selector
Destination: not an image destination
res/drawable/bg_white_card_interactive.xml | dimensions=N/A | bytes=981 | sha256=c5c5ccf096fd4d536fe689562cd55517e20b9df586a8b30c87d76fe7f9b4aa5d
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:285
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:21
  java/com/example/releaf/ui/ReleafBaseActivity.java:426
  java/com/example/releaf/ui/ReleafBaseActivity.java:650
  java/com/example/releaf/ui/ReleafBaseActivity.java:675
  java/com/example/releaf/waste/WasteClassificationActivity.java:29

drawable:cardboard | PNG
Destination: img/waste/cardboard.png
res/drawable/cardboard.png | dimensions=152x97 | bytes=16160 | sha256=e4654fd77e764f75131cbc98a41c3737733c8b8dcd654fce6370d30acf324311
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:35

drawable:cardboard_boxes | PNG
Destination: img/waste/cardboard_boxes.png
res/drawable/cardboard_boxes.png | dimensions=156x101 | bytes=22479 | sha256=9492782134456faebb1163836ee2414031259eb298d9a1f0a83bd78ab181c219
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:31

drawable:ceramics | PNG
Destination: img/waste/ceramics.png
res/drawable/ceramics.png | dimensions=127x97 | bytes=20252 | sha256=0075e0de92ae5e4c438b3c7bc8d1f3e84dd4c9d0cce11ccade560ab0a88746ff
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:31

drawable:chatgpt_image_reference | PNG
Destination: img/recycling/recycling_symbol.png
res/drawable/chatgpt_image_reference.png | dimensions=1254x1254 | bytes=1287658 | sha256=03cb08df0ebf17bb23b8d730b99bf9fa3b56aa58785b95a02b599ac9c512dfaa | OVER 300 KB
Referenced by:
  java/com/example/releaf/waste/RecyclingConceptsActivity.java:25
  java/com/example/releaf/waste/RecyclingConceptsActivity.java:35

drawable:coffee_grounds | PNG
Destination: img/waste/coffee_grounds.png
res/drawable/coffee_grounds.png | dimensions=146x95 | bytes=19885 | sha256=f8cdbf37adc2f4fb77e55b265c8479dc46456859aed5e68fefa1e467bfae8dce
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:40

drawable:cotton_fabrics | PNG
Destination: img/waste/cotton_fabrics.png
res/drawable/cotton_fabrics.png | dimensions=119x128 | bytes=24401 | sha256=e8849a4c044b7a81ddfe58bafb238e4a2ea4842607a3f6eb6ed2a5ac3485b9f0
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:37

drawable:drainage | PNG
Destination: img/soil/drainage.png
res/drawable/drainage.png | dimensions=126x149 | bytes=33810 | sha256=cb4de136d92f195c20ed9b50d07e6972d8b021c9de8d1e1fd9cae23bc0a5c632
Referenced by:
  java/com/example/releaf/plantation/SoilRequirementsActivity.java:24

drawable:egg_shells | PNG
Destination: img/waste/egg_shells.png
res/drawable/egg_shells.png | dimensions=131x88 | bytes=12969 | sha256=e825ebfc650519ca91772b60b67a63a77f152cb4fd2ab470fb00d1dba39e32ac
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:39

drawable:electronics | PNG
Destination: img/waste/electronics.png
res/drawable/electronics.png | dimensions=135x88 | bytes=17644 | sha256=64468c4168800a840e463fe88d7ab0a081479279185fa0425b9cd84d3d2d277c
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:30

drawable:guide_cardboard | PNG
Destination: img/recycling/guide_cardboard.png
res/drawable-nodpi/guide_cardboard.png | dimensions=380x262 | bytes=154669 | sha256=9dd4c41b79d50d4128754a8c8af744e322f5829c618b1ca374fa81bfc1347b6e
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:21

drawable:guide_glass | PNG
Destination: img/recycling/guide_glass.png
res/drawable-nodpi/guide_glass.png | dimensions=380x368 | bytes=200441 | sha256=82870b41dc1038ed0f578174a80953c4ab82a5366b2ecbeb957e11dca4c09ac6
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:22

drawable:guide_metal | PNG
Destination: img/recycling/guide_metal.png
res/drawable-nodpi/guide_metal.png | dimensions=380x284 | bytes=168025 | sha256=876b4e0b57b2d132558fa5b993bfa6564e9150b1500895174aea4c832ba1fbf2
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:23

drawable:guide_paper | PNG
Destination: img/recycling/guide_paper.png
res/drawable-nodpi/guide_paper.png | dimensions=380x278 | bytes=157702 | sha256=d43ae4cbafbaede8e66d18c9b6a3710f7f5a31c4d18c18f294af2107563eee06
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:20

drawable:home_pest_icon | PNG
Destination: img/icons/home_pest_icon.png
res/drawable-nodpi/home_pest_icon.png | dimensions=48x48 | bytes=5461 | sha256=d758eb698515089ffef4bb12f71e4521bacea8bd41037c29d47f339fb97e14f3
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:107

drawable:home_plant_icon | PNG
Destination: img/icons/home_plant_icon.png
res/drawable-nodpi/home_plant_icon.png | dimensions=48x48 | bytes=4934 | sha256=beee44ec1208c17b83c2bd8ee8f567d4b95999258a2186a090d5ccc7580547ac
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:104

drawable:home_waste_icon | PNG
Destination: img/icons/home_waste_icon.png
res/drawable-nodpi/home_waste_icon.png | dimensions=48x48 | bytes=4701 | sha256=2426415a56b03c4bb91f48efeae6af39a00edd5a33ffc77692dc53dd622f62e3
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:101

drawable:ic_arrow_back_white_24 | XML-vector
Destination: img/icons/ic_arrow_back_white_24.svg
res/drawable/ic_arrow_back_white_24.xml | dimensions=N/A | bytes=364 | sha256=81bc51fd2cdcdba4fcb6462add86fbec0b9549364556438b359a1858f9769de1
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:199
  res/layout/activity_pest_identification.xml:38
  res/layout/activity_terms.xml:34

drawable:ic_arrow_forward_dark_20 | XML-vector
Destination: img/icons/ic_arrow_forward_dark_20.svg
res/drawable/ic_arrow_forward_dark_20.xml | dimensions=N/A | bytes=383 | sha256=a0afa86ad754fb3c33c5608bcc1af3bd16f4a3e9538e64b2d08f087045b58f79
Referenced by:
  res/layout/activity_main.xml:73

drawable:ic_bug_24 | XML-vector
Destination: img/icons/ic_bug_24.svg
res/drawable/ic_bug_24.xml | dimensions=N/A | bytes=677 | sha256=1b0e455a2e43892264e40282ffffb597feba899cd43662815485584ee1d59102
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:562

drawable:ic_camera_24 | XML-vector
Destination: img/icons/ic_camera_24.svg
res/drawable/ic_camera_24.xml | dimensions=N/A | bytes=604 | sha256=cb075389549aced34acb9963731b18ddf11e6131a34b9d273841f5736440c500
Referenced by:
  java/com/example/releaf/media/CameraActivity.java:146
  java/com/example/releaf/media/CameraActivity.java:299

drawable:ic_camera_white_24 | XML-vector
Destination: img/icons/ic_camera_white_24.svg
res/drawable/ic_camera_white_24.xml | dimensions=N/A | bytes=623 | sha256=2d17f016f86a284e58e96e93ba79db2a955e49ccfdac733ba9f5944d7ac8a332
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:578

drawable:ic_chevron_right_20 | XML-vector
Destination: img/icons/ic_chevron_right_20.svg
res/drawable/ic_chevron_right_20.xml | dimensions=N/A | bytes=444 | sha256=63f7c196adbdb5d4c7fb43adfc43216312390a2ae497c00728409ff8fcd4d3c4
Referenced by:
  java/com/example/releaf/ui/LiveSearchController.java:217

drawable:ic_close_24 | XML-vector
Destination: img/icons/ic_close_24.svg
res/drawable/ic_close_24.xml | dimensions=N/A | bytes=435 | sha256=d5efb66ff9e4fc5d5689dba55002f14bf093a50993abc553a75df741f4b1ec42
Referenced by:
  java/com/example/releaf/media/ImageViewerActivity.java:51
  java/com/example/releaf/media/VideoViewerActivity.java:99

drawable:ic_delete_24 | XML-vector
Destination: img/icons/ic_delete_24.svg
res/drawable/ic_delete_24.xml | dimensions=N/A | bytes=390 | sha256=0a0e452fcb3f0b7de6b2356ec7b0113218ea3cf002ac81ced212b3e37b2b5498
Referenced by:
  java/com/example/releaf/media/ImageActivity.java:88
  java/com/example/releaf/media/VideoActivity.java:138

drawable:ic_faq_expand_24 | XML-vector
Destination: img/icons/ic_faq_expand_24.svg
res/drawable/ic_faq_expand_24.xml | dimensions=N/A | bytes=356 | sha256=06c3a4d5345bbc80d89b17120b4484e4ae7b077959751640f8e0812ea9f62abd
Referenced by:
  java/com/example/releaf/info/FAQActivity.java:270

drawable:ic_greeting_bird | PNG
Destination: img/banners/ic_greeting_bird.png
res/drawable-nodpi/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:166

drawable:ic_home_24 | XML-vector
Destination: img/icons/ic_home_24.svg
res/drawable/ic_home_24.xml | dimensions=N/A | bytes=361 | sha256=c18899364369c94a521c4ed301a83c980eb5d19c5e07c392dbde9129eaa581e4
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:537

drawable:ic_launcher_foreground | XML-composite
Destination: not an image destination
res/drawable/ic_launcher_foreground.xml | dimensions=N/A | bytes=692 | sha256=65dd758d987ada0996dfae669f411c985b760379e06aa57d6d0148cbee0d1321
Referenced by:
  res/mipmap-anydpi-v26/ic_launcher_round.xml:6
  res/mipmap-anydpi-v26/ic_launcher.xml:6

drawable:ic_launcher_icon_green | XML-composite
Destination: not an image destination
res/drawable/ic_launcher_icon_green.xml | dimensions=N/A | bytes=701 | sha256=4e1c47dd62f88e106eb48c999defe25d7101ec08bfa3e84805e4f7f8c32bb5c1
Referenced by:
  res/mipmap-hdpi/ic_launcher_round.xml:3
  res/mipmap-hdpi/ic_launcher.xml:3
  res/mipmap-mdpi/ic_launcher_round.xml:3
  res/mipmap-mdpi/ic_launcher.xml:3
  res/mipmap-xhdpi/ic_launcher_round.xml:3
  res/mipmap-xhdpi/ic_launcher.xml:3
  res/mipmap-xxhdpi/ic_launcher_round.xml:3
  res/mipmap-xxhdpi/ic_launcher.xml:3
  res/mipmap-xxxhdpi/ic_launcher_round.xml:3
  res/mipmap-xxxhdpi/ic_launcher.xml:3

drawable:ic_menu_24 | XML-vector
Destination: img/icons/ic_menu_24.svg
res/drawable/ic_menu_24.xml | dimensions=N/A | bytes=362 | sha256=151bc37f03b8bcf67aa8271c47c943fc7bdd128bcfa907aee13437e3fd8d1e60
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:226
  java/com/example/releaf/ui/ReleafBaseActivity.java:179
  java/com/example/releaf/ui/ReleafBaseActivity.java:227
  res/layout/activity_pest_identification.xml:63
  res/layout/activity_terms.xml:57

drawable:ic_menu_close_24 | XML-vector
Destination: img/icons/ic_menu_close_24.svg
res/drawable/ic_menu_close_24.xml | dimensions=N/A | bytes=447 | sha256=75c0d32c44ee265c4715df669b4c1eb1986d972338313b6f36124cf644889b40
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:87
  java/com/example/releaf/ui/ReleafBaseActivity.java:283

drawable:ic_notifications_24 | XML-vector
Destination: img/icons/ic_notifications_24.svg
res/drawable/ic_notifications_24.xml | dimensions=N/A | bytes=474 | sha256=682fd857947f7d25464038e8692f90614a9d6d5dd422d41d712d5b174e24fe85
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:246

drawable:ic_overview_chevron | XML-vector
Destination: img/icons/ic_overview_chevron.svg
res/drawable/ic_overview_chevron.xml | dimensions=N/A | bytes=362 | sha256=e9e4f8c48ce76d640b4d1fdeffe12301ca43238a5da3e757070073535f99d1db
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:511

drawable:ic_photo_library_24 | XML-vector
Destination: img/icons/ic_photo_library_24.svg
res/drawable/ic_photo_library_24.xml | dimensions=N/A | bytes=487 | sha256=1f6f1665e5616917d244955fcb6e98731cac8bba0ffcae5c6203f8e91748cde3
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:324

drawable:ic_plant_24 | XML-vector
Destination: img/icons/ic_plant_24.svg
res/drawable/ic_plant_24.xml | dimensions=N/A | bytes=511 | sha256=79b1581f06c8f668e1aa17aa57ea251c96ca6c8ca424b05c9b0ef469618f1895
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:557
  java/com/example/releaf/utils/NotificationHelper.java:144

drawable:ic_play_20 | XML-vector
Destination: img/icons/ic_play_20.svg
res/drawable/ic_play_20.xml | dimensions=N/A | bytes=311 | sha256=e7d268f369e0b2f2e4367e6410a8d7d615c2fb63074a656303593f19617984d3
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:328
  java/com/example/releaf/media/VideoActivity.java:129
  java/com/example/releaf/ui/ReleafBaseActivity.java:885

drawable:ic_profile_faceless | XML-vector
Destination: img/icons/ic_profile_faceless.svg
res/drawable/ic_profile_faceless.xml | dimensions=N/A | bytes=751 | sha256=e9ee4e8857881a8b1e5d199c5a1003b55d6e45b8e26886c5988e854ab164e23d
Referenced by:
  java/com/example/releaf/activities/ProfileActivity.java:309

drawable:ic_recycling_24 | XML-vector
Destination: img/icons/ic_recycling_24.svg
res/drawable/ic_recycling_24.xml | dimensions=N/A | bytes=794 | sha256=84027d0c2d2a82861fd9c13945896b2485a058490fb302c3836fa4426049a497
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:542

drawable:ic_search_18 | XML-vector
Destination: img/icons/ic_search_18.svg
res/drawable/ic_search_18.xml | dimensions=N/A | bytes=492 | sha256=9f1ad71b7db38b49d0e206d60bfcbb8f4af55b8b0c9054d18519985f0866e891
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:276
  java/com/example/releaf/ui/ReleafBaseActivity.java:843

drawable:ic_video_camera_24 | XML-vector
Destination: img/icons/ic_video_camera_24.svg
res/drawable/ic_video_camera_24.xml | dimensions=N/A | bytes=402 | sha256=b2eefd56571f789ccd63fa20b0869a0fc8f2afc67e32a2f5f22c621d2724566e
Referenced by:
  java/com/example/releaf/media/CameraActivity.java:293
  java/com/example/releaf/media/VideoActivity.java:122

drawable:icon_can_emoji | PNG
Destination: img/icons/icon_can_emoji.png
res/drawable-nodpi/icon_can_emoji.png | dimensions=24x24 | bytes=3928 | sha256=1e073a89905c31b577849e76ef3e5d665aa7b08119b72b8316ba6151a946aced
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:47
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:47
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:47

drawable:icon_cardboard_emoji | PNG
Destination: img/icons/icon_cardboard_emoji.png
res/drawable-nodpi/icon_cardboard_emoji.png | dimensions=24x24 | bytes=4382 | sha256=437d70225bc2dcc82132d6225609143ea1e2c21699586935bbac751eeb91fd15
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:43
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:43

drawable:icon_carton_emoji | PNG
Destination: img/icons/icon_carton_emoji.png
res/drawable-nodpi/icon_carton_emoji.png | dimensions=24x24 | bytes=4141 | sha256=5e19979388294fc82f258484b7e5b1218fac9a4e94f63e845dcc45a8f65b367e
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:44

drawable:icon_envelope_emoji | PNG
Destination: img/icons/icon_envelope_emoji.png
res/drawable-nodpi/icon_envelope_emoji.png | dimensions=24x24 | bytes=3280 | sha256=23de54dac31cfbf6be10238b12116ae0b12f94fb1853438f91693b537fdf09a5
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:42

drawable:icon_gallery_emoji | PNG
Destination: img/icons/icon_gallery_emoji.png
res/drawable-nodpi/icon_gallery_emoji.png | dimensions=40x40 | bytes=7540 | sha256=f8ac8833804251f8a12ff4b90cd485fe15f33414621b3e3392c80164b495efd5
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:884

drawable:icon_glass_bottle_emoji | PNG
Destination: img/icons/icon_glass_bottle_emoji.png
res/drawable-nodpi/icon_glass_bottle_emoji.png | dimensions=24x24 | bytes=3650 | sha256=2574c5c6a3956f8054ac6434cb34a1b40fab972d53cdea6c65c26f2a3f7ef565
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:45

drawable:icon_glass_container_emoji | PNG
Destination: img/icons/icon_glass_container_emoji.png
res/drawable-nodpi/icon_glass_container_emoji.png | dimensions=24x24 | bytes=3920 | sha256=75324291a9fafc07303b3e5714c7a1071c3ae2bac6516605bbe9208c0f60becb
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:46

drawable:icon_glass_jar_emoji | PNG
Destination: img/icons/icon_glass_jar_emoji.png
res/drawable-nodpi/icon_glass_jar_emoji.png | dimensions=24x24 | bytes=3835 | sha256=a5aee855a923fd27d5c01980ddbbeedefa624d6e27c44afebe9cc07da0c2df5a
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:45

drawable:icon_home_emoji | PNG
Destination: img/icons/icon_home_emoji.png
res/drawable-nodpi/icon_home_emoji.png | dimensions=40x40 | bytes=6712 | sha256=195443aa4e042eba851ef4b2b299d9d7ea786edaf57b3c88d8f13e332ad3825c
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:883

drawable:icon_magazine_emoji | PNG
Destination: img/icons/icon_magazine_emoji.png
res/drawable-nodpi/icon_magazine_emoji.png | dimensions=24x24 | bytes=4123 | sha256=db03c6ef97ac090e65841a02e3ab522f9940e9197dfc06e75eabfff8f6727976
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:42

drawable:icon_newspaper_emoji | PNG
Destination: img/icons/icon_newspaper_emoji.png
res/drawable-nodpi/icon_newspaper_emoji.png | dimensions=24x24 | bytes=3796 | sha256=8e8f45307dc0c25a06dc7013e3df3d40d16b6c25b7d90dcc1d9451c658c7eeb4
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:41

drawable:icon_notification_emoji | PNG
Destination: img/icons/icon_notification_emoji.png
res/drawable-nodpi/icon_notification_emoji.png | dimensions=40x40 | bytes=6202 | sha256=6c0e63105eb949812208819d66cd7f868ee661fe2d2646599b27e2f83cad31dd
Referenced by:
  java/com/example/releaf/ui/ReleafBaseActivity.java:886

drawable:icon_paper_emoji | PNG
Destination: img/icons/icon_paper_emoji.png
res/drawable-nodpi/icon_paper_emoji.png | dimensions=24x24 | bytes=3629 | sha256=cab21128c4f274d9bce9ffa78269048bff01dc57cfd4af389e73fbf34e675311
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:41

drawable:icon_recycle_emoji | PNG
Destination: img/icons/icon_recycle_emoji.png
res/drawable-nodpi/icon_recycle_emoji.png | dimensions=28x28 | bytes=4413 | sha256=bb555f1d6c6e4a86e49f33e065870b542ccb98ade5f2e0aafcee23e5abbe248b
Referenced by:
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:48
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:48
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:48

drawable:magazines | PNG
Destination: img/waste/magazines.png
res/drawable/magazines.png | dimensions=159x96 | bytes=31516 | sha256=0c708c43421dec2e3f6bf6c1486a4e1d0c894aef99c8715c796d18355f2aeba6
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:32

drawable:overview_common_pests_icon | PNG
Destination: img/icons/overview_common_pests_icon.png
res/drawable-nodpi/overview_common_pests_icon.png | dimensions=58x58 | bytes=7377 | sha256=360f9a627abc8d4bb51cc663fcbc069ee29b77d5f974ea930863931db5854614
Referenced by:
  java/com/example/releaf/pest/PestControlActivity.java:15

drawable:overview_pest_causes_icon | PNG
Destination: img/icons/overview_pest_causes_icon.png
res/drawable-nodpi/overview_pest_causes_icon.png | dimensions=58x58 | bytes=6638 | sha256=91df8f2606ee09f09359b45804f838bf1f910aedfe6a649df7a0d951b6a2b0f5
Referenced by:
  java/com/example/releaf/pest/PestControlActivity.java:19

drawable:overview_pest_characteristics_icon | PNG
Destination: img/icons/overview_pest_characteristics_icon.png
res/drawable-nodpi/overview_pest_characteristics_icon.png | dimensions=58x58 | bytes=7039 | sha256=6082d08f73fd4303c45808028b7965a30ef89d7eac43446cee530031af693c46
Referenced by:
  java/com/example/releaf/pest/PestControlActivity.java:17

drawable:overview_pest_prevention_icon | PNG
Destination: img/icons/overview_pest_prevention_icon.png
res/drawable-nodpi/overview_pest_prevention_icon.png | dimensions=58x58 | bytes=6949 | sha256=4916761a757dd60364d17ed56e74f58e5ecffbe1ad2beff39423deda58f4783a
Referenced by:
  java/com/example/releaf/pest/PestControlActivity.java:21

drawable:overview_pest_techniques_icon | PNG
Destination: img/icons/overview_pest_techniques_icon.png
res/drawable-nodpi/overview_pest_techniques_icon.png | dimensions=58x58 | bytes=6465 | sha256=a86d4b320a05db106be68f0d3ec6d2b5890502dabc9b89bf7d937c84aca762a0
Referenced by:
  java/com/example/releaf/pest/PestControlActivity.java:23

drawable:overview_plant_care_icon | PNG
Destination: img/icons/overview_plant_care_icon.png
res/drawable-nodpi/overview_plant_care_icon.png | dimensions=58x58 | bytes=6629 | sha256=f406cbaf05d48fd00b01ce87871db5764d3f6c693fe365f90f5d70534d418254
Referenced by:
  java/com/example/releaf/plantation/PlantationManagementActivity.java:21

drawable:overview_plant_information_icon | PNG
Destination: img/icons/overview_plant_information_icon.png
res/drawable-nodpi/overview_plant_information_icon.png | dimensions=58x58 | bytes=6606 | sha256=69abd1907fba34e490798223d8743521b2af1dc2e9836f3b465a1e27306f5a31
Referenced by:
  java/com/example/releaf/plantation/PlantationManagementActivity.java:19

drawable:overview_recommended_plants_icon | PNG
Destination: img/icons/overview_recommended_plants_icon.png
res/drawable-nodpi/overview_recommended_plants_icon.png | dimensions=58x58 | bytes=6759 | sha256=f52c938cccfea704c56c899ba2c9295d2735381f3ff4462a2e0c9602551372c3
Referenced by:
  java/com/example/releaf/plantation/PlantationManagementActivity.java:17

drawable:overview_recyclable_materials_icon | PNG
Destination: img/icons/overview_recyclable_materials_icon.png
res/drawable-nodpi/overview_recyclable_materials_icon.png | dimensions=58x58 | bytes=6362 | sha256=91aeb594b0f0bd66538f33184d354bccad8fdad4a2c769456a02dccfd3d5eedc
Referenced by:
  java/com/example/releaf/waste/WasteManagementActivity.java:19

drawable:overview_recycling_concepts_icon | PNG
Destination: img/icons/overview_recycling_concepts_icon.png
res/drawable-nodpi/overview_recycling_concepts_icon.png | dimensions=58x58 | bytes=6656 | sha256=f65917a0688a427788b823ad337922ab5e005768ba484943cd31c99f95ad9283
Referenced by:
  java/com/example/releaf/waste/WasteManagementActivity.java:21

drawable:overview_recycling_tips_icon | PNG
Destination: img/icons/overview_recycling_tips_icon.png
res/drawable-nodpi/overview_recycling_tips_icon.png | dimensions=58x58 | bytes=5782 | sha256=30623946d1034c79c962e7d765c20eefdcaa709c8e234d8e9ee3eee5a5d9326a
Referenced by:
  java/com/example/releaf/waste/WasteManagementActivity.java:23

drawable:overview_seasonal_planting_icon | PNG
Destination: img/icons/overview_seasonal_planting_icon.png
res/drawable-nodpi/overview_seasonal_planting_icon.png | dimensions=58x58 | bytes=6711 | sha256=4ff8d896690ec7b87bd397508fee7f6273e0655185cb673f5b68900fdda05eb3
Referenced by:
  java/com/example/releaf/plantation/PlantationManagementActivity.java:15

drawable:overview_soil_requirements_icon | PNG
Destination: img/icons/overview_soil_requirements_icon.png
res/drawable-nodpi/overview_soil_requirements_icon.png | dimensions=58x58 | bytes=6148 | sha256=f8cfc493af5aa7f7b6b8126826ee3bee5331ac528687338304e793e0fda2e6c6
Referenced by:
  java/com/example/releaf/plantation/PlantationManagementActivity.java:23

drawable:overview_waste_classification_icon | PNG
Destination: img/icons/overview_waste_classification_icon.png
res/drawable-nodpi/overview_waste_classification_icon.png | dimensions=58x58 | bytes=7168 | sha256=22e9af34211601866f238bde04445539e1bd03f6504cc36a26da615cba3df347
Referenced by:
  java/com/example/releaf/waste/WasteManagementActivity.java:15

drawable:overview_waste_segregation_icon | PNG
Destination: img/icons/overview_waste_segregation_icon.png
res/drawable-nodpi/overview_waste_segregation_icon.png | dimensions=58x58 | bytes=7001 | sha256=7fd8ce790fa10ca426e0703a9263c0820eafc3c14a1fa5e69da766db003b8ca3
Referenced by:
  java/com/example/releaf/waste/WasteManagementActivity.java:17

drawable:paper_products | PNG
Destination: img/waste/paper_products.png
res/drawable/paper_products.png | dimensions=155x107 | bytes=22112 | sha256=2bf39b2345ab7108085c3893f00cfb09a7ad56e5cf11d6d0704137a68d9be612
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:34

drawable:pest_aphids | PNG
Destination: img/pests/pest_aphids.png
res/drawable-nodpi/pest_aphids.png | dimensions=233x179 | bytes=58782 | sha256=b32a14176cf7b04371223ba25ed812962f0720a41cf6caf8a8c91b5237a1378e
Referenced by:
  java/com/example/releaf/data/PestRepository.java:44

drawable:pest_bean_weevil | PNG
Destination: img/pests/pest_bean_weevil.png
res/drawable-nodpi/pest_bean_weevil.png | dimensions=360x267 | bytes=159461 | sha256=98845d1cba38ef2d3c61f3485a3325ca0badd3400e2c28d404ae0778a2440bab
Referenced by:
  java/com/example/releaf/data/PestRepository.java:218

drawable:pest_brown_planthopper | PNG
Destination: img/pests/pest_brown_planthopper.png
res/drawable-nodpi/pest_brown_planthopper.png | dimensions=215x157 | bytes=65377 | sha256=c801b05dd80c708fc3dfaaba6279e8f51b2c0a1f0a3e3d04c97fdc64545aa178
Referenced by:
  java/com/example/releaf/data/PestRepository.java:134

drawable:pest_cabbage_looper | PNG
Destination: img/pests/pest_cabbage_looper.png
res/drawable-nodpi/pest_cabbage_looper.png | dimensions=223x158 | bytes=68453 | sha256=26085cb125cf66ea76851db106447f5e179100579dea1ba65f986db5554c656b
Referenced by:
  java/com/example/releaf/data/PestRepository.java:170

drawable:pest_caterpillars | PNG
Destination: img/pests/pest_caterpillars.png
res/drawable-nodpi/pest_caterpillars.png | dimensions=231x166 | bytes=84505 | sha256=257fc1ca5976d631f4a4a890c50fc4aba6afa939cbb16382bc941f1b96c0477a
Referenced by:
  java/com/example/releaf/data/PestRepository.java:56

drawable:pest_citrus_leafminer | PNG
Destination: img/pests/pest_citrus_leafminer.png
res/drawable-nodpi/pest_citrus_leafminer.png | dimensions=360x265 | bytes=129868 | sha256=9be1c70012f398f8e0fe3a3ba00e05a9ea131479283d5b844bdfa879880db503
Referenced by:
  java/com/example/releaf/data/PestRepository.java:212

drawable:pest_corn_borer | PNG
Destination: img/pests/pest_corn_borer.png
res/drawable-nodpi/pest_corn_borer.png | dimensions=223x162 | bytes=95932 | sha256=45db686c315b071516cb768111a7a8434410a795a39f1c2f618a87e439bb5477
Referenced by:
  java/com/example/releaf/data/PestRepository.java:152

drawable:pest_cucumber_beetles | PNG
Destination: img/pests/pest_cucumber_beetles.png
res/drawable-nodpi/pest_cucumber_beetles.png | dimensions=229x170 | bytes=83794 | sha256=b199af086456bf7f4baef30c3bb2ed40058a0fce80d9f077ce77cb9d66f28877
Referenced by:
  java/com/example/releaf/data/PestRepository.java:110

drawable:pest_cutworms | PNG
Destination: img/pests/pest_cutworms.png
res/drawable-nodpi/pest_cutworms.png | dimensions=224x175 | bytes=89421 | sha256=da617532a6f7ae9d354e56493747933f2c3a9e32b5c1bce7e2690d382c991cb0
Referenced by:
  java/com/example/releaf/data/PestRepository.java:86

drawable:pest_diamondback_moth | PNG
Destination: img/pests/pest_diamondback_moth.png
res/drawable-nodpi/pest_diamondback_moth.png | dimensions=218x156 | bytes=91213 | sha256=71e07a60f7a6165e0c1586104d501d23c7dd7403730a7b68f07c8ddfda8565cc
Referenced by:
  java/com/example/releaf/data/PestRepository.java:164

drawable:pest_fall_armyworm | PNG
Destination: img/pests/pest_fall_armyworm.png
res/drawable-nodpi/pest_fall_armyworm.png | dimensions=227x158 | bytes=86713 | sha256=b3bfe80535b998bfcc18ab3e84ffc5ca1f676c1c477755cc913042b3dcf7d625
Referenced by:
  java/com/example/releaf/data/PestRepository.java:146

drawable:pest_flea_beetles | PNG
Destination: img/pests/pest_flea_beetles.png
res/drawable-nodpi/pest_flea_beetles.png | dimensions=223x170 | bytes=85708 | sha256=c0c5a02de7d194eeb18862747f012c7cf05c4d4300eff47810d42ccfdf1e2a05
Referenced by:
  java/com/example/releaf/data/PestRepository.java:104

drawable:pest_fruit_flies | PNG
Destination: img/pests/pest_fruit_flies.png
res/drawable-nodpi/pest_fruit_flies.png | dimensions=214x169 | bytes=66771 | sha256=c7fd6c63d3626b2815a7cbfccfd43fb8554cd05d6ea0f4273bf12ba7d900815c
Referenced by:
  java/com/example/releaf/data/PestRepository.java:92

drawable:pest_leafminers | PNG
Destination: img/pests/pest_leafminers.png
res/drawable-nodpi/pest_leafminers.png | dimensions=210x170 | bytes=74341 | sha256=0b88f16e2699613545d8f7f30bdcbf2910de3d72e96b8a48ef69f4e3c4767f79
Referenced by:
  java/com/example/releaf/data/PestRepository.java:98

drawable:pest_mealybugs | PNG
Destination: img/pests/pest_mealybugs.png
res/drawable-nodpi/pest_mealybugs.png | dimensions=219x177 | bytes=81265 | sha256=1afe6cef6f21bab4346f85ab18095949bfdc0d8b3a70ee123d21edbe57f42085
Referenced by:
  java/com/example/releaf/data/PestRepository.java:74

drawable:pest_potato_tuber_moth | PNG
Destination: img/pests/pest_potato_tuber_moth.png
res/drawable-nodpi/pest_potato_tuber_moth.png | dimensions=360x241 | bytes=150600 | sha256=d297599ec81e4d25a9469b3b6082bd9b4ab2284725164f11e8b35f1729b0574c
Referenced by:
  java/com/example/releaf/data/PestRepository.java:206

drawable:pest_psyllids | PNG
Destination: img/pests/pest_psyllids.png
res/drawable-nodpi/pest_psyllids.png | dimensions=230x165 | bytes=87788 | sha256=9485a3eaa7a64e76ca49757b9b7e32a24f68c0153435707f0cdf65851372a5cf
Referenced by:
  java/com/example/releaf/data/PestRepository.java:188

drawable:pest_rice_black_bug | PNG
Destination: img/pests/pest_rice_black_bug.png
res/drawable-nodpi/pest_rice_black_bug.png | dimensions=217x151 | bytes=72075 | sha256=c3f954dca93d036adb3bb40a4f70a3124f9d56b584520fec4a2e0e4c46cffdad
Referenced by:
  java/com/example/releaf/data/PestRepository.java:116

drawable:pest_rice_hispa | PNG
Destination: img/pests/pest_rice_hispa.png
res/drawable-nodpi/pest_rice_hispa.png | dimensions=218x161 | bytes=82634 | sha256=c990bacc65debed56602299aded62d1e8b0f013bc0102ba8d8609c5a3937053d
Referenced by:
  java/com/example/releaf/data/PestRepository.java:140

drawable:pest_rice_leaf_folder | PNG
Destination: img/pests/pest_rice_leaf_folder.png
res/drawable-nodpi/pest_rice_leaf_folder.png | dimensions=221x151 | bytes=76878 | sha256=4f2b55fb25d42a952e3f0707246b77ebcd0bfdb2e2cdf44944804ded7047ddf7
Referenced by:
  java/com/example/releaf/data/PestRepository.java:128

drawable:pest_rice_stem_borer | PNG
Destination: img/pests/pest_rice_stem_borer.png
res/drawable-nodpi/pest_rice_stem_borer.png | dimensions=218x144 | bytes=62009 | sha256=e3ecb302fc2ff695d639f37b188cbbcf2e44058367f59020c802cfa6bbd955a1
Referenced by:
  java/com/example/releaf/data/PestRepository.java:122

drawable:pest_root_knot_nematodes | PNG
Destination: img/pests/pest_root_knot_nematodes.png
res/drawable-nodpi/pest_root_knot_nematodes.png | dimensions=221x166 | bytes=102926 | sha256=55f456eb1a2d3ad8de553ac30d60163d08875ae1ed999e3a805f3a023eb32210
Referenced by:
  java/com/example/releaf/data/PestRepository.java:200

drawable:pest_scale_insects | PNG
Destination: img/pests/pest_scale_insects.png
res/drawable-nodpi/pest_scale_insects.png | dimensions=219x165 | bytes=53166 | sha256=b68357f375b79675a4404cae541819cf61379ec1039bcd1004da6eff069b6872
Referenced by:
  java/com/example/releaf/data/PestRepository.java:80

drawable:pest_snails | PNG
Destination: img/pests/pest_snails.png
res/drawable-nodpi/pest_snails.png | dimensions=223x165 | bytes=92460 | sha256=768d6dbc33e7e8d0113ffa91b96e508b015b1c5b50d63729dfb12489c0f68c5c
Referenced by:
  java/com/example/releaf/data/PestRepository.java:194

drawable:pest_spider_mites | PNG
Destination: img/pests/pest_spider_mites.png
res/drawable-nodpi/pest_spider_mites.png | dimensions=218x166 | bytes=95317 | sha256=c416eb857b9f056bc157daf33643efb82752b2eea8cfd814e24ccb9316f76d72
Referenced by:
  java/com/example/releaf/data/PestRepository.java:62

drawable:pest_squash_bug | PNG
Destination: img/pests/pest_squash_bug.png
res/drawable-nodpi/pest_squash_bug.png | dimensions=220x154 | bytes=84731 | sha256=ec82cf06a812aef1d033b7df3b992d5a2beb190ec19a5926c60a64b7aaf7c1df
Referenced by:
  java/com/example/releaf/data/PestRepository.java:176

drawable:pest_stink_bugs | PNG
Destination: img/pests/pest_stink_bugs.png
res/drawable-nodpi/pest_stink_bugs.png | dimensions=223x161 | bytes=89801 | sha256=8780252959bb0c5d7267a8169c16bd97f965b04e593858ed31990cbd512732d1
Referenced by:
  java/com/example/releaf/data/PestRepository.java:182

drawable:pest_thrips | PNG
Destination: img/pests/pest_thrips.png
res/drawable-nodpi/pest_thrips.png | dimensions=212x173 | bytes=64438 | sha256=93a03a44b5b5fbd80b1698c042f4a2dcaec6146ddf4acb54c307ae08d66bfa08
Referenced by:
  java/com/example/releaf/data/PestRepository.java:68

drawable:pest_tomato_hornworm | PNG
Destination: img/pests/pest_tomato_hornworm.png
res/drawable-nodpi/pest_tomato_hornworm.png | dimensions=228x157 | bytes=88658 | sha256=366e1f78c58d31b5f65f3dd2c8ad567dceef3081d20eb89f19def9e23bcbe5fe
Referenced by:
  java/com/example/releaf/data/PestRepository.java:158

drawable:pest_whiteflies | PNG
Destination: img/pests/pest_whiteflies.png
res/drawable-nodpi/pest_whiteflies.png | dimensions=223x174 | bytes=78445 | sha256=9837c7b0b51018db21c54a17d8f8cee2d48b924f4deffd544834b62461e652f2
Referenced by:
  java/com/example/releaf/data/PestRepository.java:50

drawable:plant_alugbati | PNG
Destination: img/plants/plant_alugbati.png
res/drawable-nodpi/plant_alugbati.png | dimensions=194x224 | bytes=85124 | sha256=d325a2d8b63c8bc43e3ad1c87a8c0bca95ed2e07231125226f17a982a8a19bbd
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:327

drawable:plant_bell_pepper | PNG
Destination: img/plants/plant_bell_pepper.png
res/drawable-nodpi/plant_bell_pepper.png | dimensions=186x190 | bytes=58577 | sha256=ce9772e27710a8a41c6113f9e791a66860caa96baa17f3827ea3837cee6d3cfc
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:217

drawable:plant_bitter_gourd | PNG
Destination: img/plants/plant_bitter_gourd.png
res/drawable-nodpi/plant_bitter_gourd.png | dimensions=187x186 | bytes=73242 | sha256=4046bf0fadf66b3f57c6738e92157a632aa310069356af097ab0060f310efa60
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:229

drawable:plant_border_design | PNG
Destination: img/branding/plant_border_design.png
res/drawable/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-hdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-mdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
Referenced by:
  res/layout/activity_main.xml:87

drawable:plant_bottle_gourd | PNG
Destination: img/plants/plant_bottle_gourd.png
res/drawable-nodpi/plant_bottle_gourd.png | dimensions=174x211 | bytes=59701 | sha256=0a3426dd1f3ef31778bc0bbfd9a1e212547993f100cea76b513e6a2fc5fbca35
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:339

drawable:plant_broccoli | PNG
Destination: img/plants/plant_broccoli.png
res/drawable-nodpi/plant_broccoli.png | dimensions=184x180 | bytes=76504 | sha256=1df2ae01dd292e2aa84dfa142eda4ff4b665b90204cccc2785984ddfb2a3b28f
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:401

drawable:plant_cabbage | PNG
Destination: img/plants/plant_cabbage.png
res/drawable-nodpi/plant_cabbage.png | dimensions=188x184 | bytes=81223 | sha256=6a71c67a8c6bd05acae5181c46eb7ab189f474d9ed6d3347d348858fe3c17d6e
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:425

drawable:plant_carrot | PNG
Destination: img/plants/plant_carrot.png
res/drawable-nodpi/plant_carrot.png | dimensions=181x227 | bytes=69627 | sha256=cbd0453521743abd5e4db31d74c26d7db9c1f2b7ee6f4f56ae448a1f7d308899
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:437

drawable:plant_cauliflower | PNG
Destination: img/plants/plant_cauliflower.png
res/drawable-nodpi/plant_cauliflower.png | dimensions=192x180 | bytes=77831 | sha256=482566fb3377491db027d15a771a6e3b9899391e12288d8999670f14fc75a20b
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:461

drawable:plant_celery | PNG
Destination: img/plants/plant_celery.png
res/drawable-nodpi/plant_celery.png | dimensions=182x194 | bytes=63689 | sha256=4190a54b76e5c64f1b8642a03339ac883670e5e112d3dbc5ad7f3c519adf60e2
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:473

drawable:plant_chili_pepper | PNG
Destination: img/plants/plant_chili_pepper.png
res/drawable-nodpi/plant_chili_pepper.png | dimensions=185x189 | bytes=60983 | sha256=661986541319cbc4a28e432583b7e5e661cb0a17260bcb9b1e39a8e8d6d07252
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:205

drawable:plant_chinese_cabbage | PNG
Destination: img/plants/plant_chinese_cabbage.png
res/drawable-nodpi/plant_chinese_cabbage.png | dimensions=174x194 | bytes=71391 | sha256=43905fc7c5fdcd96c45e2e7ba2f9388eebdcc118cb3844f9e2a29eef70f29466
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:449

drawable:plant_corn | PNG
Destination: img/plants/plant_corn.png
res/drawable-nodpi/plant_corn.png | dimensions=173x221 | bytes=67582 | sha256=25a993e95d9d0b90e88b1940c2c495189d5a4f6fba4b2f4bd4ed9ca8aa6ff627
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:315

drawable:plant_cucumber | PNG
Destination: img/plants/plant_cucumber.png
res/drawable-nodpi/plant_cucumber.png | dimensions=186x168 | bytes=55072 | sha256=980b54ef45d61a9e6f0ffe7713994b9767b9291cc8f867eaaeeda51f504bd2ea
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:279

drawable:plant_eggplant | PNG
Destination: img/plants/plant_eggplant.png
res/drawable-nodpi/plant_eggplant.png | dimensions=186x172 | bytes=59876 | sha256=b6d4e53c48eb8c03485719d55b47548652b69dd7d0d48863e89ff171f916d930
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:145

drawable:plant_kangkong | PNG
Destination: img/plants/plant_kangkong.png
res/drawable-nodpi/plant_kangkong.png | dimensions=198x205 | bytes=83506 | sha256=4c65b9f00039e69cae021400914cdd4d6ef40b99f38d43b02419014fe8918ee8
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:291

drawable:plant_lettuce | PNG
Destination: img/plants/plant_lettuce.png
res/drawable-nodpi/plant_lettuce.png | dimensions=192x192 | bytes=84427 | sha256=c3d1f71a799a4e41fa4dcb84ff8fd8ba108f1f5b0664ba5fd3eb26d292329e84
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:389

drawable:plant_mustard_greens | PNG
Destination: img/plants/plant_mustard_greens.png
res/drawable-nodpi/plant_mustard_greens.png | dimensions=192x205 | bytes=76145 | sha256=8d97f5082f672d927ebe235202f64c6fc1648a73fc13e59eef846b7af9f58b63
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:241

drawable:plant_okra | PNG
Destination: img/plants/plant_okra.png
res/drawable-nodpi/plant_okra.png | dimensions=177x173 | bytes=56761 | sha256=339f729868b0d596e69ca4dab9ef003dd1d6ab3d827f5bbae8fc6fa6283eced9
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:181

drawable:plant_peanut | PNG
Destination: img/plants/plant_peanut.png
res/drawable-nodpi/plant_peanut.png | dimensions=175x190 | bytes=68466 | sha256=00e2dd1e5fa37ad9a64f85bc99dbe208ed218238e155bcfec25952c23c57cb42
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:253

drawable:plant_pechay | PNG
Destination: img/plants/plant_pechay.png
res/drawable-nodpi/plant_pechay.png | dimensions=193x187 | bytes=66681 | sha256=80894d1dd6584ec29ebd9b0572b8b6725fe27aad230b2ef5e5f0d4c43571a69f
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:193

drawable:plant_potato | PNG
Destination: img/plants/plant_potato.png
res/drawable-nodpi/plant_potato.png | dimensions=181x182 | bytes=58524 | sha256=028c65d9f24b65ae10dd044961105b46a787c8edec14612936e07dc0525112b6
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:497

drawable:plant_radish | PNG
Destination: img/plants/plant_radish.png
res/drawable-nodpi/plant_radish.png | dimensions=170x199 | bytes=67014 | sha256=bc6c54f54f179d3adba1a586ce1ee3c54195d1ace2d677e166ef77cfbb06dc43
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:413

drawable:plant_rice | PNG
Destination: img/plants/plant_rice.png
res/drawable-nodpi/plant_rice.png | dimensions=183x219 | bytes=68173 | sha256=8bc67f4beb42e41f92b0d7a940508d9e854c901c14da42f29595c5c86fac6fd7
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:303

drawable:plant_ridge_gourd | PNG
Destination: img/plants/plant_ridge_gourd.png
res/drawable-nodpi/plant_ridge_gourd.png | dimensions=186x205 | bytes=78711 | sha256=a7b3884ca8c0407abfc0330691070711848b830ba248843187ec9bd7de274cdc
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:351

drawable:plant_snow_pea | PNG
Destination: img/plants/plant_snow_pea.png
res/drawable-nodpi/plant_snow_pea.png | dimensions=186x189 | bytes=63138 | sha256=98db2d590d7bbc5531591e5c8bf1eb7b06feeec564170e05e860260704bd4dd2
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:485

drawable:plant_squash | PNG
Destination: img/plants/plant_squash.png
res/drawable-nodpi/plant_squash.png | dimensions=191x177 | bytes=67658 | sha256=aeaf02de53cc2481f7f2b37c6347667ba71a3eb9497535e7699ec8363fe4c195
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:267

drawable:plant_string_beans | PNG
Destination: img/plants/plant_string_beans.png
res/drawable-nodpi/plant_string_beans.png | dimensions=188x175 | bytes=63973 | sha256=889a72cf385de7f9ababee4e9daf69020ba9d514b838cdd28579c74175bb58ed
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:169

drawable:plant_sweet_potato | PNG
Destination: img/plants/plant_sweet_potato.png
res/drawable-nodpi/plant_sweet_potato.png | dimensions=192x193 | bytes=65194 | sha256=de7286ecf64ab0a7242c61eb8648f6632ebb699dd510600ec0e64ad8d067b33f
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:363

drawable:plant_taro | PNG
Destination: img/plants/plant_taro.png
res/drawable-nodpi/plant_taro.png | dimensions=172x210 | bytes=80201 | sha256=906d388a1c45be19d76c0dacc8a72ea8136369565aeec77ca4ee3ac9fe8dccca
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:375

drawable:plant_tomato | PNG
Destination: img/plants/plant_tomato.png
res/drawable-nodpi/plant_tomato.png | dimensions=183x168 | bytes=58495 | sha256=9dd930fa15c338de7eedde722e6296cc6889ca06bfe6109daeb528cc6a80e8ca
Referenced by:
  java/com/example/releaf/data/PlantRepository.java:157

drawable:practice_prepare | PNG
Destination: img/recycling/practice_prepare.png
res/drawable-nodpi/practice_prepare.png | dimensions=380x275 | bytes=145934 | sha256=2ba48c637c7350fbe7040f509ab3542f5413089f91c606b1e0bfa6b37b38b23c
Referenced by:
  java/com/example/releaf/waste/RecyclingConceptsActivity.java:24

drawable:practice_reuse | PNG
Destination: img/recycling/practice_reuse.png
res/drawable-nodpi/practice_reuse.png | dimensions=380x310 | bytes=161348 | sha256=f6cbb5ea4500cc92529732d75064b5d2e4637f9b4d483ea8ca7a3bd5f2c20e5c
Referenced by:
  java/com/example/releaf/waste/RecyclingConceptsActivity.java:25

drawable:practice_separate | PNG
Destination: img/recycling/practice_separate.png
res/drawable-nodpi/practice_separate.png | dimensions=380x225 | bytes=146463 | sha256=e5ad7d7cba18f533a36740dccc6a2648100f669dacc366733468c3928e109f50
Referenced by:
  java/com/example/releaf/waste/RecyclingConceptsActivity.java:24

drawable:quote_1 | PNG
Destination: img/banners/quote_1.png
res/drawable/quote_1.png | dimensions=2000x750 | bytes=1412846 | sha256=aba11bf066567379a5f5da7c3aaef7ba44735cd21d07f4041a1693ce98d66141 | OVER 300 KB
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:401

drawable:quote_2 | PNG
Destination: img/banners/quote_2.png
res/drawable/quote_2.png | dimensions=2000x750 | bytes=1414611 | sha256=d142cc1404635ae583deee749bcfbc3760c1f0ad055c5011b20627ca8534cb28 | OVER 300 KB
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:402

drawable:quote_3 | PNG
Destination: img/banners/quote_3.png
res/drawable/quote_3.png | dimensions=2000x750 | bytes=1406489 | sha256=33a249693d3e3db6e3a616f5fe883c16ac0450e9e1e2ab89ea6fd02910d11dad | OVER 300 KB
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:403

drawable:quote_4 | PNG
Destination: img/banners/quote_4.png
res/drawable/quote_4.png | dimensions=2000x750 | bytes=1410655 | sha256=ae8a35c1cb96693988c2f67412a5e224f7529c9340e9fbad6392a8d7d8823a68 | OVER 300 KB
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:404

drawable:releaf_logo | unresolved
Destination: not an image destination
Referenced by:
  java/com/example/releaf/activities/HomeActivity.java:216
  java/com/example/releaf/activities/ProfileSetupActivity.java:244
  res/drawable/ic_launcher_foreground.xml:13
  res/drawable/ic_launcher_icon_green.xml:17
  res/drawable/launcher_icon_green.xml:13
  res/layout/activity_get_started.xml:23

drawable:releaf_logo_mark | PNG
Destination: img/branding/releaf_logo_mark.png
res/drawable-nodpi/releaf_logo_mark.png | dimensions=865x270 | bytes=91366 | sha256=214ca2837a1c4ddcdb300fe047fe9eee8605f68eb5ef12987d9cefd8d1aad62e
Referenced by:
  java/com/example/releaf/info/MenuActivity.java:72
  java/com/example/releaf/ui/ReleafBaseActivity.java:268

drawable:releaf_logo_wordmark | PNG
Destination: img/banners/releaf_logo_wordmark.png
res/drawable-nodpi/releaf_logo_wordmark.png | dimensions=906x310 | bytes=92107 | sha256=7e9d41a7a2d687122e56d018ec4e419e6ff8cdd6926f62a6823a7ef9eb365df8
Referenced by:
  res/drawable/splash_screen.xml:18
  res/layout/activity_main.xml:19

drawable:releaf_logo2_splash_icon | PNG
Destination: img/branding/releaf_logo2_splash_icon.png
res/drawable-nodpi/releaf_logo2_splash_icon.png | dimensions=1152x1152 | bytes=79556 | sha256=9d9fcd048ed273292d93705bb6c2a9759f35c546856413af0ce101c924232a50
Referenced by:
  res/values/themes.xml:30
  res/values-night/themes.xml:28

drawable:rubber | PNG
Destination: img/waste/rubber.png
res/drawable/rubber.png | dimensions=115x88 | bytes=15304 | sha256=9b837c6b9e8d4ef274f1e059828e153d85b1c2b030a014795a5d4c0bff6c8293
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:27

drawable:season_cool_icon | PNG
Destination: img/seasons/season_cool_icon.png
res/drawable-nodpi/season_cool_icon.png | dimensions=512x512 | bytes=186130 | sha256=9df94cffc657210fd3de64a33c0baa0bd8f70eb6115c434f509cf5c0dfe9dcc4
Referenced by:
  java/com/example/releaf/plantation/RecommendedPlantsActivity.java:120
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:52

drawable:season_dry_icon | PNG
Destination: img/seasons/season_dry_icon.png
res/drawable-nodpi/season_dry_icon.png | dimensions=512x512 | bytes=145086 | sha256=23a07b1e346016a3707bfa6a9db0966d73ee9a15623360127ebe55fe40246ff2
Referenced by:
  java/com/example/releaf/plantation/RecommendedPlantsActivity.java:121
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:53

drawable:season_rainy_icon | PNG
Destination: img/seasons/season_rainy_icon.png
res/drawable-nodpi/season_rainy_icon.png | dimensions=512x512 | bytes=157523 | sha256=8c10234aa81c0a055894eff939fbaec93ba94070b64f9ec8834b1cd3db107a13
Referenced by:
  java/com/example/releaf/plantation/RecommendedPlantsActivity.java:119
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:51

drawable:soil_loam | PNG
Destination: img/soil/soil_loam.png
res/drawable/soil_loam.png | dimensions=153x146 | bytes=38590 | sha256=be3c3363b8ba7a7ecd0bd3e761ab8846bc469ccb839f8c0cc8067bc9e212040a
res/drawable-nodpi/soil_loam.png | dimensions=440x421 | bytes=264932 | sha256=98ee9b274d0e2a8e0815401fde502549618edf3bf6101559748038a03692d240
Referenced by:
  java/com/example/releaf/plantation/SoilRequirementsActivity.java:24

drawable:soil_nutrients | PNG
Destination: img/soil/soil_nutrients.png
res/drawable/soil_nutrients.png | dimensions=143x147 | bytes=31824 | sha256=23b0e4abd65ac7a025c8c13afd42ab9cf273b83dde07a414df1a40856946af2c
res/drawable-nodpi/soil_nutrients.png | dimensions=429x440 | bytes=242029 | sha256=cce8ba7f90fa2e0a29bcbb8dadc2ee572581951ec2c3869e2742cb734189344b
Referenced by:
  java/com/example/releaf/plantation/SoilRequirementsActivity.java:24

drawable:soil_ph2 | PNG
Destination: img/soil/soil_ph2.png
res/drawable/soil_ph2.png | dimensions=1435x1096 | bytes=1656659 | sha256=b64791f3a402fb19caaca765e9b1a1c7f9ed3ae357b578ccc21d9ccfbb3c90c9 | OVER 300 KB
Referenced by:
  java/com/example/releaf/plantation/SoilRequirementsActivity.java:25

drawable:soil_preparation_tips | PNG
Destination: img/soil/soil_preparation_tips.png
res/drawable/soil_preparation_tips.png | dimensions=161x130 | bytes=30928 | sha256=46dceaa309d32c6af10f5e52ef0496a8cbcfd6041199ed6d3c30a5c3cf1a0bd6
Referenced by:
  java/com/example/releaf/plantation/SoilRequirementsActivity.java:25

drawable:splash_screen | XML-composite
Destination: not an image destination
res/drawable/splash_screen.xml | dimensions=N/A | bytes=638 | sha256=4ba2b7ca89eaaf48777ac47becad433173ca33abfdcd594ef341f851216464e4
Referenced by:
  res/values/themes.xml:21
  res/values-night/themes.xml:19

drawable:steel_cans | PNG
Destination: img/waste/steel_cans.png
res/drawable/steel_cans.png | dimensions=153x106 | bytes=22621 | sha256=3eb05269e009ee544aff5c88c109a3410bb3ed838f1b09d2d2e7dd7cde3ca26f
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:30

drawable:synthetic_fabrics | PNG
Destination: img/waste/synthetic_fabrics.png
res/drawable/synthetic_fabrics.png | dimensions=134x128 | bytes=25211 | sha256=eb262d7e538bc92981e85d73a66c06cfa3545779802e8c5ee0ccd6e60c2cce22
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:28

drawable:treated_wood | PNG
Destination: img/waste/treated_wood.png
res/drawable/treated_wood.png | dimensions=151x97 | bytes=19833 | sha256=736fabf6c2c8d9697cee38ecd507556c9ceda36618cb3ce0f5b02dc51ad5d38e
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:32

drawable:waste_food_scraps | PNG
Destination: img/waste/waste_food_scraps.png
res/drawable-nodpi/waste_food_scraps.png | dimensions=300x283 | bytes=66067 | sha256=7c899df6280e12171d10799fc8ed9ca08d490e97b78661e0c52ac16090c5ddb0
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:31
  java/com/example/releaf/waste/WasteClassificationActivity.java:21

drawable:waste_glass | PNG
Destination: img/waste/waste_glass.png
res/drawable-nodpi/waste_glass.png | dimensions=223x292 | bytes=63247 | sha256=e15e1bb5252ec304cef694bc419f87010b02116cf87dccc6675d2bcdd37a5dee
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:26

drawable:waste_leaves | PNG
Destination: img/waste/waste_leaves.png
res/drawable-nodpi/waste_leaves.png | dimensions=252x261 | bytes=61828 | sha256=ec25c2a282eff9294b2266dc5c4230d17a10f9f16a408fc47b3363d7abb66949
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:32

drawable:waste_metal | PNG
Destination: img/waste/waste_metal.png
res/drawable-nodpi/waste_metal.png | dimensions=300x259 | bytes=50858 | sha256=d697a3820269abab70390ce0e41b35164548ba84f6b944e533b31ad3876c6e7b
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:27

drawable:waste_other_plastics | PNG
Destination: img/waste/waste_other_plastics.png
res/drawable-nodpi/waste_other_plastics.png | dimensions=268x248 | bytes=48761 | sha256=1291cbab2a0b8da16612a25a5c6f13db15242622437fca98a88ad2f8ce33efb8
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:26

drawable:waste_paper | PNG
Destination: img/waste/waste_paper.png
res/drawable-nodpi/waste_paper.png | dimensions=300x290 | bytes=68206 | sha256=f959802f7c0f88aa97548bc5249aeeac15d96c9323b871753a6fd97332a88b3d
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:25

drawable:waste_plant_materials | PNG
Destination: img/waste/waste_plant_materials.png
res/drawable-nodpi/waste_plant_materials.png | dimensions=261x271 | bytes=90307 | sha256=74b0e322afaba489de5332bbfeb11290b9152d841cc05030302f500e7bfb46b8
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:33

drawable:waste_plastic_bottles | PNG
Destination: img/waste/waste_plastic_bottles.png
res/drawable-nodpi/waste_plastic_bottles.png | dimensions=209x245 | bytes=51686 | sha256=ca1574bc9d05c1ef40016ca3bd5431373d9af52e2fa60cc2d390e3230ab3dc1d
Referenced by:
  java/com/example/releaf/waste/NonBiodegradableActivity.java:25
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:24
  java/com/example/releaf/waste/WasteClassificationActivity.java:22

drawable:waste_selected_plastics | PNG
Destination: img/waste/waste_selected_plastics.png
res/drawable-nodpi/waste_selected_plastics.png | dimensions=247x266 | bytes=63727 | sha256=c02de95f1d6c76350eef6317a0e1a543c838108adaa9f04103dd538e21697954
Referenced by:
  java/com/example/releaf/waste/RecyclableActivity.java:28
  java/com/example/releaf/waste/WasteClassificationActivity.java:23

drawable:wood | PNG
Destination: img/waste/wood.png
res/drawable/wood.png | dimensions=150x97 | bytes=22570 | sha256=7498d33335309a8b60d98a309c3a21bec0f8f6611d863bc9eccaa139c90a6413
Referenced by:
  java/com/example/releaf/waste/BiodegradableActivity.java:36

mipmap:ic_launcher | XML-composite
Destination: not an image destination
res/mipmap-anydpi-v26/ic_launcher.xml | dimensions=N/A | bytes=282 | sha256=f2d3356785cc3339236a905af25a33daf44b48825d821d562df12c4eb29a3f2f
res/mipmap-hdpi/ic_launcher.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-mdpi/ic_launcher.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-xhdpi/ic_launcher.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-xxhdpi/ic_launcher.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-xxxhdpi/ic_launcher.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
Referenced by:
  AndroidManifest.xml:14

mipmap:ic_launcher_round | XML-composite
Destination: not an image destination
res/mipmap-anydpi-v26/ic_launcher_round.xml | dimensions=N/A | bytes=282 | sha256=f2d3356785cc3339236a905af25a33daf44b48825d821d562df12c4eb29a3f2f
res/mipmap-hdpi/ic_launcher_round.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-mdpi/ic_launcher_round.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-xhdpi/ic_launcher_round.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-xxhdpi/ic_launcher_round.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
res/mipmap-xxxhdpi/ic_launcher_round.xml | dimensions=N/A | bytes=160 | sha256=908945f0cc29b0833f0f87e04389d3b27be4499e12715e5ac03821d3d425fc91
Referenced by:
  AndroidManifest.xml:16

ALL SOURCE IMAGE FILES
res/drawable/aluminum.png | dimensions=155x110 | bytes=23553 | sha256=8f9f1a4517aeba8c2ca21c1902531aebebc7cda1e8739a7f8a6132fe88dbe3e5
res/drawable/animal_waste.png | dimensions=151x110 | bytes=18633 | sha256=5475284af9a14318f69b2793f719322773215038a309a9cd1eb5fad8e24a3060
res/drawable/batteries.png | dimensions=99x83 | bytes=9208 | sha256=7aeec45848af438123f4ae3e11cf0cbe5a673e2e9c4eeecc72a476c31272029c
res/drawable/cardboard_boxes.png | dimensions=156x101 | bytes=22479 | sha256=9492782134456faebb1163836ee2414031259eb298d9a1f0a83bd78ab181c219
res/drawable/cardboard.png | dimensions=152x97 | bytes=16160 | sha256=e4654fd77e764f75131cbc98a41c3737733c8b8dcd654fce6370d30acf324311
res/drawable/ceramics.png | dimensions=127x97 | bytes=20252 | sha256=0075e0de92ae5e4c438b3c7bc8d1f3e84dd4c9d0cce11ccade560ab0a88746ff
res/drawable/chatgpt_image_reference.png | dimensions=1254x1254 | bytes=1287658 | sha256=03cb08df0ebf17bb23b8d730b99bf9fa3b56aa58785b95a02b599ac9c512dfaa | OVER 300 KB
res/drawable/coffee_grounds.png | dimensions=146x95 | bytes=19885 | sha256=f8cdbf37adc2f4fb77e55b265c8479dc46456859aed5e68fefa1e467bfae8dce
res/drawable/cotton_fabrics.png | dimensions=119x128 | bytes=24401 | sha256=e8849a4c044b7a81ddfe58bafb238e4a2ea4842607a3f6eb6ed2a5ac3485b9f0
res/drawable/drainage.png | dimensions=126x149 | bytes=33810 | sha256=cb4de136d92f195c20ed9b50d07e6972d8b021c9de8d1e1fd9cae23bc0a5c632
res/drawable/egg_shells.png | dimensions=131x88 | bytes=12969 | sha256=e825ebfc650519ca91772b60b67a63a77f152cb4fd2ab470fb00d1dba39e32ac
res/drawable/electronics.png | dimensions=135x88 | bytes=17644 | sha256=64468c4168800a840e463fe88d7ab0a081479279185fa0425b9cd84d3d2d277c
res/drawable/green_bird_transparent.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
res/drawable/magazines.png | dimensions=159x96 | bytes=31516 | sha256=0c708c43421dec2e3f6bf6c1486a4e1d0c894aef99c8715c796d18355f2aeba6
res/drawable/paper_products.png | dimensions=155x107 | bytes=22112 | sha256=2bf39b2345ab7108085c3893f00cfb09a7ad56e5cf11d6d0704137a68d9be612
res/drawable/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable/quote_1.png | dimensions=2000x750 | bytes=1412846 | sha256=aba11bf066567379a5f5da7c3aaef7ba44735cd21d07f4041a1693ce98d66141 | OVER 300 KB
res/drawable/quote_2.png | dimensions=2000x750 | bytes=1414611 | sha256=d142cc1404635ae583deee749bcfbc3760c1f0ad055c5011b20627ca8534cb28 | OVER 300 KB
res/drawable/quote_3.png | dimensions=2000x750 | bytes=1406489 | sha256=33a249693d3e3db6e3a616f5fe883c16ac0450e9e1e2ab89ea6fd02910d11dad | OVER 300 KB
res/drawable/quote_4.png | dimensions=2000x750 | bytes=1410655 | sha256=ae8a35c1cb96693988c2f67412a5e224f7529c9340e9fbad6392a8d7d8823a68 | OVER 300 KB
res/drawable/releaf_logo2.png | dimensions=2000x2000 | bytes=206192 | sha256=3ee5594a8787826e5ee5ffdc662dc2f106b49e2fe850652396880d854fad1b5f
res/drawable/rubber.png | dimensions=115x88 | bytes=15304 | sha256=9b837c6b9e8d4ef274f1e059828e153d85b1c2b030a014795a5d4c0bff6c8293
res/drawable/soil_loam.png | dimensions=153x146 | bytes=38590 | sha256=be3c3363b8ba7a7ecd0bd3e761ab8846bc469ccb839f8c0cc8067bc9e212040a
res/drawable/soil_nutrients.png | dimensions=143x147 | bytes=31824 | sha256=23b0e4abd65ac7a025c8c13afd42ab9cf273b83dde07a414df1a40856946af2c
res/drawable/soil_ph2.png | dimensions=1435x1096 | bytes=1656659 | sha256=b64791f3a402fb19caaca765e9b1a1c7f9ed3ae357b578ccc21d9ccfbb3c90c9 | OVER 300 KB
res/drawable/soil_preparation_tips.png | dimensions=161x130 | bytes=30928 | sha256=46dceaa309d32c6af10f5e52ef0496a8cbcfd6041199ed6d3c30a5c3cf1a0bd6
res/drawable/steel_cans.png | dimensions=153x106 | bytes=22621 | sha256=3eb05269e009ee544aff5c88c109a3410bb3ed838f1b09d2d2e7dd7cde3ca26f
res/drawable/synthetic_fabrics.png | dimensions=134x128 | bytes=25211 | sha256=eb262d7e538bc92981e85d73a66c06cfa3545779802e8c5ee0ccd6e60c2cce22
res/drawable/treated_wood.png | dimensions=151x97 | bytes=19833 | sha256=736fabf6c2c8d9697cee38ecd507556c9ceda36618cb3ce0f5b02dc51ad5d38e
res/drawable/wood.png | dimensions=150x97 | bytes=22570 | sha256=7498d33335309a8b60d98a309c3a21bec0f8f6611d863bc9eccaa139c90a6413
res/drawable-hdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-mdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-nodpi/card_1.png | dimensions=557x186 | bytes=207506 | sha256=cbe690a5e95c21518c4c070a3e2c0ba25ab7b7328f082a02ca4422c9154243d3
res/drawable-nodpi/card_2.png | dimensions=557x187 | bytes=215333 | sha256=23247b44f9f4ab6e5822b9a3fd88f7eb11a04978eacaa02998d8fc4555c3cbf5
res/drawable-nodpi/card_3.png | dimensions=557x190 | bytes=211872 | sha256=819b72e031ed3bc7c4f7f4541978bacff72bc9f1aeca2a3bace0dc856731758e
res/drawable-nodpi/card_4.png | dimensions=556x185 | bytes=148842 | sha256=6b9ca235ff2309e6119984e5c890e7b6cc7199de2d9543392b446be9ba55cb82
res/drawable-nodpi/guide_cardboard.png | dimensions=380x262 | bytes=154669 | sha256=9dd4c41b79d50d4128754a8c8af744e322f5829c618b1ca374fa81bfc1347b6e
res/drawable-nodpi/guide_glass.png | dimensions=380x368 | bytes=200441 | sha256=82870b41dc1038ed0f578174a80953c4ab82a5366b2ecbeb957e11dca4c09ac6
res/drawable-nodpi/guide_metal.png | dimensions=380x284 | bytes=168025 | sha256=876b4e0b57b2d132558fa5b993bfa6564e9150b1500895174aea4c832ba1fbf2
res/drawable-nodpi/guide_paper.png | dimensions=380x278 | bytes=157702 | sha256=d43ae4cbafbaede8e66d18c9b6a3710f7f5a31c4d18c18f294af2107563eee06
res/drawable-nodpi/home_banner_card_1.png | dimensions=1200x400 | bytes=670973 | sha256=a6d9e283d377de3c60a4ae66d21bb04af04fbfee35fe85ba8d2ba870ff1c68a9 | OVER 300 KB
res/drawable-nodpi/home_banner_card_2.png | dimensions=1200x400 | bytes=996955 | sha256=20a29a03e353378665ccc6cacacf87656d8b231d11ae7144d1623330d59f3c45 | OVER 300 KB
res/drawable-nodpi/home_banner_card_3.png | dimensions=1200x400 | bytes=1005524 | sha256=22a451aa80b0d0867196a5e04846a2454ee04e9d6a5cca4d5d1c10a38dd9a1b0 | OVER 300 KB
res/drawable-nodpi/home_banner_card_4.png | dimensions=1200x400 | bytes=945127 | sha256=3e5ae480d5ef98e11dc21d23642281de878bc19b78f7cc53518d818aa078af52 | OVER 300 KB
res/drawable-nodpi/home_banner.png | dimensions=347x116 | bytes=82897 | sha256=c1d60dd4c85a3066103175f2e928845bcc0d4ec2cbfa9176695326ceb0bd77ed
res/drawable-nodpi/home_pest_icon.png | dimensions=48x48 | bytes=5461 | sha256=d758eb698515089ffef4bb12f71e4521bacea8bd41037c29d47f339fb97e14f3
res/drawable-nodpi/home_plant_icon.png | dimensions=48x48 | bytes=4934 | sha256=beee44ec1208c17b83c2bd8ee8f567d4b95999258a2186a090d5ccc7580547ac
res/drawable-nodpi/home_waste_icon.png | dimensions=48x48 | bytes=4701 | sha256=2426415a56b03c4bb91f48efeae6af39a00edd5a33ffc77692dc53dd622f62e3
res/drawable-nodpi/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
res/drawable-nodpi/ic_launcher_mark.png | dimensions=512x512 | bytes=31163 | sha256=1f82a973522be79e2e8a5bd1cce2c72d52f90ee079a384c842b05ca9610f2288
res/drawable-nodpi/icon_about_emoji.png | dimensions=30x30 | bytes=5273 | sha256=fc44c33a4ab4a59caa5331d342e0a0f3e888dd0ad81f476c50ddd176a58bbe11
res/drawable-nodpi/icon_broom_emoji.png | dimensions=36x36 | bytes=3904 | sha256=c8080040240bcd955cce76b67be6d56feb05291d4d1dfcad24382e6eb18ffce3
res/drawable-nodpi/icon_can_emoji.png | dimensions=24x24 | bytes=3928 | sha256=1e073a89905c31b577849e76ef3e5d665aa7b08119b72b8316ba6151a946aced
res/drawable-nodpi/icon_cardboard_emoji.png | dimensions=24x24 | bytes=4382 | sha256=437d70225bc2dcc82132d6225609143ea1e2c21699586935bbac751eeb91fd15
res/drawable-nodpi/icon_carton_emoji.png | dimensions=24x24 | bytes=4141 | sha256=5e19979388294fc82f258484b7e5b1218fac9a4e94f63e845dcc45a8f65b367e
res/drawable-nodpi/icon_caterpillar_emoji.png | dimensions=36x36 | bytes=5194 | sha256=e19d01442d97a6da8e69386764121d8b92aa28ae4f5698f0e0bd3af2c31fe9a7
res/drawable-nodpi/icon_envelope_emoji.png | dimensions=24x24 | bytes=3280 | sha256=23de54dac31cfbf6be10238b12116ae0b12f94fb1853438f91693b537fdf09a5
res/drawable-nodpi/icon_exit_emoji.png | dimensions=30x30 | bytes=4352 | sha256=072c35055ee73d3b2d661df7a1b8c9076aa10602243a068f8df51a3097434cbd
res/drawable-nodpi/icon_falling_leaves_emoji.png | dimensions=32x32 | bytes=4704 | sha256=a82d868acb03e9ce2b608b699488b9fc519cb851ae7dd08f75471a7464962ce7
res/drawable-nodpi/icon_faq_emoji.png | dimensions=24x24 | bytes=3182 | sha256=3ae668d84a3cbb190dbc943b8c87c756cc6543446a7e55cc66b00cd1f1e41755
res/drawable-nodpi/icon_gallery_emoji.png | dimensions=40x40 | bytes=7540 | sha256=f8ac8833804251f8a12ff4b90cd485fe15f33414621b3e3392c80164b495efd5
res/drawable-nodpi/icon_glass_bottle_emoji.png | dimensions=24x24 | bytes=3650 | sha256=2574c5c6a3956f8054ac6434cb34a1b40fab972d53cdea6c65c26f2a3f7ef565
res/drawable-nodpi/icon_glass_container_emoji.png | dimensions=24x24 | bytes=3920 | sha256=75324291a9fafc07303b3e5714c7a1071c3ae2bac6516605bbe9208c0f60becb
res/drawable-nodpi/icon_glass_jar_emoji.png | dimensions=24x24 | bytes=3835 | sha256=a5aee855a923fd27d5c01980ddbbeedefa624d6e27c44afebe9cc07da0c2df5a
res/drawable-nodpi/icon_home_emoji.png | dimensions=40x40 | bytes=6712 | sha256=195443aa4e042eba851ef4b2b299d9d7ea786edaf57b3c88d8f13e332ad3825c
res/drawable-nodpi/icon_ladybug_emoji.png | dimensions=36x36 | bytes=5476 | sha256=14094804b02532058227017b402974262ddd9a64b04f20759c5f86d4cc2fe5b0
res/drawable-nodpi/icon_leaf_branch_emoji.png | dimensions=36x36 | bytes=5211 | sha256=ccacd9b78de8ee3532f4cb2bf9b2f282f8c00d07f26a6aa650370bc25d35aaf8
res/drawable-nodpi/icon_magazine_emoji.png | dimensions=24x24 | bytes=4123 | sha256=db03c6ef97ac090e65841a02e3ab522f9940e9197dfc06e75eabfff8f6727976
res/drawable-nodpi/icon_newspaper_emoji.png | dimensions=24x24 | bytes=3796 | sha256=8e8f45307dc0c25a06dc7013e3df3d40d16b6c25b7d90dcc1d9451c658c7eeb4
res/drawable-nodpi/icon_notification_emoji.png | dimensions=40x40 | bytes=6202 | sha256=6c0e63105eb949812208819d66cd7f868ee661fe2d2646599b27e2f83cad31dd
res/drawable-nodpi/icon_paper_emoji.png | dimensions=24x24 | bytes=3629 | sha256=cab21128c4f274d9bce9ffa78269048bff01dc57cfd4af389e73fbf34e675311
res/drawable-nodpi/icon_recycle_emoji.png | dimensions=28x28 | bytes=4413 | sha256=bb555f1d6c6e4a86e49f33e065870b542ccb98ade5f2e0aafcee23e5abbe248b
res/drawable-nodpi/icon_scissors_emoji.png | dimensions=36x36 | bytes=5067 | sha256=dbc8cbe272bcbe7da9a32574bad136719fa6ac348c01a1683c6cb4bd1612d0dc
res/drawable-nodpi/icon_search_emoji.png | dimensions=36x36 | bytes=5188 | sha256=b019e5e6ff96e146644cdb7ddd3186de4617fa6487946e7a24302353bf3305f8
res/drawable-nodpi/icon_soap_emoji.png | dimensions=36x36 | bytes=4487 | sha256=9cf62245bfff7e4cdda67eb6cd59a6a642d4f356741d7c513a61e072f2133744
res/drawable-nodpi/icon_sprout_emoji.png | dimensions=36x36 | bytes=4195 | sha256=42a1a475f5eeaa8f0324045ceea49807154a48454ea5e62e43adb6de8d5599e9
res/drawable-nodpi/icon_terms_emoji.png | dimensions=30x30 | bytes=5395 | sha256=f21a2fe18982a8f073b1fdc60b3145fd9f1888052e58b62703e344fac4649254
res/drawable-nodpi/icon_water_drop_emoji.png | dimensions=36x36 | bytes=4592 | sha256=4b96445e2c6a2c7400d29cd829c889ace2705bbbf45f2e039ca71633e64fb9b6
res/drawable-nodpi/overview_common_pests_icon.png | dimensions=58x58 | bytes=7377 | sha256=360f9a627abc8d4bb51cc663fcbc069ee29b77d5f974ea930863931db5854614
res/drawable-nodpi/overview_pest_causes_icon.png | dimensions=58x58 | bytes=6638 | sha256=91df8f2606ee09f09359b45804f838bf1f910aedfe6a649df7a0d951b6a2b0f5
res/drawable-nodpi/overview_pest_characteristics_icon.png | dimensions=58x58 | bytes=7039 | sha256=6082d08f73fd4303c45808028b7965a30ef89d7eac43446cee530031af693c46
res/drawable-nodpi/overview_pest_prevention_icon.png | dimensions=58x58 | bytes=6949 | sha256=4916761a757dd60364d17ed56e74f58e5ecffbe1ad2beff39423deda58f4783a
res/drawable-nodpi/overview_pest_techniques_icon.png | dimensions=58x58 | bytes=6465 | sha256=a86d4b320a05db106be68f0d3ec6d2b5890502dabc9b89bf7d937c84aca762a0
res/drawable-nodpi/overview_plant_care_icon.png | dimensions=58x58 | bytes=6629 | sha256=f406cbaf05d48fd00b01ce87871db5764d3f6c693fe365f90f5d70534d418254
res/drawable-nodpi/overview_plant_information_icon.png | dimensions=58x58 | bytes=6606 | sha256=69abd1907fba34e490798223d8743521b2af1dc2e9836f3b465a1e27306f5a31
res/drawable-nodpi/overview_recommended_plants_icon.png | dimensions=58x58 | bytes=6759 | sha256=f52c938cccfea704c56c899ba2c9295d2735381f3ff4462a2e0c9602551372c3
res/drawable-nodpi/overview_recyclable_materials_icon.png | dimensions=58x58 | bytes=6362 | sha256=91aeb594b0f0bd66538f33184d354bccad8fdad4a2c769456a02dccfd3d5eedc
res/drawable-nodpi/overview_recycling_concepts_icon.png | dimensions=58x58 | bytes=6656 | sha256=f65917a0688a427788b823ad337922ab5e005768ba484943cd31c99f95ad9283
res/drawable-nodpi/overview_recycling_tips_icon.png | dimensions=58x58 | bytes=5782 | sha256=30623946d1034c79c962e7d765c20eefdcaa709c8e234d8e9ee3eee5a5d9326a
res/drawable-nodpi/overview_seasonal_planting_icon.png | dimensions=58x58 | bytes=6711 | sha256=4ff8d896690ec7b87bd397508fee7f6273e0655185cb673f5b68900fdda05eb3
res/drawable-nodpi/overview_soil_requirements_icon.png | dimensions=58x58 | bytes=6148 | sha256=f8cfc493af5aa7f7b6b8126826ee3bee5331ac528687338304e793e0fda2e6c6
res/drawable-nodpi/overview_waste_classification_icon.png | dimensions=58x58 | bytes=7168 | sha256=22e9af34211601866f238bde04445539e1bd03f6504cc36a26da615cba3df347
res/drawable-nodpi/overview_waste_segregation_icon.png | dimensions=58x58 | bytes=7001 | sha256=7fd8ce790fa10ca426e0703a9263c0820eafc3c14a1fa5e69da766db003b8ca3
res/drawable-nodpi/pest_aphids.png | dimensions=233x179 | bytes=58782 | sha256=b32a14176cf7b04371223ba25ed812962f0720a41cf6caf8a8c91b5237a1378e
res/drawable-nodpi/pest_armyworms.png | dimensions=231x166 | bytes=84505 | sha256=257fc1ca5976d631f4a4a890c50fc4aba6afa939cbb16382bc941f1b96c0477a
res/drawable-nodpi/pest_bean_weevil.png | dimensions=360x267 | bytes=159461 | sha256=98845d1cba38ef2d3c61f3485a3325ca0badd3400e2c28d404ae0778a2440bab
res/drawable-nodpi/pest_brown_planthopper.png | dimensions=215x157 | bytes=65377 | sha256=c801b05dd80c708fc3dfaaba6279e8f51b2c0a1f0a3e3d04c97fdc64545aa178
res/drawable-nodpi/pest_cabbage_looper.png | dimensions=223x158 | bytes=68453 | sha256=26085cb125cf66ea76851db106447f5e179100579dea1ba65f986db5554c656b
res/drawable-nodpi/pest_caterpillars.png | dimensions=231x166 | bytes=84505 | sha256=257fc1ca5976d631f4a4a890c50fc4aba6afa939cbb16382bc941f1b96c0477a
res/drawable-nodpi/pest_citrus_leafminer.png | dimensions=360x265 | bytes=129868 | sha256=9be1c70012f398f8e0fe3a3ba00e05a9ea131479283d5b844bdfa879880db503
res/drawable-nodpi/pest_corn_borer.png | dimensions=223x162 | bytes=95932 | sha256=45db686c315b071516cb768111a7a8434410a795a39f1c2f618a87e439bb5477
res/drawable-nodpi/pest_corn_earworm.png | dimensions=221x168 | bytes=88734 | sha256=5634c2c5d7b7c2dba37b20409cc4f1801b06cbe36c10829875b7041566218779
res/drawable-nodpi/pest_cucumber_beetles.png | dimensions=229x170 | bytes=83794 | sha256=b199af086456bf7f4baef30c3bb2ed40058a0fce80d9f077ce77cb9d66f28877
res/drawable-nodpi/pest_cutworms.png | dimensions=224x175 | bytes=89421 | sha256=da617532a6f7ae9d354e56493747933f2c3a9e32b5c1bce7e2690d382c991cb0
res/drawable-nodpi/pest_diamondback_moth.png | dimensions=218x156 | bytes=91213 | sha256=71e07a60f7a6165e0c1586104d501d23c7dd7403730a7b68f07c8ddfda8565cc
res/drawable-nodpi/pest_eggplant_shoot_fruit_borer.png | dimensions=227x167 | bytes=100063 | sha256=412f3614744ed946b60e92028cc7982c6282299ed2422ac8759b5c34371c05af
res/drawable-nodpi/pest_fall_armyworm.png | dimensions=227x158 | bytes=86713 | sha256=b3bfe80535b998bfcc18ab3e84ffc5ca1f676c1c477755cc913042b3dcf7d625
res/drawable-nodpi/pest_flea_beetles.png | dimensions=223x170 | bytes=85708 | sha256=c0c5a02de7d194eeb18862747f012c7cf05c4d4300eff47810d42ccfdf1e2a05
res/drawable-nodpi/pest_fruit_flies.png | dimensions=214x169 | bytes=66771 | sha256=c7fd6c63d3626b2815a7cbfccfd43fb8554cd05d6ea0f4273bf12ba7d900815c
res/drawable-nodpi/pest_leafminers.png | dimensions=210x170 | bytes=74341 | sha256=0b88f16e2699613545d8f7f30bdcbf2910de3d72e96b8a48ef69f4e3c4767f79
res/drawable-nodpi/pest_mealybugs.png | dimensions=219x177 | bytes=81265 | sha256=1afe6cef6f21bab4346f85ab18095949bfdc0d8b3a70ee123d21edbe57f42085
res/drawable-nodpi/pest_melon_fruit_fly.png | dimensions=227x165 | bytes=87492 | sha256=9ff448f20ab56cdaa39288bbfd2f6913eb87059751a7cb95e923b259424ba8ee
res/drawable-nodpi/pest_potato_tuber_moth.png | dimensions=360x241 | bytes=150600 | sha256=d297599ec81e4d25a9469b3b6082bd9b4ab2284725164f11e8b35f1729b0574c
res/drawable-nodpi/pest_psyllids.png | dimensions=230x165 | bytes=87788 | sha256=9485a3eaa7a64e76ca49757b9b7e32a24f68c0153435707f0cdf65851372a5cf
res/drawable-nodpi/pest_rice_black_bug.png | dimensions=217x151 | bytes=72075 | sha256=c3f954dca93d036adb3bb40a4f70a3124f9d56b584520fec4a2e0e4c46cffdad
res/drawable-nodpi/pest_rice_hispa.png | dimensions=218x161 | bytes=82634 | sha256=c990bacc65debed56602299aded62d1e8b0f013bc0102ba8d8609c5a3937053d
res/drawable-nodpi/pest_rice_leaf_folder.png | dimensions=221x151 | bytes=76878 | sha256=4f2b55fb25d42a952e3f0707246b77ebcd0bfdb2e2cdf44944804ded7047ddf7
res/drawable-nodpi/pest_rice_stem_borer.png | dimensions=218x144 | bytes=62009 | sha256=e3ecb302fc2ff695d639f37b188cbbcf2e44058367f59020c802cfa6bbd955a1
res/drawable-nodpi/pest_root_knot_nematodes.png | dimensions=221x166 | bytes=102926 | sha256=55f456eb1a2d3ad8de553ac30d60163d08875ae1ed999e3a805f3a023eb32210
res/drawable-nodpi/pest_scale_insects.png | dimensions=219x165 | bytes=53166 | sha256=b68357f375b79675a4404cae541819cf61379ec1039bcd1004da6eff069b6872
res/drawable-nodpi/pest_snails.png | dimensions=223x165 | bytes=92460 | sha256=768d6dbc33e7e8d0113ffa91b96e508b015b1c5b50d63729dfb12489c0f68c5c
res/drawable-nodpi/pest_spider_mites.png | dimensions=218x166 | bytes=95317 | sha256=c416eb857b9f056bc157daf33643efb82752b2eea8cfd814e24ccb9316f76d72
res/drawable-nodpi/pest_squash_bug.png | dimensions=220x154 | bytes=84731 | sha256=ec82cf06a812aef1d033b7df3b992d5a2beb190ec19a5926c60a64b7aaf7c1df
res/drawable-nodpi/pest_stink_bugs.png | dimensions=223x161 | bytes=89801 | sha256=8780252959bb0c5d7267a8169c16bd97f965b04e593858ed31990cbd512732d1
res/drawable-nodpi/pest_thrips.png | dimensions=212x173 | bytes=64438 | sha256=93a03a44b5b5fbd80b1698c042f4a2dcaec6146ddf4acb54c307ae08d66bfa08
res/drawable-nodpi/pest_tomato_hornworm.png | dimensions=228x157 | bytes=88658 | sha256=366e1f78c58d31b5f65f3dd2c8ad567dceef3081d20eb89f19def9e23bcbe5fe
res/drawable-nodpi/pest_whiteflies.png | dimensions=223x174 | bytes=78445 | sha256=9837c7b0b51018db21c54a17d8f8cee2d48b924f4deffd544834b62461e652f2
res/drawable-nodpi/plant_alugbati.png | dimensions=194x224 | bytes=85124 | sha256=d325a2d8b63c8bc43e3ad1c87a8c0bca95ed2e07231125226f17a982a8a19bbd
res/drawable-nodpi/plant_bell_pepper.png | dimensions=186x190 | bytes=58577 | sha256=ce9772e27710a8a41c6113f9e791a66860caa96baa17f3827ea3837cee6d3cfc
res/drawable-nodpi/plant_bitter_gourd.png | dimensions=187x186 | bytes=73242 | sha256=4046bf0fadf66b3f57c6738e92157a632aa310069356af097ab0060f310efa60
res/drawable-nodpi/plant_bottle_gourd.png | dimensions=174x211 | bytes=59701 | sha256=0a3426dd1f3ef31778bc0bbfd9a1e212547993f100cea76b513e6a2fc5fbca35
res/drawable-nodpi/plant_broccoli.png | dimensions=184x180 | bytes=76504 | sha256=1df2ae01dd292e2aa84dfa142eda4ff4b665b90204cccc2785984ddfb2a3b28f
res/drawable-nodpi/plant_cabbage.png | dimensions=188x184 | bytes=81223 | sha256=6a71c67a8c6bd05acae5181c46eb7ab189f474d9ed6d3347d348858fe3c17d6e
res/drawable-nodpi/plant_carrot.png | dimensions=181x227 | bytes=69627 | sha256=cbd0453521743abd5e4db31d74c26d7db9c1f2b7ee6f4f56ae448a1f7d308899
res/drawable-nodpi/plant_cauliflower.png | dimensions=192x180 | bytes=77831 | sha256=482566fb3377491db027d15a771a6e3b9899391e12288d8999670f14fc75a20b
res/drawable-nodpi/plant_celery.png | dimensions=182x194 | bytes=63689 | sha256=4190a54b76e5c64f1b8642a03339ac883670e5e112d3dbc5ad7f3c519adf60e2
res/drawable-nodpi/plant_chili_pepper.png | dimensions=185x189 | bytes=60983 | sha256=661986541319cbc4a28e432583b7e5e661cb0a17260bcb9b1e39a8e8d6d07252
res/drawable-nodpi/plant_chinese_cabbage.png | dimensions=174x194 | bytes=71391 | sha256=43905fc7c5fdcd96c45e2e7ba2f9388eebdcc118cb3844f9e2a29eef70f29466
res/drawable-nodpi/plant_corn.png | dimensions=173x221 | bytes=67582 | sha256=25a993e95d9d0b90e88b1940c2c495189d5a4f6fba4b2f4bd4ed9ca8aa6ff627
res/drawable-nodpi/plant_cucumber.png | dimensions=186x168 | bytes=55072 | sha256=980b54ef45d61a9e6f0ffe7713994b9767b9291cc8f867eaaeeda51f504bd2ea
res/drawable-nodpi/plant_eggplant.png | dimensions=186x172 | bytes=59876 | sha256=b6d4e53c48eb8c03485719d55b47548652b69dd7d0d48863e89ff171f916d930
res/drawable-nodpi/plant_kangkong.png | dimensions=198x205 | bytes=83506 | sha256=4c65b9f00039e69cae021400914cdd4d6ef40b99f38d43b02419014fe8918ee8
res/drawable-nodpi/plant_lettuce.png | dimensions=192x192 | bytes=84427 | sha256=c3d1f71a799a4e41fa4dcb84ff8fd8ba108f1f5b0664ba5fd3eb26d292329e84
res/drawable-nodpi/plant_mustard_greens.png | dimensions=192x205 | bytes=76145 | sha256=8d97f5082f672d927ebe235202f64c6fc1648a73fc13e59eef846b7af9f58b63
res/drawable-nodpi/plant_okra.png | dimensions=177x173 | bytes=56761 | sha256=339f729868b0d596e69ca4dab9ef003dd1d6ab3d827f5bbae8fc6fa6283eced9
res/drawable-nodpi/plant_peanut.png | dimensions=175x190 | bytes=68466 | sha256=00e2dd1e5fa37ad9a64f85bc99dbe208ed218238e155bcfec25952c23c57cb42
res/drawable-nodpi/plant_pechay.png | dimensions=193x187 | bytes=66681 | sha256=80894d1dd6584ec29ebd9b0572b8b6725fe27aad230b2ef5e5f0d4c43571a69f
res/drawable-nodpi/plant_potato.png | dimensions=181x182 | bytes=58524 | sha256=028c65d9f24b65ae10dd044961105b46a787c8edec14612936e07dc0525112b6
res/drawable-nodpi/plant_radish.png | dimensions=170x199 | bytes=67014 | sha256=bc6c54f54f179d3adba1a586ce1ee3c54195d1ace2d677e166ef77cfbb06dc43
res/drawable-nodpi/plant_rice.png | dimensions=183x219 | bytes=68173 | sha256=8bc67f4beb42e41f92b0d7a940508d9e854c901c14da42f29595c5c86fac6fd7
res/drawable-nodpi/plant_ridge_gourd.png | dimensions=186x205 | bytes=78711 | sha256=a7b3884ca8c0407abfc0330691070711848b830ba248843187ec9bd7de274cdc
res/drawable-nodpi/plant_snow_pea.png | dimensions=186x189 | bytes=63138 | sha256=98db2d590d7bbc5531591e5c8bf1eb7b06feeec564170e05e860260704bd4dd2
res/drawable-nodpi/plant_squash.png | dimensions=191x177 | bytes=67658 | sha256=aeaf02de53cc2481f7f2b37c6347667ba71a3eb9497535e7699ec8363fe4c195
res/drawable-nodpi/plant_string_beans.png | dimensions=188x175 | bytes=63973 | sha256=889a72cf385de7f9ababee4e9daf69020ba9d514b838cdd28579c74175bb58ed
res/drawable-nodpi/plant_sweet_potato.png | dimensions=192x193 | bytes=65194 | sha256=de7286ecf64ab0a7242c61eb8648f6632ebb699dd510600ec0e64ad8d067b33f
res/drawable-nodpi/plant_taro.png | dimensions=172x210 | bytes=80201 | sha256=906d388a1c45be19d76c0dacc8a72ea8136369565aeec77ca4ee3ac9fe8dccca
res/drawable-nodpi/plant_tomato.png | dimensions=183x168 | bytes=58495 | sha256=9dd930fa15c338de7eedde722e6296cc6889ca06bfe6109daeb528cc6a80e8ca
res/drawable-nodpi/practice_prepare.png | dimensions=380x275 | bytes=145934 | sha256=2ba48c637c7350fbe7040f509ab3542f5413089f91c606b1e0bfa6b37b38b23c
res/drawable-nodpi/practice_recycle.png | dimensions=211x267 | bytes=51460 | sha256=d9dfefb73bdf52dfe23d383799b9ad39eeea8ac72945fa29097d1d3836ca4962
res/drawable-nodpi/practice_reuse.png | dimensions=380x310 | bytes=161348 | sha256=f6cbb5ea4500cc92529732d75064b5d2e4637f9b4d483ea8ca7a3bd5f2c20e5c
res/drawable-nodpi/practice_separate.png | dimensions=380x225 | bytes=146463 | sha256=e5ad7d7cba18f533a36740dccc6a2648100f669dacc366733468c3928e109f50
res/drawable-nodpi/recycle_standard.png | dimensions=512x512 | bytes=4479 | sha256=e961fbfceb1b989773ec76730915251dc01a000cdf6251c794f822558959351a
res/drawable-nodpi/releaf_launch_reference.png | dimensions=720x1600 | bytes=126082 | sha256=253998042bdebe11816667a5f1d64d831e33d5e98b2881dddd9d9221ef9cb443
res/drawable-nodpi/releaf_logo_mark.png | dimensions=865x270 | bytes=91366 | sha256=214ca2837a1c4ddcdb300fe047fe9eee8605f68eb5ef12987d9cefd8d1aad62e
res/drawable-nodpi/releaf_logo_wordmark.png | dimensions=906x310 | bytes=92107 | sha256=7e9d41a7a2d687122e56d018ec4e419e6ff8cdd6926f62a6823a7ef9eb365df8
res/drawable-nodpi/releaf_logo2_splash_icon.png | dimensions=1152x1152 | bytes=79556 | sha256=9d9fcd048ed273292d93705bb6c2a9759f35c546856413af0ce101c924232a50
res/drawable-nodpi/releaf_splash_icon.png | dimensions=576x576 | bytes=28120 | sha256=8c62657ce192bef38af1e9e8b8d71cead0acb360929b84717e806660b8cc7622
res/drawable-nodpi/season_cool_icon.png | dimensions=512x512 | bytes=186130 | sha256=9df94cffc657210fd3de64a33c0baa0bd8f70eb6115c434f509cf5c0dfe9dcc4
res/drawable-nodpi/season_cool.png | dimensions=302x420 | bytes=57867 | sha256=58a609422e5f80b6a15a39432644beb62f84c17232c556fa82a03526ebf1c06d
res/drawable-nodpi/season_dry_icon.png | dimensions=512x512 | bytes=145086 | sha256=23a07b1e346016a3707bfa6a9db0966d73ee9a15623360127ebe55fe40246ff2
res/drawable-nodpi/season_dry.png | dimensions=210x420 | bytes=30674 | sha256=40d61b7e18b627ad63358ac6726bee5148c5a099fac6a970c9436a0caae0c2fe
res/drawable-nodpi/season_rainy_icon.png | dimensions=512x512 | bytes=157523 | sha256=8c10234aa81c0a055894eff939fbaec93ba94070b64f9ec8834b1cd3db107a13
res/drawable-nodpi/season_rainy.png | dimensions=358x420 | bytes=83543 | sha256=c0ba4c397e7a4516fe4879d1996b2c865de2bb1114211754371dbd0946731573
res/drawable-nodpi/soil_drainage.png | dimensions=440x440 | bytes=273250 | sha256=205728c6d84f525d1b42845828a85307c32d447845478888af92485139d0f460
res/drawable-nodpi/soil_loam.png | dimensions=440x421 | bytes=264932 | sha256=98ee9b274d0e2a8e0815401fde502549618edf3bf6101559748038a03692d240
res/drawable-nodpi/soil_nutrients.png | dimensions=429x440 | bytes=242029 | sha256=cce8ba7f90fa2e0a29bcbb8dadc2ee572581951ec2c3869e2742cb734189344b
res/drawable-nodpi/soil_ph.png | dimensions=440x390 | bytes=221555 | sha256=739d7bbd1945c12fc4182740ed6ce19ffd8a255860d44037b85a05e7102de8af
res/drawable-nodpi/soil_preparation.png | dimensions=440x341 | bytes=170864 | sha256=634ed84ffbab97199e6c25f762c2d7503ea867813800ee9378484bdb644fa09e
res/drawable-nodpi/splash_bottom_art.png | dimensions=402x244 | bytes=133258 | sha256=9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6
res/drawable-nodpi/waste_biodegradable.png | dimensions=393x420 | bytes=154668 | sha256=e9f50d391a3e352efa4a3a8eabf21ffc444110c12eaf9799935d5303fa8106ca
res/drawable-nodpi/waste_cans.png | dimensions=221x236 | bytes=64230 | sha256=6a8519d480c9f9785b5cc02352442672199a97d42dfaebb79de3317c0c396777
res/drawable-nodpi/waste_food_scraps.png | dimensions=300x283 | bytes=66067 | sha256=7c899df6280e12171d10799fc8ed9ca08d490e97b78661e0c52ac16090c5ddb0
res/drawable-nodpi/waste_glass.png | dimensions=223x292 | bytes=63247 | sha256=e15e1bb5252ec304cef694bc419f87010b02116cf87dccc6675d2bcdd37a5dee
res/drawable-nodpi/waste_leaves.png | dimensions=252x261 | bytes=61828 | sha256=ec25c2a282eff9294b2266dc5c4230d17a10f9f16a408fc47b3363d7abb66949
res/drawable-nodpi/waste_metal.png | dimensions=300x259 | bytes=50858 | sha256=d697a3820269abab70390ce0e41b35164548ba84f6b944e533b31ad3876c6e7b
res/drawable-nodpi/waste_non_biodegradable.png | dimensions=420x420 | bytes=167799 | sha256=ede66017c501251a14f3a65963c68df991f05de4666985b36d230f2a5dbf4f96
res/drawable-nodpi/waste_other_plastics.png | dimensions=268x248 | bytes=48761 | sha256=1291cbab2a0b8da16612a25a5c6f13db15242622437fca98a88ad2f8ce33efb8
res/drawable-nodpi/waste_paper.png | dimensions=300x290 | bytes=68206 | sha256=f959802f7c0f88aa97548bc5249aeeac15d96c9323b871753a6fd97332a88b3d
res/drawable-nodpi/waste_plant_materials.png | dimensions=261x271 | bytes=90307 | sha256=74b0e322afaba489de5332bbfeb11290b9152d841cc05030302f500e7bfb46b8
res/drawable-nodpi/waste_plastic_bottles.png | dimensions=209x245 | bytes=51686 | sha256=ca1574bc9d05c1ef40016ca3bd5431373d9af52e2fa60cc2d390e3230ab3dc1d
res/drawable-nodpi/waste_recyclable.png | dimensions=415x420 | bytes=178608 | sha256=a6eafc2f908150fef69ed5feb4ecdd459fb9bdcb2542c7316b227f07eb0b1398
res/drawable-nodpi/waste_selected_plastics.png | dimensions=247x266 | bytes=63727 | sha256=c02de95f1d6c76350eef6317a0e1a543c838108adaa9f04103dd538e21697954
res/drawable-xhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxxhdpi/ic_launcher_mark.png | dimensions=432x432 | bytes=25797 | sha256=17c72f863cfbfbce19dff6c749d4cf004854271f7a3db32fb777b13321924237
res/drawable-xxxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38

UNREFERENCED PNG FILES - EXCLUDED
res/drawable/green_bird_transparent.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
res/drawable/releaf_logo2.png | dimensions=2000x2000 | bytes=206192 | sha256=3ee5594a8787826e5ee5ffdc662dc2f106b49e2fe850652396880d854fad1b5f
res/drawable-nodpi/card_1.png | dimensions=557x186 | bytes=207506 | sha256=cbe690a5e95c21518c4c070a3e2c0ba25ab7b7328f082a02ca4422c9154243d3
res/drawable-nodpi/card_2.png | dimensions=557x187 | bytes=215333 | sha256=23247b44f9f4ab6e5822b9a3fd88f7eb11a04978eacaa02998d8fc4555c3cbf5
res/drawable-nodpi/card_3.png | dimensions=557x190 | bytes=211872 | sha256=819b72e031ed3bc7c4f7f4541978bacff72bc9f1aeca2a3bace0dc856731758e
res/drawable-nodpi/card_4.png | dimensions=556x185 | bytes=148842 | sha256=6b9ca235ff2309e6119984e5c890e7b6cc7199de2d9543392b446be9ba55cb82
res/drawable-nodpi/home_banner_card_1.png | dimensions=1200x400 | bytes=670973 | sha256=a6d9e283d377de3c60a4ae66d21bb04af04fbfee35fe85ba8d2ba870ff1c68a9 | OVER 300 KB
res/drawable-nodpi/home_banner_card_2.png | dimensions=1200x400 | bytes=996955 | sha256=20a29a03e353378665ccc6cacacf87656d8b231d11ae7144d1623330d59f3c45 | OVER 300 KB
res/drawable-nodpi/home_banner_card_3.png | dimensions=1200x400 | bytes=1005524 | sha256=22a451aa80b0d0867196a5e04846a2454ee04e9d6a5cca4d5d1c10a38dd9a1b0 | OVER 300 KB
res/drawable-nodpi/home_banner_card_4.png | dimensions=1200x400 | bytes=945127 | sha256=3e5ae480d5ef98e11dc21d23642281de878bc19b78f7cc53518d818aa078af52 | OVER 300 KB
res/drawable-nodpi/home_banner.png | dimensions=347x116 | bytes=82897 | sha256=c1d60dd4c85a3066103175f2e928845bcc0d4ec2cbfa9176695326ceb0bd77ed
res/drawable-nodpi/ic_launcher_mark.png | dimensions=512x512 | bytes=31163 | sha256=1f82a973522be79e2e8a5bd1cce2c72d52f90ee079a384c842b05ca9610f2288
res/drawable-nodpi/icon_about_emoji.png | dimensions=30x30 | bytes=5273 | sha256=fc44c33a4ab4a59caa5331d342e0a0f3e888dd0ad81f476c50ddd176a58bbe11
res/drawable-nodpi/icon_broom_emoji.png | dimensions=36x36 | bytes=3904 | sha256=c8080040240bcd955cce76b67be6d56feb05291d4d1dfcad24382e6eb18ffce3
res/drawable-nodpi/icon_caterpillar_emoji.png | dimensions=36x36 | bytes=5194 | sha256=e19d01442d97a6da8e69386764121d8b92aa28ae4f5698f0e0bd3af2c31fe9a7
res/drawable-nodpi/icon_exit_emoji.png | dimensions=30x30 | bytes=4352 | sha256=072c35055ee73d3b2d661df7a1b8c9076aa10602243a068f8df51a3097434cbd
res/drawable-nodpi/icon_falling_leaves_emoji.png | dimensions=32x32 | bytes=4704 | sha256=a82d868acb03e9ce2b608b699488b9fc519cb851ae7dd08f75471a7464962ce7
res/drawable-nodpi/icon_faq_emoji.png | dimensions=24x24 | bytes=3182 | sha256=3ae668d84a3cbb190dbc943b8c87c756cc6543446a7e55cc66b00cd1f1e41755
res/drawable-nodpi/icon_ladybug_emoji.png | dimensions=36x36 | bytes=5476 | sha256=14094804b02532058227017b402974262ddd9a64b04f20759c5f86d4cc2fe5b0
res/drawable-nodpi/icon_leaf_branch_emoji.png | dimensions=36x36 | bytes=5211 | sha256=ccacd9b78de8ee3532f4cb2bf9b2f282f8c00d07f26a6aa650370bc25d35aaf8
res/drawable-nodpi/icon_scissors_emoji.png | dimensions=36x36 | bytes=5067 | sha256=dbc8cbe272bcbe7da9a32574bad136719fa6ac348c01a1683c6cb4bd1612d0dc
res/drawable-nodpi/icon_search_emoji.png | dimensions=36x36 | bytes=5188 | sha256=b019e5e6ff96e146644cdb7ddd3186de4617fa6487946e7a24302353bf3305f8
res/drawable-nodpi/icon_soap_emoji.png | dimensions=36x36 | bytes=4487 | sha256=9cf62245bfff7e4cdda67eb6cd59a6a642d4f356741d7c513a61e072f2133744
res/drawable-nodpi/icon_sprout_emoji.png | dimensions=36x36 | bytes=4195 | sha256=42a1a475f5eeaa8f0324045ceea49807154a48454ea5e62e43adb6de8d5599e9
res/drawable-nodpi/icon_terms_emoji.png | dimensions=30x30 | bytes=5395 | sha256=f21a2fe18982a8f073b1fdc60b3145fd9f1888052e58b62703e344fac4649254
res/drawable-nodpi/icon_water_drop_emoji.png | dimensions=36x36 | bytes=4592 | sha256=4b96445e2c6a2c7400d29cd829c889ace2705bbbf45f2e039ca71633e64fb9b6
res/drawable-nodpi/pest_armyworms.png | dimensions=231x166 | bytes=84505 | sha256=257fc1ca5976d631f4a4a890c50fc4aba6afa939cbb16382bc941f1b96c0477a
res/drawable-nodpi/pest_corn_earworm.png | dimensions=221x168 | bytes=88734 | sha256=5634c2c5d7b7c2dba37b20409cc4f1801b06cbe36c10829875b7041566218779
res/drawable-nodpi/pest_eggplant_shoot_fruit_borer.png | dimensions=227x167 | bytes=100063 | sha256=412f3614744ed946b60e92028cc7982c6282299ed2422ac8759b5c34371c05af
res/drawable-nodpi/pest_melon_fruit_fly.png | dimensions=227x165 | bytes=87492 | sha256=9ff448f20ab56cdaa39288bbfd2f6913eb87059751a7cb95e923b259424ba8ee
res/drawable-nodpi/practice_recycle.png | dimensions=211x267 | bytes=51460 | sha256=d9dfefb73bdf52dfe23d383799b9ad39eeea8ac72945fa29097d1d3836ca4962
res/drawable-nodpi/recycle_standard.png | dimensions=512x512 | bytes=4479 | sha256=e961fbfceb1b989773ec76730915251dc01a000cdf6251c794f822558959351a
res/drawable-nodpi/releaf_launch_reference.png | dimensions=720x1600 | bytes=126082 | sha256=253998042bdebe11816667a5f1d64d831e33d5e98b2881dddd9d9221ef9cb443
res/drawable-nodpi/releaf_splash_icon.png | dimensions=576x576 | bytes=28120 | sha256=8c62657ce192bef38af1e9e8b8d71cead0acb360929b84717e806660b8cc7622
res/drawable-nodpi/season_cool.png | dimensions=302x420 | bytes=57867 | sha256=58a609422e5f80b6a15a39432644beb62f84c17232c556fa82a03526ebf1c06d
res/drawable-nodpi/season_dry.png | dimensions=210x420 | bytes=30674 | sha256=40d61b7e18b627ad63358ac6726bee5148c5a099fac6a970c9436a0caae0c2fe
res/drawable-nodpi/season_rainy.png | dimensions=358x420 | bytes=83543 | sha256=c0ba4c397e7a4516fe4879d1996b2c865de2bb1114211754371dbd0946731573
res/drawable-nodpi/soil_drainage.png | dimensions=440x440 | bytes=273250 | sha256=205728c6d84f525d1b42845828a85307c32d447845478888af92485139d0f460
res/drawable-nodpi/soil_ph.png | dimensions=440x390 | bytes=221555 | sha256=739d7bbd1945c12fc4182740ed6ce19ffd8a255860d44037b85a05e7102de8af
res/drawable-nodpi/soil_preparation.png | dimensions=440x341 | bytes=170864 | sha256=634ed84ffbab97199e6c25f762c2d7503ea867813800ee9378484bdb644fa09e
res/drawable-nodpi/splash_bottom_art.png | dimensions=402x244 | bytes=133258 | sha256=9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6
res/drawable-nodpi/waste_biodegradable.png | dimensions=393x420 | bytes=154668 | sha256=e9f50d391a3e352efa4a3a8eabf21ffc444110c12eaf9799935d5303fa8106ca
res/drawable-nodpi/waste_cans.png | dimensions=221x236 | bytes=64230 | sha256=6a8519d480c9f9785b5cc02352442672199a97d42dfaebb79de3317c0c396777
res/drawable-nodpi/waste_non_biodegradable.png | dimensions=420x420 | bytes=167799 | sha256=ede66017c501251a14f3a65963c68df991f05de4666985b36d230f2a5dbf4f96
res/drawable-nodpi/waste_recyclable.png | dimensions=415x420 | bytes=178608 | sha256=a6eafc2f908150fef69ed5feb4ecdd459fb9bdcb2542c7316b227f07eb0b1398
res/drawable-xxxhdpi/ic_launcher_mark.png | dimensions=432x432 | bytes=25797 | sha256=17c72f863cfbfbce19dff6c749d4cf004854271f7a3db32fb777b13321924237

XML SHAPES AND SELECTORS - CSS REFERENCE ONLY

bg_back_button
  java/com/example/releaf/ui/ReleafBaseActivity.java:200
  res/layout/activity_pest_identification.xml:31
  res/layout/activity_terms.xml:29

bg_dark_panel
  java/com/example/releaf/info/MenuActivity.java:231
  java/com/example/releaf/ui/ReleafBaseActivity.java:771
  java/com/example/releaf/ui/ReleafBaseActivity.java:795

bg_faq_answer
  java/com/example/releaf/info/FAQActivity.java:301

bg_faq_expand
  java/com/example/releaf/info/FAQActivity.java:273

bg_get_started_arrow
  res/layout/activity_main.xml:67

bg_green_button
  java/com/example/releaf/activities/ProfileActivity.java:507
  java/com/example/releaf/activities/ProfileSetupActivity.java:424
  java/com/example/releaf/media/ImageActivity.java:89
  java/com/example/releaf/media/NotificationActivity.java:89
  java/com/example/releaf/media/VideoActivity.java:139
  java/com/example/releaf/plantation/PlantDetailActivity.java:112
  java/com/example/releaf/plantation/SeasonDetailActivity.java:29
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:43
  java/com/example/releaf/ui/ReleafBaseActivity.java:406
  java/com/example/releaf/ui/ReleafBaseActivity.java:711
  java/com/example/releaf/waste/WasteClassificationActivity.java:44
  java/com/example/releaf/waste/WasteSegregationActivity.java:53
  res/layout/activity_get_started.xml:52
  res/layout/activity_home.xml:98
  res/layout/activity_home.xml:109
  res/layout/activity_home.xml:120
  res/layout/activity_home.xml:132
  res/layout/activity_image.xml:85
  res/layout/activity_image.xml:96
  res/layout/activity_image.xml:107
  res/layout/activity_image.xml:119
  res/layout/activity_main.xml:48
  res/layout/activity_notification.xml:83
  res/layout/activity_notification.xml:94
  res/layout/activity_notification.xml:105
  res/layout/activity_notification.xml:117
  res/layout/activity_video.xml:85
  res/layout/activity_video.xml:96
  res/layout/activity_video.xml:107
  res/layout/activity_video.xml:119

bg_green_card
  res/layout/activity_common_pests.xml:413
  res/layout/activity_pest_causes.xml:439
  res/layout/activity_pest_characteristics.xml:459
  res/layout/activity_pest_identification.xml:407
  res/layout/activity_pest_prevention.xml:451
  res/layout/activity_pest_techniques.xml:525
  res/layout/activity_plant_care.xml:385
  res/layout/activity_plant_information.xml:353
  res/layout/activity_recommended_plants.xml:395
  res/layout/activity_recyclable_materials.xml:150
  res/layout/activity_recyclable.xml:150
  res/layout/activity_seasonal_planting_guide.xml:265
  res/layout/activity_seasonal_planting.xml:178
  res/layout/activity_soil_requirements.xml:347

bg_home_card
  java/com/example/releaf/activities/HomeActivity.java:490

bg_home_nav_item
  java/com/example/releaf/ui/ReleafBaseActivity.java:608

bg_home_navigation
  java/com/example/releaf/ui/ReleafBaseActivity.java:527

bg_home_search
  java/com/example/releaf/activities/HomeActivity.java:274

bg_home_shortcut
  java/com/example/releaf/activities/HomeActivity.java:336

bg_menu_close
  java/com/example/releaf/info/MenuActivity.java:90
  java/com/example/releaf/ui/ReleafBaseActivity.java:286

bg_menu_panel
  java/com/example/releaf/info/MenuActivity.java:49
  java/com/example/releaf/ui/ReleafBaseActivity.java:249

bg_menu_pill
  java/com/example/releaf/info/MenuActivity.java:199
  java/com/example/releaf/info/MenuActivity.java:217
  java/com/example/releaf/ui/ReleafBaseActivity.java:349
  java/com/example/releaf/ui/ReleafBaseActivity.java:368

bg_menu_shadow
  java/com/example/releaf/info/MenuActivity.java:59

bg_nav_button
  java/com/example/releaf/ui/ReleafBaseActivity.java:908

bg_overview_card
  java/com/example/releaf/ui/ReleafBaseActivity.java:484

bg_releaf_gradient
  java/com/example/releaf/activities/HomeActivity.java:58
  java/com/example/releaf/activities/ProfileSetupActivity.java:167
  java/com/example/releaf/activities/ProfileSetupActivity.java:213
  java/com/example/releaf/ui/ReleafBaseActivity.java:102
  java/com/example/releaf/ui/ReleafBaseActivity.java:139
  res/layout/activity_about.xml:5
  res/layout/activity_biodegradable.xml:6
  res/layout/activity_common_pests.xml:6
  res/layout/activity_faq.xml:5
  res/layout/activity_get_started.xml:6
  res/layout/activity_home.xml:6
  res/layout/activity_image.xml:6
  res/layout/activity_main.xml:7
  res/layout/activity_non_biodegradable.xml:6
  res/layout/activity_notification.xml:6
  res/layout/activity_pest_causes.xml:6
  res/layout/activity_pest_characteristics.xml:6
  res/layout/activity_pest_control.xml:6
  res/layout/activity_pest_identification.xml:6
  res/layout/activity_pest_prevention.xml:6
  res/layout/activity_pest_techniques.xml:6
  res/layout/activity_plant_care.xml:6
  res/layout/activity_plant_information.xml:6
  res/layout/activity_plantation_management.xml:6
  res/layout/activity_recommended_plants.xml:6
  res/layout/activity_recyclable_materials.xml:6
  res/layout/activity_recyclable.xml:6
  res/layout/activity_recycling_concepts.xml:6
  res/layout/activity_recycling_tips.xml:6
  res/layout/activity_seasonal_planting_guide.xml:6
  res/layout/activity_seasonal_planting.xml:6
  res/layout/activity_soil_requirements.xml:6
  res/layout/activity_terms.xml:5
  res/layout/activity_video.xml:6
  res/layout/activity_waste_classification.xml:6
  res/layout/activity_waste_management.xml:6
  res/layout/activity_waste_segregation.xml:6
  res/values/themes.xml:12
  res/values-night/themes.xml:12

bg_search
  java/com/example/releaf/activities/ProfileSetupActivity.java:363
  java/com/example/releaf/ui/ReleafBaseActivity.java:842

bg_search_result
  java/com/example/releaf/ui/LiveSearchController.java:189

bg_white_card
  java/com/example/releaf/info/TermsActivity.java:197
  java/com/example/releaf/ui/LiveSearchController.java:74
  java/com/example/releaf/ui/ReleafBaseActivity.java:380
  java/com/example/releaf/ui/ReleafBaseActivity.java:783
  java/com/example/releaf/waste/RecyclableMaterialsActivity.java:67
  java/com/example/releaf/waste/WasteExamplesBaseActivity.java:71
  res/layout/activity_about.xml:66
  res/layout/activity_biodegradable.xml:72
  res/layout/activity_common_pests.xml:83
  res/layout/activity_common_pests.xml:130
  res/layout/activity_common_pests.xml:177
  res/layout/activity_common_pests.xml:224
  res/layout/activity_common_pests.xml:271
  res/layout/activity_common_pests.xml:318
  res/layout/activity_common_pests.xml:365
  res/layout/activity_faq.xml:66
  res/layout/activity_faq.xml:94
  res/layout/activity_faq.xml:122
  res/layout/activity_faq.xml:150
  res/layout/activity_faq.xml:178
  res/layout/activity_faq.xml:207
  res/layout/activity_home.xml:74
  res/layout/activity_home.xml:145
  res/layout/activity_home.xml:178
  res/layout/activity_home.xml:212
  res/layout/activity_image.xml:133
  res/layout/activity_non_biodegradable.xml:75
  res/layout/activity_notification.xml:131
  res/layout/activity_pest_causes.xml:83
  res/layout/activity_pest_causes.xml:130
  res/layout/activity_pest_causes.xml:167
  res/layout/activity_pest_causes.xml:214
  res/layout/activity_pest_causes.xml:251
  res/layout/activity_pest_causes.xml:288
  res/layout/activity_pest_causes.xml:335
  res/layout/activity_pest_causes.xml:372
  res/layout/activity_pest_causes.xml:409
  res/layout/activity_pest_characteristics.xml:83
  res/layout/activity_pest_characteristics.xml:130
  res/layout/activity_pest_characteristics.xml:177
  res/layout/activity_pest_characteristics.xml:224
  res/layout/activity_pest_characteristics.xml:271
  res/layout/activity_pest_characteristics.xml:308
  res/layout/activity_pest_characteristics.xml:345
  res/layout/activity_pest_characteristics.xml:392
  res/layout/activity_pest_characteristics.xml:429
  res/layout/activity_pest_control.xml:86
  res/layout/activity_pest_control.xml:117
  res/layout/activity_pest_control.xml:148
  res/layout/activity_pest_control.xml:179
  res/layout/activity_pest_control.xml:210
  res/layout/activity_pest_control.xml:242
  res/layout/activity_pest_identification.xml:94
  res/layout/activity_pest_identification.xml:131
  res/layout/activity_pest_identification.xml:178
  res/layout/activity_pest_identification.xml:225
  res/layout/activity_pest_identification.xml:272
  res/layout/activity_pest_identification.xml:319
  res/layout/activity_pest_identification.xml:348
  res/layout/activity_pest_identification.xml:377
  res/layout/activity_pest_prevention.xml:83
  res/layout/activity_pest_prevention.xml:130
  res/layout/activity_pest_prevention.xml:177
  res/layout/activity_pest_prevention.xml:224
  res/layout/activity_pest_prevention.xml:271
  res/layout/activity_pest_prevention.xml:308
  res/layout/activity_pest_prevention.xml:355
  res/layout/activity_pest_prevention.xml:384
  res/layout/activity_pest_prevention.xml:421
  res/layout/activity_pest_techniques.xml:83
  res/layout/activity_pest_techniques.xml:130
  res/layout/activity_pest_techniques.xml:177
  res/layout/activity_pest_techniques.xml:214
  res/layout/activity_pest_techniques.xml:251
  res/layout/activity_pest_techniques.xml:298
  res/layout/activity_pest_techniques.xml:345
  res/layout/activity_pest_techniques.xml:382
  res/layout/activity_pest_techniques.xml:419
  res/layout/activity_pest_techniques.xml:466
  res/layout/activity_pest_techniques.xml:495
  res/layout/activity_plant_care.xml:83
  res/layout/activity_plant_care.xml:130
  res/layout/activity_plant_care.xml:177
  res/layout/activity_plant_care.xml:224
  res/layout/activity_plant_care.xml:271
  res/layout/activity_plant_care.xml:318
  res/layout/activity_plant_care.xml:355
  res/layout/activity_plant_information.xml:83
  res/layout/activity_plant_information.xml:120
  res/layout/activity_plant_information.xml:149
  res/layout/activity_plant_information.xml:178
  res/layout/activity_plant_information.xml:207
  res/layout/activity_plant_information.xml:236
  res/layout/activity_plant_information.xml:265
  res/layout/activity_plant_information.xml:294
  res/layout/activity_plant_information.xml:323
  res/layout/activity_plantation_management.xml:86
  res/layout/activity_plantation_management.xml:117
  res/layout/activity_plantation_management.xml:148
  res/layout/activity_plantation_management.xml:179
  res/layout/activity_plantation_management.xml:211
  res/layout/activity_recommended_plants.xml:83
  res/layout/activity_recommended_plants.xml:130
  res/layout/activity_recommended_plants.xml:177
  res/layout/activity_recommended_plants.xml:224
  res/layout/activity_recommended_plants.xml:271
  res/layout/activity_recommended_plants.xml:318
  res/layout/activity_recommended_plants.xml:365
  res/layout/activity_recyclable_materials.xml:74
  res/layout/activity_recyclable.xml:83
  res/layout/activity_recyclable.xml:120
  res/layout/activity_recyclable.xml:184
  res/layout/activity_recycling_concepts.xml:86
  res/layout/activity_recycling_tips.xml:86
  res/layout/activity_seasonal_planting_guide.xml:83
  res/layout/activity_seasonal_planting_guide.xml:130
  res/layout/activity_seasonal_planting_guide.xml:177
  res/layout/activity_seasonal_planting_guide.xml:206
  res/layout/activity_seasonal_planting_guide.xml:235
  res/layout/activity_seasonal_planting.xml:85
  res/layout/activity_soil_requirements.xml:83
  res/layout/activity_soil_requirements.xml:112
  res/layout/activity_soil_requirements.xml:159
  res/layout/activity_soil_requirements.xml:233
  res/layout/activity_soil_requirements.xml:280
  res/layout/activity_soil_requirements.xml:317
  res/layout/activity_terms.xml:78
  res/layout/activity_video.xml:133
  res/layout/activity_waste_classification.xml:86
  res/layout/activity_waste_classification.xml:127
  res/layout/activity_waste_classification.xml:169
  res/layout/activity_waste_management.xml:86
  res/layout/activity_waste_management.xml:117
  res/layout/activity_waste_management.xml:148
  res/layout/activity_waste_management.xml:179
  res/layout/activity_waste_management.xml:211
  res/layout/activity_waste_segregation.xml:86

bg_white_card_interactive
  java/com/example/releaf/info/MenuActivity.java:285
  java/com/example/releaf/plantation/SeasonPickerBaseActivity.java:21
  java/com/example/releaf/ui/ReleafBaseActivity.java:426
  java/com/example/releaf/ui/ReleafBaseActivity.java:650
  java/com/example/releaf/ui/ReleafBaseActivity.java:675
  java/com/example/releaf/waste/WasteClassificationActivity.java:29

XML COMPOSITES - NOT COPIED IN THIS MILESTONE
drawable:ic_launcher_foreground
drawable:ic_launcher_icon_green
drawable:splash_screen
mipmap:ic_launcher
mipmap:ic_launcher_round

PNG OPTIMIZATION REVIEW
Threshold: greater than 300,000 bytes (300 KB).
res/drawable/chatgpt_image_reference.png | dimensions=1254x1254 | bytes=1287658 | sha256=03cb08df0ebf17bb23b8d730b99bf9fa3b56aa58785b95a02b599ac9c512dfaa | OVER 300 KB
res/drawable/green_bird_transparent.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
res/drawable/quote_1.png | dimensions=2000x750 | bytes=1412846 | sha256=aba11bf066567379a5f5da7c3aaef7ba44735cd21d07f4041a1693ce98d66141 | OVER 300 KB
res/drawable/quote_2.png | dimensions=2000x750 | bytes=1414611 | sha256=d142cc1404635ae583deee749bcfbc3760c1f0ad055c5011b20627ca8534cb28 | OVER 300 KB
res/drawable/quote_3.png | dimensions=2000x750 | bytes=1406489 | sha256=33a249693d3e3db6e3a616f5fe883c16ac0450e9e1e2ab89ea6fd02910d11dad | OVER 300 KB
res/drawable/quote_4.png | dimensions=2000x750 | bytes=1410655 | sha256=ae8a35c1cb96693988c2f67412a5e224f7529c9340e9fbad6392a8d7d8823a68 | OVER 300 KB
res/drawable/soil_ph2.png | dimensions=1435x1096 | bytes=1656659 | sha256=b64791f3a402fb19caaca765e9b1a1c7f9ed3ae357b578ccc21d9ccfbb3c90c9 | OVER 300 KB
res/drawable-nodpi/home_banner_card_1.png | dimensions=1200x400 | bytes=670973 | sha256=a6d9e283d377de3c60a4ae66d21bb04af04fbfee35fe85ba8d2ba870ff1c68a9 | OVER 300 KB
res/drawable-nodpi/home_banner_card_2.png | dimensions=1200x400 | bytes=996955 | sha256=20a29a03e353378665ccc6cacacf87656d8b231d11ae7144d1623330d59f3c45 | OVER 300 KB
res/drawable-nodpi/home_banner_card_3.png | dimensions=1200x400 | bytes=1005524 | sha256=22a451aa80b0d0867196a5e04846a2454ee04e9d6a5cca4d5d1c10a38dd9a1b0 | OVER 300 KB
res/drawable-nodpi/home_banner_card_4.png | dimensions=1200x400 | bytes=945127 | sha256=3e5ae480d5ef98e11dc21d23642281de878bc19b78f7cc53518d818aa078af52 | OVER 300 KB
res/drawable-nodpi/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
No resizing, conversion, or recompression authorized.

WARNINGS
WARNING: Known missing drawable: releaf_logo. No substitution.
WARNING: Protected image differs: img/banners/releaf_logo_wordmark.png versus res/drawable-nodpi/releaf_logo_wordmark.png. Existing website image retained.

ERRORS
None

READ-ONLY AUDIT
Android files written: 0
Website files written: 0
AUDIT FINISHED
~~~

## Appendix B — Original asset copy execution evidence

~~~text
RELEAF ASSET COPY - APPLY MODE

ANDROID ASSET AUDIT
Source: C:\Users\aldrich\Downloads\Releaf_final\Re_Leaf\app\src\main
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé (index)                  Γöé Values Γöé
Γö£ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö╝ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöñ
Γöé javaFiles                Γöé 68     Γöé
Γöé xmlFiles                 Γöé 120    Γöé
Γöé referencedResources      Γöé 193    Γöé
Γöé physicalImageFiles       Γöé 196    Γöé
Γöé physicalPngFiles         Γöé 196    Γöé
Γöé distinctPngNames         Γöé 188    Γöé
Γöé referencedPngResources   Γöé 143    Γöé
Γöé referencedPngCopies      Γöé 150    Γöé
Γöé unreferencedPhysicalPngs Γöé 46     Γöé
Γöé unreferencedDistinctPngs Γöé 45     Γöé
Γöé xmlVectors               Γöé 21     Γöé
Γöé xmlShapesAndSelectors    Γöé 23     Γöé
Γöé xmlComposites            Γöé 5      Γöé
Γöé otherImageResources      Γöé 0      Γöé
Γöé unresolvedResources      Γöé 1      Γöé
Γöé duplicateGroups          Γöé 3      Γöé
Γöé pngsOver300KB            Γöé 12     Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö┤ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ

RELEAF_LOGO SEARCH
NOT FOUND as a standalone drawable resource
XML name marker: res/drawable/releaf_splash_mark_vector.xml:5
No replacement logo will be selected.

DUPLICATE RESOURCE REPORT

drawable:plant_border_design
res/drawable/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-hdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-mdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
res/drawable-xxxhdpi/plant_border_design.png | dimensions=402x385 | bytes=119034 | sha256=5cc46bd1c0292eb9337a6dc1c996ee560f87b950dded16eabaabf3224da4fa38
Identical: YES
Recommended: res/drawable-hdpi/plant_border_design.png

drawable:soil_loam
res/drawable/soil_loam.png | dimensions=153x146 | bytes=38590 | sha256=be3c3363b8ba7a7ecd0bd3e761ab8846bc469ccb839f8c0cc8067bc9e212040a
res/drawable-nodpi/soil_loam.png | dimensions=440x421 | bytes=264932 | sha256=98ee9b274d0e2a8e0815401fde502549618edf3bf6101559748038a03692d240
Identical: NO
Recommended: res/drawable-nodpi/soil_loam.png
USER CHOICE REQUIRED. No variant selected.

drawable:soil_nutrients
res/drawable/soil_nutrients.png | dimensions=143x147 | bytes=31824 | sha256=23b0e4abd65ac7a025c8c13afd42ab9cf273b83dde07a414df1a40856946af2c
res/drawable-nodpi/soil_nutrients.png | dimensions=429x440 | bytes=242029 | sha256=cce8ba7f90fa2e0a29bcbb8dadc2ee572581951ec2c3869e2742cb734189344b
Identical: NO
Recommended: res/drawable-nodpi/soil_nutrients.png
USER CHOICE REQUIRED. No variant selected.

PROTECTED WEBSITE IMAGES

img/banners/ic_greeting_bird.png
Website: img/banners/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
Android: res/drawable-nodpi/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
SHA-256 match: YES
Action: NEVER OVERWRITE

img/banners/releaf_logo_wordmark.png
Website: img/banners/releaf_logo_wordmark.png | dimensions=2000x2000 | bytes=111944 | sha256=021d764d23eec2e5cf8e49029be248927e22c15dddd4bf5a413785ca97422800
Android: res/drawable-nodpi/releaf_logo_wordmark.png | dimensions=906x310 | bytes=92107 | sha256=7e9d41a7a2d687122e56d018ec4e419e6ff8cdd6926f62a6823a7ef9eb365df8
SHA-256 match: NO
Action: NEVER OVERWRITE

img/banners/splash_bottom_art.png
Website: img/banners/splash_bottom_art.png | dimensions=402x244 | bytes=133258 | sha256=9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6
Android: res/drawable-nodpi/splash_bottom_art.png | dimensions=402x244 | bytes=133258 | sha256=9fadd47f88834a37d1265fad50966baa710d691216dd35c3a114eb856d3e1eb6
SHA-256 match: YES
Action: NEVER OVERWRITE

XML VECTOR REPORT
res/drawable/ic_arrow_back_white_24.xml | convertible
{"colorReferences":["@color/white"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_arrow_forward_dark_20.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_bug_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_camera_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_camera_white_24.xml | convertible
{"colorReferences":["@color/white"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_chevron_right_20.xml | convertible
{"colorReferences":["@color/releaf_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_close_24.xml | convertible
{"colorReferences":["@color/black"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_delete_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_faq_expand_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_home_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_menu_24.xml | convertible
{"colorReferences":["@color/black"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_menu_close_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_notifications_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_overview_chevron.xml | convertible
{"colorReferences":["@color/releaf_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_photo_library_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_plant_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_play_20.xml | convertible
{"colorReferences":["@color/black"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_profile_faceless.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_recycling_24.xml | convertible
{"colorReferences":["@color/releaf_dark_green"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_search_18.xml | convertible
{"colorReferences":["@color/releaf_search_icon"],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}
res/drawable/ic_video_camera_24.xml | convertible
{"colorReferences":[],"themeReferences":[],"gradients":false,"trimPaths":false,"groups":false,"clipPaths":false}

PNG OPTIMIZATION REVIEW
Threshold: greater than 300,000 bytes (300 KB).
res/drawable/chatgpt_image_reference.png | dimensions=1254x1254 | bytes=1287658 | sha256=03cb08df0ebf17bb23b8d730b99bf9fa3b56aa58785b95a02b599ac9c512dfaa | OVER 300 KB
res/drawable/green_bird_transparent.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
res/drawable/quote_1.png | dimensions=2000x750 | bytes=1412846 | sha256=aba11bf066567379a5f5da7c3aaef7ba44735cd21d07f4041a1693ce98d66141 | OVER 300 KB
res/drawable/quote_2.png | dimensions=2000x750 | bytes=1414611 | sha256=d142cc1404635ae583deee749bcfbc3760c1f0ad055c5011b20627ca8534cb28 | OVER 300 KB
res/drawable/quote_3.png | dimensions=2000x750 | bytes=1406489 | sha256=33a249693d3e3db6e3a616f5fe883c16ac0450e9e1e2ab89ea6fd02910d11dad | OVER 300 KB
res/drawable/quote_4.png | dimensions=2000x750 | bytes=1410655 | sha256=ae8a35c1cb96693988c2f67412a5e224f7529c9340e9fbad6392a8d7d8823a68 | OVER 300 KB
res/drawable/soil_ph2.png | dimensions=1435x1096 | bytes=1656659 | sha256=b64791f3a402fb19caaca765e9b1a1c7f9ed3ae357b578ccc21d9ccfbb3c90c9 | OVER 300 KB
res/drawable-nodpi/home_banner_card_1.png | dimensions=1200x400 | bytes=670973 | sha256=a6d9e283d377de3c60a4ae66d21bb04af04fbfee35fe85ba8d2ba870ff1c68a9 | OVER 300 KB
res/drawable-nodpi/home_banner_card_2.png | dimensions=1200x400 | bytes=996955 | sha256=20a29a03e353378665ccc6cacacf87656d8b231d11ae7144d1623330d59f3c45 | OVER 300 KB
res/drawable-nodpi/home_banner_card_3.png | dimensions=1200x400 | bytes=1005524 | sha256=22a451aa80b0d0867196a5e04846a2454ee04e9d6a5cca4d5d1c10a38dd9a1b0 | OVER 300 KB
res/drawable-nodpi/home_banner_card_4.png | dimensions=1200x400 | bytes=945127 | sha256=3e5ae480d5ef98e11dc21d23642281de878bc19b78f7cc53518d818aa078af52 | OVER 300 KB
res/drawable-nodpi/ic_greeting_bird.png | dimensions=1254x1254 | bytes=1263331 | sha256=f89210f8500d999b692b6b4bb9d2cb01d0104e50214ad0e28c2a67eda0160dfe | OVER 300 KB
No resizing, conversion, or recompression authorized.

WARNINGS
WARNING: Known missing drawable: releaf_logo. No substitution.
WARNING: Protected image differs: img/banners/releaf_logo_wordmark.png versus res/drawable-nodpi/releaf_logo_wordmark.png. Existing website image retained.

ERRORS
None

ASSET COPY PLAN
COPY-ORIGINAL res/drawable/aluminum.png -> img/waste/aluminum.png decision=single-source
COPY-ORIGINAL res/drawable/animal_waste.png -> img/waste/animal_waste.png decision=single-source
COPY-ORIGINAL res/drawable/batteries.png -> img/waste/batteries.png decision=single-source
COPY-ORIGINAL res/drawable/cardboard.png -> img/waste/cardboard.png decision=single-source
COPY-ORIGINAL res/drawable/cardboard_boxes.png -> img/waste/cardboard_boxes.png decision=single-source
COPY-ORIGINAL res/drawable/ceramics.png -> img/waste/ceramics.png decision=single-source
COPY-ORIGINAL res/drawable/chatgpt_image_reference.png -> img/recycling/recycling_symbol.png decision=single-source
COPY-ORIGINAL res/drawable/coffee_grounds.png -> img/waste/coffee_grounds.png decision=single-source
COPY-ORIGINAL res/drawable/cotton_fabrics.png -> img/waste/cotton_fabrics.png decision=single-source
COPY-ORIGINAL res/drawable/drainage.png -> img/soil/drainage.png decision=single-source
COPY-ORIGINAL res/drawable/egg_shells.png -> img/waste/egg_shells.png decision=single-source
COPY-ORIGINAL res/drawable/electronics.png -> img/waste/electronics.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/guide_cardboard.png -> img/recycling/guide_cardboard.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/guide_glass.png -> img/recycling/guide_glass.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/guide_metal.png -> img/recycling/guide_metal.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/guide_paper.png -> img/recycling/guide_paper.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/home_pest_icon.png -> img/icons/home_pest_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/home_plant_icon.png -> img/icons/home_plant_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/home_waste_icon.png -> img/icons/home_waste_icon.png decision=single-source
CONVERT-SVG res/drawable/ic_arrow_back_white_24.xml -> img/icons/ic_arrow_back_white_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_arrow_forward_dark_20.xml -> img/icons/ic_arrow_forward_dark_20.svg decision=single-source
CONVERT-SVG res/drawable/ic_bug_24.xml -> img/icons/ic_bug_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_camera_24.xml -> img/icons/ic_camera_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_camera_white_24.xml -> img/icons/ic_camera_white_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_chevron_right_20.xml -> img/icons/ic_chevron_right_20.svg decision=single-source
CONVERT-SVG res/drawable/ic_close_24.xml -> img/icons/ic_close_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_delete_24.xml -> img/icons/ic_delete_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_faq_expand_24.xml -> img/icons/ic_faq_expand_24.svg decision=single-source
RETAIN-PROTECTED res/drawable-nodpi/ic_greeting_bird.png -> img/banners/ic_greeting_bird.png decision=single-source
  Android SHA-256 matches website: YES
CONVERT-SVG res/drawable/ic_home_24.xml -> img/icons/ic_home_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_menu_24.xml -> img/icons/ic_menu_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_menu_close_24.xml -> img/icons/ic_menu_close_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_notifications_24.xml -> img/icons/ic_notifications_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_overview_chevron.xml -> img/icons/ic_overview_chevron.svg decision=single-source
CONVERT-SVG res/drawable/ic_photo_library_24.xml -> img/icons/ic_photo_library_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_plant_24.xml -> img/icons/ic_plant_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_play_20.xml -> img/icons/ic_play_20.svg decision=single-source
CONVERT-SVG res/drawable/ic_profile_faceless.xml -> img/icons/ic_profile_faceless.svg decision=single-source
CONVERT-SVG res/drawable/ic_recycling_24.xml -> img/icons/ic_recycling_24.svg decision=single-source
CONVERT-SVG res/drawable/ic_search_18.xml -> img/icons/ic_search_18.svg decision=single-source
CONVERT-SVG res/drawable/ic_video_camera_24.xml -> img/icons/ic_video_camera_24.svg decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_can_emoji.png -> img/icons/icon_can_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_cardboard_emoji.png -> img/icons/icon_cardboard_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_carton_emoji.png -> img/icons/icon_carton_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_envelope_emoji.png -> img/icons/icon_envelope_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_gallery_emoji.png -> img/icons/icon_gallery_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_glass_bottle_emoji.png -> img/icons/icon_glass_bottle_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_glass_container_emoji.png -> img/icons/icon_glass_container_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_glass_jar_emoji.png -> img/icons/icon_glass_jar_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_home_emoji.png -> img/icons/icon_home_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_magazine_emoji.png -> img/icons/icon_magazine_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_newspaper_emoji.png -> img/icons/icon_newspaper_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_notification_emoji.png -> img/icons/icon_notification_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_paper_emoji.png -> img/icons/icon_paper_emoji.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/icon_recycle_emoji.png -> img/icons/icon_recycle_emoji.png decision=single-source
COPY-ORIGINAL res/drawable/magazines.png -> img/waste/magazines.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_common_pests_icon.png -> img/icons/overview_common_pests_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_pest_causes_icon.png -> img/icons/overview_pest_causes_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_pest_characteristics_icon.png -> img/icons/overview_pest_characteristics_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_pest_prevention_icon.png -> img/icons/overview_pest_prevention_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_pest_techniques_icon.png -> img/icons/overview_pest_techniques_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_plant_care_icon.png -> img/icons/overview_plant_care_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_plant_information_icon.png -> img/icons/overview_plant_information_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_recommended_plants_icon.png -> img/icons/overview_recommended_plants_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_recyclable_materials_icon.png -> img/icons/overview_recyclable_materials_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_recycling_concepts_icon.png -> img/icons/overview_recycling_concepts_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_recycling_tips_icon.png -> img/icons/overview_recycling_tips_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_seasonal_planting_icon.png -> img/icons/overview_seasonal_planting_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_soil_requirements_icon.png -> img/icons/overview_soil_requirements_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_waste_classification_icon.png -> img/icons/overview_waste_classification_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/overview_waste_segregation_icon.png -> img/icons/overview_waste_segregation_icon.png decision=single-source
COPY-ORIGINAL res/drawable/paper_products.png -> img/waste/paper_products.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_aphids.png -> img/pests/pest_aphids.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_bean_weevil.png -> img/pests/pest_bean_weevil.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_brown_planthopper.png -> img/pests/pest_brown_planthopper.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_cabbage_looper.png -> img/pests/pest_cabbage_looper.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_caterpillars.png -> img/pests/pest_caterpillars.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_citrus_leafminer.png -> img/pests/pest_citrus_leafminer.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_corn_borer.png -> img/pests/pest_corn_borer.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_cucumber_beetles.png -> img/pests/pest_cucumber_beetles.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_cutworms.png -> img/pests/pest_cutworms.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_diamondback_moth.png -> img/pests/pest_diamondback_moth.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_fall_armyworm.png -> img/pests/pest_fall_armyworm.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_flea_beetles.png -> img/pests/pest_flea_beetles.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_fruit_flies.png -> img/pests/pest_fruit_flies.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_leafminers.png -> img/pests/pest_leafminers.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_mealybugs.png -> img/pests/pest_mealybugs.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_potato_tuber_moth.png -> img/pests/pest_potato_tuber_moth.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_psyllids.png -> img/pests/pest_psyllids.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_rice_black_bug.png -> img/pests/pest_rice_black_bug.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_rice_hispa.png -> img/pests/pest_rice_hispa.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_rice_leaf_folder.png -> img/pests/pest_rice_leaf_folder.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_rice_stem_borer.png -> img/pests/pest_rice_stem_borer.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_root_knot_nematodes.png -> img/pests/pest_root_knot_nematodes.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_scale_insects.png -> img/pests/pest_scale_insects.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_snails.png -> img/pests/pest_snails.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_spider_mites.png -> img/pests/pest_spider_mites.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_squash_bug.png -> img/pests/pest_squash_bug.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_stink_bugs.png -> img/pests/pest_stink_bugs.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_thrips.png -> img/pests/pest_thrips.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_tomato_hornworm.png -> img/pests/pest_tomato_hornworm.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/pest_whiteflies.png -> img/pests/pest_whiteflies.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_alugbati.png -> img/plants/plant_alugbati.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_bell_pepper.png -> img/plants/plant_bell_pepper.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_bitter_gourd.png -> img/plants/plant_bitter_gourd.png decision=single-source
COPY-ORIGINAL res/drawable/plant_border_design.png -> img/branding/plant_border_design.png decision=identical-duplicates
COPY-ORIGINAL res/drawable-nodpi/plant_bottle_gourd.png -> img/plants/plant_bottle_gourd.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_broccoli.png -> img/plants/plant_broccoli.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_cabbage.png -> img/plants/plant_cabbage.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_carrot.png -> img/plants/plant_carrot.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_cauliflower.png -> img/plants/plant_cauliflower.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_celery.png -> img/plants/plant_celery.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_chili_pepper.png -> img/plants/plant_chili_pepper.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_chinese_cabbage.png -> img/plants/plant_chinese_cabbage.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_corn.png -> img/plants/plant_corn.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_cucumber.png -> img/plants/plant_cucumber.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_eggplant.png -> img/plants/plant_eggplant.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_kangkong.png -> img/plants/plant_kangkong.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_lettuce.png -> img/plants/plant_lettuce.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_mustard_greens.png -> img/plants/plant_mustard_greens.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_okra.png -> img/plants/plant_okra.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_peanut.png -> img/plants/plant_peanut.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_pechay.png -> img/plants/plant_pechay.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_potato.png -> img/plants/plant_potato.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_radish.png -> img/plants/plant_radish.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_rice.png -> img/plants/plant_rice.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_ridge_gourd.png -> img/plants/plant_ridge_gourd.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_snow_pea.png -> img/plants/plant_snow_pea.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_squash.png -> img/plants/plant_squash.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_string_beans.png -> img/plants/plant_string_beans.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_sweet_potato.png -> img/plants/plant_sweet_potato.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_taro.png -> img/plants/plant_taro.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/plant_tomato.png -> img/plants/plant_tomato.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/practice_prepare.png -> img/recycling/practice_prepare.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/practice_reuse.png -> img/recycling/practice_reuse.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/practice_separate.png -> img/recycling/practice_separate.png decision=single-source
COPY-ORIGINAL res/drawable/quote_1.png -> img/banners/quote_1.png decision=single-source
COPY-ORIGINAL res/drawable/quote_2.png -> img/banners/quote_2.png decision=single-source
COPY-ORIGINAL res/drawable/quote_3.png -> img/banners/quote_3.png decision=single-source
COPY-ORIGINAL res/drawable/quote_4.png -> img/banners/quote_4.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/releaf_logo_mark.png -> img/branding/releaf_logo_mark.png decision=single-source
RETAIN-PROTECTED res/drawable-nodpi/releaf_logo_wordmark.png -> img/banners/releaf_logo_wordmark.png decision=single-source
  Android SHA-256 matches website: NO
COPY-ORIGINAL res/drawable-nodpi/releaf_logo2_splash_icon.png -> img/branding/releaf_logo2_splash_icon.png decision=single-source
COPY-ORIGINAL res/drawable/rubber.png -> img/waste/rubber.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/season_cool_icon.png -> img/seasons/season_cool_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/season_dry_icon.png -> img/seasons/season_dry_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/season_rainy_icon.png -> img/seasons/season_rainy_icon.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/soil_loam.png -> img/soil/soil_loam.png decision=explicit-user-choice
COPY-ORIGINAL res/drawable-nodpi/soil_nutrients.png -> img/soil/soil_nutrients.png decision=explicit-user-choice
COPY-ORIGINAL res/drawable/soil_ph2.png -> img/soil/soil_ph2.png decision=single-source
COPY-ORIGINAL res/drawable/soil_preparation_tips.png -> img/soil/soil_preparation_tips.png decision=single-source
COPY-ORIGINAL res/drawable/steel_cans.png -> img/waste/steel_cans.png decision=single-source
COPY-ORIGINAL res/drawable/synthetic_fabrics.png -> img/waste/synthetic_fabrics.png decision=single-source
COPY-ORIGINAL res/drawable/treated_wood.png -> img/waste/treated_wood.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_food_scraps.png -> img/waste/waste_food_scraps.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_glass.png -> img/waste/waste_glass.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_leaves.png -> img/waste/waste_leaves.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_metal.png -> img/waste/waste_metal.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_other_plastics.png -> img/waste/waste_other_plastics.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_paper.png -> img/waste/waste_paper.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_plant_materials.png -> img/waste/waste_plant_materials.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_plastic_bottles.png -> img/waste/waste_plastic_bottles.png decision=single-source
COPY-ORIGINAL res/drawable-nodpi/waste_selected_plastics.png -> img/waste/waste_selected_plastics.png decision=single-source
COPY-ORIGINAL res/drawable/wood.png -> img/waste/wood.png decision=single-source

COPY PLAN SUMMARY
ΓöîΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö¼ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÉ
Γöé (index)                            Γöé Values Γöé
Γö£ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö╝ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöñ
Γöé plannedPngTargets                  Γöé 143    Γöé
Γöé plannedSvgTargets                  Γöé 21     Γöé
Γöé newPngCopies                       Γöé 141    Γöé
Γöé newOtherImageCopies                Γöé 0      Γöé
Γöé newSvgConversions                  Γöé 21     Γöé
Γöé retainedProtected                  Γöé 2      Γöé
Γöé retainedIdentical                  Γöé 0      Γöé
Γöé protectedMismatches                Γöé 1      Γöé
Γöé uniqueDataImagePaths               Γöé 137    Γöé
Γöé dataImagesMissingCurrently         Γöé 137    Γöé
Γöé dataImagesWithoutApprovedOperation Γöé 0      Γöé
Γöé blockingIssues                     Γöé 0      Γöé
ΓööΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓö┤ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÿ

DATA IMAGE PATHS CURRENTLY MISSING
img/plants/plant_eggplant.png
img/plants/plant_tomato.png
img/plants/plant_string_beans.png
img/plants/plant_okra.png
img/plants/plant_pechay.png
img/plants/plant_chili_pepper.png
img/plants/plant_bell_pepper.png
img/plants/plant_bitter_gourd.png
img/plants/plant_mustard_greens.png
img/plants/plant_peanut.png
img/plants/plant_squash.png
img/plants/plant_cucumber.png
img/plants/plant_kangkong.png
img/plants/plant_rice.png
img/plants/plant_corn.png
img/plants/plant_alugbati.png
img/plants/plant_bottle_gourd.png
img/plants/plant_ridge_gourd.png
img/plants/plant_sweet_potato.png
img/plants/plant_taro.png
img/plants/plant_lettuce.png
img/plants/plant_broccoli.png
img/plants/plant_radish.png
img/plants/plant_cabbage.png
img/plants/plant_carrot.png
img/plants/plant_chinese_cabbage.png
img/plants/plant_cauliflower.png
img/plants/plant_celery.png
img/plants/plant_snow_pea.png
img/plants/plant_potato.png
img/pests/pest_aphids.png
img/pests/pest_whiteflies.png
img/pests/pest_caterpillars.png
img/pests/pest_spider_mites.png
img/pests/pest_thrips.png
img/pests/pest_mealybugs.png
img/pests/pest_scale_insects.png
img/pests/pest_cutworms.png
img/pests/pest_fruit_flies.png
img/pests/pest_leafminers.png
img/pests/pest_flea_beetles.png
img/pests/pest_cucumber_beetles.png
img/pests/pest_rice_black_bug.png
img/pests/pest_rice_stem_borer.png
img/pests/pest_rice_leaf_folder.png
img/pests/pest_brown_planthopper.png
img/pests/pest_rice_hispa.png
img/pests/pest_fall_armyworm.png
img/pests/pest_corn_borer.png
img/pests/pest_tomato_hornworm.png
img/pests/pest_diamondback_moth.png
img/pests/pest_cabbage_looper.png
img/pests/pest_squash_bug.png
img/pests/pest_stink_bugs.png
img/pests/pest_psyllids.png
img/pests/pest_snails.png
img/pests/pest_root_knot_nematodes.png
img/pests/pest_potato_tuber_moth.png
img/pests/pest_citrus_leafminer.png
img/pests/pest_bean_weevil.png
img/seasons/season_dry_icon.png
img/seasons/season_rainy_icon.png
img/seasons/season_cool_icon.png
img/waste/waste_food_scraps.png
img/waste/waste_leaves.png
img/waste/waste_plant_materials.png
img/waste/paper_products.png
img/waste/cardboard.png
img/waste/wood.png
img/waste/cotton_fabrics.png
img/waste/animal_waste.png
img/waste/egg_shells.png
img/waste/coffee_grounds.png
img/waste/waste_plastic_bottles.png
img/waste/waste_other_plastics.png
img/waste/rubber.png
img/waste/synthetic_fabrics.png
img/waste/batteries.png
img/waste/electronics.png
img/waste/ceramics.png
img/waste/treated_wood.png
img/waste/waste_selected_plastics.png
img/waste/waste_paper.png
img/waste/waste_glass.png
img/waste/waste_metal.png
img/waste/aluminum.png
img/waste/steel_cans.png
img/waste/cardboard_boxes.png
img/waste/magazines.png
img/recycling/guide_paper.png
img/icons/icon_newspaper_emoji.png
img/icons/icon_paper_emoji.png
img/icons/icon_magazine_emoji.png
img/icons/icon_envelope_emoji.png
img/recycling/guide_cardboard.png
img/icons/icon_cardboard_emoji.png
img/icons/icon_carton_emoji.png
img/recycling/guide_glass.png
img/icons/icon_glass_bottle_emoji.png
img/icons/icon_glass_jar_emoji.png
img/icons/icon_glass_container_emoji.png
img/recycling/guide_metal.png
img/icons/icon_can_emoji.png
img/icons/icon_recycle_emoji.png
img/recycling/recycling_symbol.png
img/recycling/practice_separate.png
img/recycling/practice_prepare.png
img/recycling/practice_reuse.png
img/soil/soil_loam.png
img/soil/drainage.png
img/soil/soil_nutrients.png
img/soil/soil_ph2.png
img/soil/soil_preparation_tips.png
img/banners/quote_1.png
img/banners/quote_2.png
img/banners/quote_3.png
img/banners/quote_4.png
img/icons/home_waste_icon.png
img/icons/home_plant_icon.png
img/icons/home_pest_icon.png
img/icons/ic_photo_library_24.svg
img/icons/ic_play_20.svg
img/icons/overview_waste_classification_icon.png
img/icons/overview_waste_segregation_icon.png
img/icons/overview_recyclable_materials_icon.png
img/icons/overview_recycling_concepts_icon.png
img/icons/overview_recycling_tips_icon.png
img/icons/overview_seasonal_planting_icon.png
img/icons/overview_recommended_plants_icon.png
img/icons/overview_plant_information_icon.png
img/icons/overview_plant_care_icon.png
img/icons/overview_soil_requirements_icon.png
img/icons/overview_common_pests_icon.png
img/icons/overview_pest_characteristics_icon.png
img/icons/overview_pest_causes_icon.png
img/icons/overview_pest_prevention_icon.png
img/icons/overview_pest_techniques_icon.png

BLOCKING ISSUES
None
WRITTEN: img/waste/aluminum.png
WRITTEN: img/waste/animal_waste.png
WRITTEN: img/waste/batteries.png
WRITTEN: img/waste/cardboard.png
WRITTEN: img/waste/cardboard_boxes.png
WRITTEN: img/waste/ceramics.png
WRITTEN: img/recycling/recycling_symbol.png
WRITTEN: img/waste/coffee_grounds.png
WRITTEN: img/waste/cotton_fabrics.png
WRITTEN: img/soil/drainage.png
WRITTEN: img/waste/egg_shells.png
WRITTEN: img/waste/electronics.png
WRITTEN: img/recycling/guide_cardboard.png
WRITTEN: img/recycling/guide_glass.png
WRITTEN: img/recycling/guide_metal.png
WRITTEN: img/recycling/guide_paper.png
WRITTEN: img/icons/home_pest_icon.png
WRITTEN: img/icons/home_plant_icon.png
WRITTEN: img/icons/home_waste_icon.png
WRITTEN: img/icons/ic_arrow_back_white_24.svg
WRITTEN: img/icons/ic_arrow_forward_dark_20.svg
WRITTEN: img/icons/ic_bug_24.svg
WRITTEN: img/icons/ic_camera_24.svg
WRITTEN: img/icons/ic_camera_white_24.svg
WRITTEN: img/icons/ic_chevron_right_20.svg
WRITTEN: img/icons/ic_close_24.svg
WRITTEN: img/icons/ic_delete_24.svg
WRITTEN: img/icons/ic_faq_expand_24.svg
WRITTEN: img/icons/ic_home_24.svg
WRITTEN: img/icons/ic_menu_24.svg
WRITTEN: img/icons/ic_menu_close_24.svg
WRITTEN: img/icons/ic_notifications_24.svg
WRITTEN: img/icons/ic_overview_chevron.svg
WRITTEN: img/icons/ic_photo_library_24.svg
WRITTEN: img/icons/ic_plant_24.svg
WRITTEN: img/icons/ic_play_20.svg
WRITTEN: img/icons/ic_profile_faceless.svg
WRITTEN: img/icons/ic_recycling_24.svg
WRITTEN: img/icons/ic_search_18.svg
WRITTEN: img/icons/ic_video_camera_24.svg
WRITTEN: img/icons/icon_can_emoji.png
WRITTEN: img/icons/icon_cardboard_emoji.png
WRITTEN: img/icons/icon_carton_emoji.png
WRITTEN: img/icons/icon_envelope_emoji.png
WRITTEN: img/icons/icon_gallery_emoji.png
WRITTEN: img/icons/icon_glass_bottle_emoji.png
WRITTEN: img/icons/icon_glass_container_emoji.png
WRITTEN: img/icons/icon_glass_jar_emoji.png
WRITTEN: img/icons/icon_home_emoji.png
WRITTEN: img/icons/icon_magazine_emoji.png
WRITTEN: img/icons/icon_newspaper_emoji.png
WRITTEN: img/icons/icon_notification_emoji.png
WRITTEN: img/icons/icon_paper_emoji.png
WRITTEN: img/icons/icon_recycle_emoji.png
WRITTEN: img/waste/magazines.png
WRITTEN: img/icons/overview_common_pests_icon.png
WRITTEN: img/icons/overview_pest_causes_icon.png
WRITTEN: img/icons/overview_pest_characteristics_icon.png
WRITTEN: img/icons/overview_pest_prevention_icon.png
WRITTEN: img/icons/overview_pest_techniques_icon.png
WRITTEN: img/icons/overview_plant_care_icon.png
WRITTEN: img/icons/overview_plant_information_icon.png
WRITTEN: img/icons/overview_recommended_plants_icon.png
WRITTEN: img/icons/overview_recyclable_materials_icon.png
WRITTEN: img/icons/overview_recycling_concepts_icon.png
WRITTEN: img/icons/overview_recycling_tips_icon.png
WRITTEN: img/icons/overview_seasonal_planting_icon.png
WRITTEN: img/icons/overview_soil_requirements_icon.png
WRITTEN: img/icons/overview_waste_classification_icon.png
WRITTEN: img/icons/overview_waste_segregation_icon.png
WRITTEN: img/waste/paper_products.png
WRITTEN: img/pests/pest_aphids.png
WRITTEN: img/pests/pest_bean_weevil.png
WRITTEN: img/pests/pest_brown_planthopper.png
WRITTEN: img/pests/pest_cabbage_looper.png
WRITTEN: img/pests/pest_caterpillars.png
WRITTEN: img/pests/pest_citrus_leafminer.png
WRITTEN: img/pests/pest_corn_borer.png
WRITTEN: img/pests/pest_cucumber_beetles.png
WRITTEN: img/pests/pest_cutworms.png
WRITTEN: img/pests/pest_diamondback_moth.png
WRITTEN: img/pests/pest_fall_armyworm.png
WRITTEN: img/pests/pest_flea_beetles.png
WRITTEN: img/pests/pest_fruit_flies.png
WRITTEN: img/pests/pest_leafminers.png
WRITTEN: img/pests/pest_mealybugs.png
WRITTEN: img/pests/pest_potato_tuber_moth.png
WRITTEN: img/pests/pest_psyllids.png
WRITTEN: img/pests/pest_rice_black_bug.png
WRITTEN: img/pests/pest_rice_hispa.png
WRITTEN: img/pests/pest_rice_leaf_folder.png
WRITTEN: img/pests/pest_rice_stem_borer.png
WRITTEN: img/pests/pest_root_knot_nematodes.png
WRITTEN: img/pests/pest_scale_insects.png
WRITTEN: img/pests/pest_snails.png
WRITTEN: img/pests/pest_spider_mites.png
WRITTEN: img/pests/pest_squash_bug.png
WRITTEN: img/pests/pest_stink_bugs.png
WRITTEN: img/pests/pest_thrips.png
WRITTEN: img/pests/pest_tomato_hornworm.png
WRITTEN: img/pests/pest_whiteflies.png
WRITTEN: img/plants/plant_alugbati.png
WRITTEN: img/plants/plant_bell_pepper.png
WRITTEN: img/plants/plant_bitter_gourd.png
WRITTEN: img/branding/plant_border_design.png
WRITTEN: img/plants/plant_bottle_gourd.png
WRITTEN: img/plants/plant_broccoli.png
WRITTEN: img/plants/plant_cabbage.png
WRITTEN: img/plants/plant_carrot.png
WRITTEN: img/plants/plant_cauliflower.png
WRITTEN: img/plants/plant_celery.png
WRITTEN: img/plants/plant_chili_pepper.png
WRITTEN: img/plants/plant_chinese_cabbage.png
WRITTEN: img/plants/plant_corn.png
WRITTEN: img/plants/plant_cucumber.png
WRITTEN: img/plants/plant_eggplant.png
WRITTEN: img/plants/plant_kangkong.png
WRITTEN: img/plants/plant_lettuce.png
WRITTEN: img/plants/plant_mustard_greens.png
WRITTEN: img/plants/plant_okra.png
WRITTEN: img/plants/plant_peanut.png
WRITTEN: img/plants/plant_pechay.png
WRITTEN: img/plants/plant_potato.png
WRITTEN: img/plants/plant_radish.png
WRITTEN: img/plants/plant_rice.png
WRITTEN: img/plants/plant_ridge_gourd.png
WRITTEN: img/plants/plant_snow_pea.png
WRITTEN: img/plants/plant_squash.png
WRITTEN: img/plants/plant_string_beans.png
WRITTEN: img/plants/plant_sweet_potato.png
WRITTEN: img/plants/plant_taro.png
WRITTEN: img/plants/plant_tomato.png
WRITTEN: img/recycling/practice_prepare.png
WRITTEN: img/recycling/practice_reuse.png
WRITTEN: img/recycling/practice_separate.png
WRITTEN: img/banners/quote_1.png
WRITTEN: img/banners/quote_2.png
WRITTEN: img/banners/quote_3.png
WRITTEN: img/banners/quote_4.png
WRITTEN: img/branding/releaf_logo_mark.png
WRITTEN: img/branding/releaf_logo2_splash_icon.png
WRITTEN: img/waste/rubber.png
WRITTEN: img/seasons/season_cool_icon.png
WRITTEN: img/seasons/season_dry_icon.png
WRITTEN: img/seasons/season_rainy_icon.png
WRITTEN: img/soil/soil_loam.png
WRITTEN: img/soil/soil_nutrients.png
WRITTEN: img/soil/soil_ph2.png
WRITTEN: img/soil/soil_preparation_tips.png
WRITTEN: img/waste/steel_cans.png
WRITTEN: img/waste/synthetic_fabrics.png
WRITTEN: img/waste/treated_wood.png
WRITTEN: img/waste/waste_food_scraps.png
WRITTEN: img/waste/waste_glass.png
WRITTEN: img/waste/waste_leaves.png
WRITTEN: img/waste/waste_metal.png
WRITTEN: img/waste/waste_other_plastics.png
WRITTEN: img/waste/waste_paper.png
WRITTEN: img/waste/waste_plant_materials.png
WRITTEN: img/waste/waste_plastic_bottles.png
WRITTEN: img/waste/waste_selected_plastics.png
WRITTEN: img/waste/wood.png

POST-COPY DATA IMAGE VERIFICATION
Unique data image paths checked: 137
Missing data image paths: 0
New website image files written: 162
Existing website images overwritten: 0
Unreferenced PNGs copied: 0
Android source files written: 0
PNG recompression operations: 0
PNG resizing operations: 0

ASSET COPY FINISHED
~~~
