# RELEAF - Feature Parity Matrix

## Project scope

This project converts the original RELEAF Android
application into a responsive web application.

- Android Manifest Activities: 43
- Required Activity equivalents: 41
- Approved legacy exclusions: 2
- Generated datasets: 20

Milestone 1 established the extracted data foundation.

Milestone 2 established image availability, data parity,
asset integrity and extraction reproducibility.

The completion of these milestones does not establish
that every website screen has been implemented.

## Milestone 1 and Milestone 2 verification

| Verification | Result | Status |
|---|---|---|
| Data extraction | 20 generated datasets | Accepted M1 |
| Plant profiles | 30 | PASS |
| Plant care steps | 90 | PASS |
| Pest profiles | 30 | PASS |
| Harvest-day mappings | 30 | PASS |
| Harvest fallback | 60 days | PASS |
| Manifest Activity parity | 43 | PASS |
| Referenced PNG destinations | 143 | PASS |
| Newly copied PNGs | 141 | PASS |
| Converted SVG icons | 21 | PASS |
| Generated data image paths | 137 | PASS |
| Missing data image paths | 0 | PASS |
| Existing images overwritten | 0 | PASS |
| Reproducibility | Identical extraction hashes | PASS |
| Automated tests | 16 passed, 0 failed | PASS |
| Production Webpack build | Exit code 0 | PASS |
| Webpack performance warnings | 2 | Recorded |
| Welcome browser regression | Manual verification | Pending |

## Manifest Activity conversion matrix

| Android Activity | Approved website route | Implementation status |
|---|---|---|
| MenuActivity | Navigation overlay | Pending implementation |
| ProfileSetupActivity | #/profile/setup | Pending implementation |
| ProfileActivity | #/profile | Pending implementation |
| FaqDetailActivity | None | Approved legacy exclusion |
| FAQActivity | #/faq | Pending implementation |
| AboutActivity | #/about | Pending implementation |
| TermsActivity | #/terms | Pending implementation |
| CameraActivity | #/camera | Pending implementation |
| ImageActivity | #/gallery/photos | Pending implementation |
| VideoActivity | #/gallery/videos | Pending implementation |
| ImageViewerActivity | #/gallery/photos/:id | Pending implementation |
| VideoViewerActivity | #/gallery/videos/:id | Pending implementation |
| NotificationActivity | #/notifications | Pending implementation |
| PestTechniquesActivity | #/pests/techniques | Pending implementation |
| PestDetailActivity | #/pests/details/:id | Pending implementation |
| PestPreventionActivity | #/pests/prevention | Pending implementation |
| PestCausesActivity | #/pests/causes | Pending implementation |
| PestCharacteristicsActivity | #/pests/characteristics | Pending implementation |
| PestIdentificationActivity | #/pests/identification | Pending implementation |
| CommonPestsActivity | #/pests/common | Pending implementation |
| PestControlActivity | #/pests | Pending implementation |
| SoilRequirementsActivity | #/plantation/soil | Pending implementation |
| SoilDetailActivity | #/plantation/soil/:topic | Pending implementation |
| PlantDetailActivity | #/plantation/plants/:id | Pending implementation |
| PlantCareDetailActivity | #/plantation/care/:id | Pending implementation |
| SeasonDetailActivity | #/plantation/seasons/:id | Pending implementation |
| SeasonalPlantingActivity | None | Approved legacy exclusion |
| PlantCareActivity | #/plantation/care | Pending implementation |
| PlantInformationActivity | #/plantation/plants | Pending implementation |
| RecommendedPlantsActivity | #/plantation/recommended | Pending implementation |
| SeasonalPlantingGuideActivity | #/plantation/seasons | Pending implementation |
| PlantationManagementActivity | #/plantation | Pending implementation |
| RecyclingTipsActivity | #/waste/recycling-tips | Pending implementation |
| RecyclingConceptsActivity | #/waste/recycling-concepts | Pending implementation |
| RecyclableMaterialsActivity | #/waste/materials | Pending implementation |
| WasteSegregationActivity | #/waste/segregation | Pending implementation |
| BiodegradableActivity | #/waste/classification/biodegradable | Pending implementation |
| NonBiodegradableActivity | #/waste/classification/non-biodegradable | Pending implementation |
| RecyclableActivity | #/waste/classification/recyclable | Pending implementation |
| WasteClassificationActivity | #/waste/classification | Pending implementation |
| WasteManagementActivity | #/waste | Pending implementation |
| HomeActivity | #/home | Pending implementation |
| MainActivity | #/welcome | Existing Welcome; browser regression pending |

