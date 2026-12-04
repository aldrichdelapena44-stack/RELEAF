# RELEAF - Routing and Navigation Reference

## 1. Purpose

This document describes the shared application navigation
introduced during Milestone 3 Part B.

## 2. Routing Architecture

RELEAF uses client-side hash routing.

The route registry is located at:

js/config/routes.mjs

The routing engine is located at:

js/core/router.mjs

The navigation configuration is located at:

js/config/navigation.mjs

The application shell controller is located at:

js/components/app-shell.mjs

The application entry point connects the router
to the shared application shell.

## 3. Activity Inventory

The original Android Manifest contains:

- 43 Activities
- 40 standalone website route mappings
- 1 navigation overlay
- 2 approved legacy exclusions

MenuActivity is implemented as an overlay rather
than a standalone route.

The complete Activity mapping is maintained in
feature-parity-matrix.md.

## 4. Primary Navigation

| Destination | Route |
|---|---|
| Home | #/home |
| Waste | #/waste |
| Camera | #/camera |
| Plantation | #/plantation |
| Pest | #/pests |

Desktop navigation appears below the header.

Mobile navigation appears at the bottom of the viewport.

## 5. Additional Navigation

| Destination | Route |
|---|---|
| Profile | #/profile |
| FAQ | #/faq |
| About Us | #/about |
| Terms and Conditions | #/terms |
| Notifications | #/notifications |

Notifications are accessible through the header.

The compact menu drawer contains only:

- FAQ
- About Us
- Terms and Conditions
- Logout

Profile and Care Reminders remain available through the
header controls. Learning destinations remain in the primary
and secondary navigation. Logout clears the active local
session without deleting the saved local account records.

Exit and data reset remain deferred until M11.

## 6. Welcome Screen

The default route is:

#/welcome

The protected RELEAF wordmark, greeting mascot
and botanical artwork remain unchanged.

GET STARTED navigates to:

#/profile/setup

Full Profile Setup implementation belongs to M4.

## 7. Active Navigation

The exact selected page uses:

aria-current="page"

A child page within a selected navigation section uses:

aria-current="location"

Only one primary navigation section is selected.

## 8. Dynamic Routes

Examples:

- #/plantation/plants/eggplant
- #/plantation/care/eggplant
- #/pests/details/aphid
- #/gallery/photos/sample_id
- #/gallery/videos/sample_id

The router validates identifier syntax.

Record existence will be validated by the
corresponding feature services.

## 9. Pending Features

Registered but unimplemented pages display their
page title and planned implementation milestone.

They must not claim completed functionality.

## 10. Invalid Routes

Invalid routes display a Page Not Found state
with valid recovery navigation.

User-provided route parameters must not be
interpreted as executable HTML or JavaScript.

## 11. Accessibility

The shared application shell provides:

- Semantic header, main, navigation and footer.
- Keyboard-accessible skip-to-content control.
- Accessible labels for icon buttons.
- Visible focus indicators.
- Native modal navigation dialog.
- Page title and focus updates.
- Reduced-motion preferences.
- Responsive navigation.

Manual browser verification remains required.

## 12. Verification Requirements

- Previous 30 automated tests must pass.
- Five new navigation tests must pass.
- Production compilation must succeed.
- Welcome images must render correctly.
- Manual navigation checks must succeed.
- Browser console must have no unexpected errors.

Status: Awaiting local execution and verification.

## 13. Future Work

M3-C: Shared cards, catalogs and detail layouts.

M3-D: Local fonts, build cleanup, accessibility
verification and documentation consolidation.

M4: Complete Welcome, Profile and Home interfaces.
