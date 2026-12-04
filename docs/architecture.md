# RELEAF - Application Architecture

## 1. Project Overview

RELEAF is a responsive educational web application
adapted from the original Android application.

It promotes sustainable living through educational
modules, environmental information and interactive
learning tools.

## 2. Architecture Objectives

- Maintainability
- Extensibility
- Separation of responsibilities
- Reusable interface components
- Accessibility
- Responsive design
- Data integrity
- Reliable navigation
- Testability

## 3. Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript ES Modules
- Webpack
- Node.js native test runner
- LocalStorage
- IndexedDB, planned for media functionality

No additional JavaScript framework is required.

## 4. Architectural Layers

| Directory | Responsibility |
|---|---|
| css/ | Design tokens, layout and visual presentation |
| data/ | Original Android-derived educational datasets |
| img/ | Approved original and converted visual assets |
| fonts/ | Planned local typography resources |
| js/config/ | Application configuration and routes |
| js/core/ | Routing and application infrastructure |
| js/utils/ | Validation and shared helper functions |
| js/components/ | Planned reusable interface components |
| js/pages/ | Planned individual application screens |
| js/services/ | Planned feature-specific business logic |
| tests/ | Automated verification and regression tests |
| tools/ | Development and migration utilities |
| docs/ | Technical and project documentation |

## 5. Application Architecture

The planned application flow is:

User Interface
    -> Page Controllers
    -> Feature Services
    -> Educational Data and Application Storage

The application entry point coordinates routing,
shared components and page rendering.

Individual features must not be unnecessarily
implemented inside the main application entry point.

## 6. Application Routing

RELEAF uses hash-based client-side routing.

The approved Android Activity inventory contains:

- 43 total Activities
- 40 standalone website route mappings
- 1 navigation overlay
- 2 approved legacy exclusions

MenuActivity is represented by a navigation overlay.

The approved legacy exclusions are:

- FaqDetailActivity
- SeasonalPlantingActivity

The route registry is defined in:

js/config/routes.mjs

The routing engine is defined in:

js/core/router.mjs

Route registration does not establish that every
corresponding website page has been implemented.

## 7. Official Design System

Design direction: Modern Botanical Eco-Design.

The central design tokens are defined in:

css/tokens.css

| Role | Color | Hex |
|---|---|---|
| Primary Brand | Forest Green | #1B5E20 |
| Secondary | Leaf Green | #2E7D32 |
| CTA | Harvest Gold | #D97706 |
| Warm Accent | Terracotta Clay | #B45309 |
| Soft Surface | Pale Sage | #E8F4E8 |
| Background | Off-White | #F7FBF7 |
| Cards | Pure White | #FFFFFF |
| Body Text | Deep Soil Charcoal | #1C261E |
| Secondary Text | Muted Moss | #4A6350 |

Heading typography: Manrope.

Body typography: DM Sans.

Harvest Gold buttons use dark charcoal text.

The design-token tests verify the approved palette
and selected normal-text AA contrast combinations.

The application-wide visual integration remains
pending until Milestone 3 Part B.

## 8. Storage Strategy

The shared storage module is located at:

js/core/storage.mjs

Application LocalStorage records use this prefix:

releaf:v1:

Storage operations report corrupted JSON,
serialization failures and unavailable storage.

The storage service removes only its own records
and preserves unrelated LocalStorage entries.

Large media files will use IndexedDB in a later
milestone.

LocalStorage does not encrypt stored information.

## 9. Validation

Shared input validation is located at:

js/utils/validation.mjs

Profile name validation preserves the accepted
original Android behavior and error messages.

Anonymous profile setup remains separate from
saving a validated name.

## 10. Naming Conventions

- New filenames use lowercase kebab-case.
- JavaScript variables use camelCase.
- Constants use UPPER_SNAKE_CASE where appropriate.
- Independently testable modules use .mjs.
- Existing accepted filenames remain unchanged
  unless relocation is separately approved.

## 11. Data Protection and Security

Original Android source files remain read-only.

Previously accepted educational datasets and
protected website artwork must be preserved.

Credentials must not be exposed in public files.

Unauthorized contact information must not be
included in the public application bundle.

User-provided text must be rendered safely.

## 12. Milestone 3 Part A Verification

| Verification | Actual Result |
|---|---|
| Foundation tests | 14 passed |
| Existing Milestone 2 tests | 16 passed |
| Total regression tests | 30 passed |
| Failed tests | 0 |
| Skipped tests | 0 |
| Test exit code | 0 |
| Production build | Passed |
| Build exit code | 0 |
| Webpack performance warnings | 2 |

Verification evidence:

- Releaf-M3A-Foundation-Tests.txt
- Releaf-M3A-Regression.txt
- Releaf-M3A-Build.txt

## 13. Remaining Milestone 3 Work

Part B:

Application shell, header, navigation, menu,
footer and design system integration.

Part C:

Shared cards, catalog layouts, detail layouts
and responsive interface styling.

Part D:

Local fonts, accessibility verification,
integration tests and documentation updates.

## 14. Known Limitations

- The standalone Android releaf_logo resource
  remains unresolved.
- Asset licensing and redistribution permissions
  remain unverified.
- Original PNG optimization requires approval.
- Browser-level accessibility and responsiveness
  require subsequent testing.
- Route registration does not mean all pages
  have been implemented.

## 15. Acceptance Status

Milestone 1: Accepted.

Milestone 2: Technical checks passed.

Milestone 3 Part A: All automated technical
checks and production compilation passed.

Full application integration remains pending.