## Generated dataset inventory

All 20 generated datasets passed fresh Android extraction
parity, export validation and content hash verification.

| File | Export | Record counts | SHA-256 |
|---|---|---|---|
| plants.js | plants | {"records":30,"careSteps":90} | 43fb497175ef2a0ecd7999d37ec6a744d8b20bfe6938b6dbac69b9020d763b97 |
| pests.js | pests | {"records":30,"commonDescriptions":30,"characteristicsDescriptions":30} | 540ad3d1e1421a755efb600f78852e041b9aeb3cfeb414093be393382614db9a |
| harvest_data.js | harvestData | {"records":30,"fallbackDays":60} | 44d9ed34312136b9144c509fd1669e35ad0c11afb907f8d7055e74c2bf05cc24 |
| seasons.js | seasons | {"records":3,"cropEntries":18} | dc070d1e5059ae46e3aed6c8ef464f2eb3fc5e4448122f0e6fab148af48edc84 |
| recommended_plants.js | recommendedPlants | {"groups":3,"placements":30,"distinctPlantIds":29} | 33836f568ab17b267ffbc0be44e473e386ad137f1e911aa3e9791b18acfdb7ac |
| waste.js | waste | {"categories":3,"examples":26,"categoryCounts":[{"title":"BIODEGRADABLE","records":10},{"title":"NON-BIODEGRADABLE","records":8},{"title":"RECYCLABLE","records":8}]} | 8111ee58784440e399b3e2b3f263fe897b34170852738f8b0761527173564f3a |
| waste_segregation.js | wasteSegregation | {"records":10} | 33fcf224b94c0b9e7eb81adb4c62d84fea343b974d1ef0bc241eb77f8120c94b |
| recycling_tips.js | recyclingTips | {"records":10} | 62f845a8c99bdddc394f0df1491bffd9eb92219073a093139227710576c045a9 |
| recyclable_materials.js | recyclableMaterials | {"groups":5,"examples":16} | 0dffa5591d270301837f84fed5d40da7c812fd87adf544f5f0d51246b9fe723c |
| recycling_practices.js | recyclingPractices | {"steps":4} | 83ee9f2623fed057c37696ddff70d28852e3085e276dee3caeef6c0f0ba788e8 |
| soil.js | soil | {"topics":5,"detailBranches":5} | 87389f4d1bd8d8c0ae7ef7e475ac3fa63dd8c6dd727796d7b8f6777e19e0c980 |
| pest_guidance.js | pestGuidance | {"causes":8,"prevention":12,"techniques":12} | cb803242b240494a67b25293404a1b4ae35305b370f5f3fe9f74a819013e6e81 |
| pest_identification_guide.js | pestIdentificationGuide | {"blocks":9} | cf8bab0fe7d6e63f4812be240a2b5d48671bec957738c4003b010a11209e0f63 |
| faqs.js | faqs | {"questions":6,"answers":6} | af6f2490bddf0550b34bc5632deea93a1d884b48d4daf07ec0f97d28b793ece7 |
| about_content.js | aboutContent | {"sections":7,"features":3,"contactEmails":5} | 87922de15324303097a616193f77dc043f02d80ee252b8c65417660a02fa7b99 |
| terms_content.js | termsContent | {"clauses":9,"introductoryBlocks":1,"closingBlocks":1} | ce7e6fcb30e2ccc3ab73d574feb1a6204d6ff62b625dbca0baa9ec058c0c5e73 |
| notification_defaults.js | notificationDefaults | {"records":3} | a166c9065b615f6d4b5ab49f10da0a6eef76c3920fffe316a3a145236da1e84d |
| home_banner_slides.js | homeBannerSlides | {"slides":4,"intervalMs":2400} | 303ac9de55934d10fbd221cb1cf7d689fe4703995006a745cecca0aa4183ce3b |
| search_topics.js | searchTopics | {"total":84,"staticTopics":24,"plantResults":30,"pestResults":30} | bf8bf7259a53dae1db51b821bc4f28ac4ec731b1f0129edbc10d156ef5704a4f |
| app_content.js | appContent | {"strings":53,"plurals":2,"homeModules":3,"mediaShortcuts":2,"menuEntries":4} | 8911f66f14b483bb7cb05365ed743b51300475b35f586f91e188b4b59a3c7f06 |

## Preserved source behavior and exceptions

### Recommended Plants

Lettuce appears twice in the original recommendations.

Mustard Greens is absent from recommendations but remains
available in the complete plant repository.

There are 30 recommendation placements and 29 distinct
recommended plant IDs.

These source behaviors were preserved and tested.

### Seasonal Guide

The 18 original seasonal crop entries do not open
individual plant detail pages.

This original behavior was preserved and tested.

### Missing logo

The standalone releaf_logo drawable remains unresolved.

No substitute has been approved or introduced.

### Protected artwork

All three protected website images remain unchanged.

The existing website wordmark intentionally differs
from the Android version.

### Extractor route correction

The malformed VideoViewerActivity route was corrected
to /gallery/videos/:id.

The accepted snapshot remains unchanged.

The Manifest Activity parity test now passes.

### Contact information

Contact information remains unauthorized for public display.

Unauthorized contact data must also be excluded from
the public application bundle before deployment.

### Performance and licensing

The production build completed with two performance
warnings concerning asset sizes.

Original PNG optimization requires separate approval.

Asset licensing and public redistribution permissions
remain unverified.

## Rubric coverage

Milestones 1 and 2 support the following rubric areas:

- Android-to-web application conversion.
- Completeness of transferred application content.
- Code organization and quality.
- Data handling and application logic.
- Validation and error handling.
- Testing, reliability and performance.
- System package and documentation.

## Acceptance status

Milestone 1: Accepted.

Milestone 2: All automated technical checks and the
production build have passed.

Final acceptance remains subject to manual Welcome
regression verification.

Milestone 3: Website Foundation and Routing.

## Frontend Milestone 1 - Botanical Editorial Redesign

Day 1 introduces the approved Modern Botanical Editorial
website design while preserving the accepted Android
content inventories and Activity route mappings.

### Frontend implementation scope

| Feature | Implementation |
|---|---|
| Welcome | Animated botanical aviary and original mascot |
| Account entry | Create Account and Login interfaces |
| Account roles | Local User/Admin demonstration |
| Global search | Original 84-entry search index |
| Navigation | Two-tier sticky header and responsive drawer |
| Homepage spotlight | Three original educational records |
| Educational marquee | Six learning topics |
| Exploring bento | Four navigation cards |
| Original quote banners | All four source images |
| Recommended Plants | 30 original placements |
| Common Pests | 30 original profiles |
| Waste carousel | Three classifications and two guides |
| Seasonal switcher | Three seasons and 18 crops |
| Statistics | Actual repository counts |
| Recycling timeline | Four original recycling steps |
| Soil collage | Five original soil topic links |
| Media coverflow | Three educational image previews |
| Video spotlight | Honest disconnected-library empty state |
| Botanical footer | Three animated foliage layers |
| Floating actions | Quick Help and scroll-progress ring |

### Remaining scope

Full educational catalog and detail pages will be
completed during Day 2.

Profile editing, account management, reminders,
notifications, camera access and actual stored media
remain subject to their scheduled integration work.

Secure server-side authentication and authorization
are not implemented by the local account demonstration.

### Verification

Day 1 technical verification: 72 tests passed, zero failed, zero skipped, and production build passed.

Expected regression inventory: 72 automated tests.

Evidence reports:

- Releaf-D1-B06-Baseline.txt
- Releaf-D1-B06-Media-Tests.txt
- Releaf-D1-B06-Tests.txt
- Releaf-D1-B06-Build.txt

Browser verification remains required for responsive
layouts, animations and interactive carousel behavior.

The existing Android extraction and asset audit records
remain authoritative for content and asset parity.

## Frontend Milestone 2 - Complete Website Interfaces

Day 2 extends the approved Botanical Editorial website
with the complete educational, information and media
frontend interfaces.

### Website route coverage

| Module | Route equivalents |
|---|---:|
| Welcome, Home and Profile Setup | 3 |
| Plantation Management | 10 |
| Pest Control | 8 |
| Waste Management | 9 |
| Profile, FAQ, About and Terms | 4 |
| Camera, Galleries, Viewers and Notifications | 6 |
| Total | 40 |

MenuActivity is represented by the existing navigation
drawer. Approved legacy Activity exclusions are unchanged.

### Educational inventory

- 30 plant profiles.
- 90 original plant care instructions.
- 30 seasonal recommendation placements.
- Three seasons and 18 seasonal crop entries.
- Five soil topics.
- 30 harvest-duration mappings.
- 30 pest profiles and characteristic descriptions.
- Nine pest identification guide blocks.
- Eight pest causes.
- Twelve pest prevention methods.
- Twelve pest control techniques.
- Three waste classifications and 26 examples.
- Ten waste segregation entries.
- Five recyclable material groups and 16 examples.
- Four recycling practices.
- Ten recycling tips.
- Six original FAQ entries.
- Six permitted public About sections.
- Nine original Terms clauses, introduction and closing.

### Functional interfaces

Plant and pest catalogs support local search and filters.

Plant detail pages provide a harvest-date calculator.

Local demonstration accounts support creation, login,
profile-name editing and sign-out.

Photo and video file selection creates temporary local
media previews with dedicated gallery and viewer routes.

Selected files are not uploaded or permanently saved.
Object URLs are revoked when previews are removed or
the temporary library is cleared.

### Remaining Day 3 scope

- Stable account identity and persistent reminders.
- Garden activity statistics and notification read states.
- Confirmed profile-data reset.
- Actual camera and microphone access.
- Photo capture and video recording.
- IndexedDB media persistence.
- Integration of stored media into the homepage.
- PWA and offline support.
- Performance and accessibility optimization.
- Final deployment and verification.

Local Admin roles are demonstration preferences and
are not secure administrator authorization.

The original private About contact section remains
excluded from the public browser dependency graph.

### Day 2 verification

Day 2 technical verification: 119 tests passed, zero failed, zero skipped, production build passed, and public bundle privacy audit passed.

Expected automated regression inventory: 119 tests.

Evidence reports:

- Releaf-D2-B12-Tests.txt
- Releaf-D2-B12-Build.txt
- Releaf-D2-B12-Privacy-Audit.txt

Full browser and device verification remains required.

## Frontend Milestone 3 - Production Readiness

Batch 15 introduces an installable Progressive Web App
configuration and a versioned production asset cache.

### Offline implementation

- Relative-scope application manifest.
- Generated 192px and 512px RELEAF application icons.
- Production-only service worker registration.
- Release-specific offline asset inventory.
- SHA-256 resource integrity metadata.
- Local educational datasets bundled with the application.
- LocalStorage profile and garden reminder integration.
- IndexedDB personal media storage.

Initial online asset preparation is required.

The service worker caches public application resources,
not personal media, account records or raw private data.

### Typography and performance

Manrope and DM Sans variable fonts are self-hosted.

Font licenses are retained in production output.

Eligible large educational images receive smaller WebP
derivatives. Protected originals remain unchanged.

Actual asset counts, image savings and JavaScript sizes
are reported in dist/release-report.json.

### Security and privacy

Production Content Security Policy restricts script,
font, image, media and network resource origins.

Inline styles remain permitted for the existing
interactive visual components.

The original unauthorized About contact strings
are checked by the public-bundle privacy audit.

Local User and Admin roles are demonstration preferences,
not secure authentication or authorization.

### Outstanding verification

Real-device camera and recording support, actual
IndexedDB persistence, offline reload, application
installation and keyboard accessibility require browser
acceptance testing.

Deployment requires a suitable HTTPS static host.

Batch 15 technical verification: 149 tests passed, production build passed, privacy audit passed, and production PWA assets verified.

Expected regression inventory: 149 tests.

## Final Batch 16 - Release Handover

The sixteen planned implementation batches have
been supplied.

Final release verification includes:

- The complete automated regression suite.
- Original Android educational dataset integrity.
- All 40 website route equivalents.
- Production build verification.
- Public-bundle privacy audit.
- Actual compiled offline resource integrity.
- Service worker release consistency.
- Protected original image verification.
- Local font and application icon verification.

The final handover documentation includes:

- User manual.
- Technical architecture and handover.
- Production deployment guide.
- Browser acceptance checklist.
- Capstone defense guide.

Final automated release verification: 149 tests passed, production build passed, privacy audit passed, release integrity verification passed.

Browser acceptance: pending actual recorded results.

Public redistribution authorization: not verified.

Public deployment: not performed by this batch.
