# RELEAF
## Technical Architecture and Handover

## 1. Project Overview

RELEAF is a browser-based environmental learning
application adapted from the original Android source.

The website preserves the original educational
datasets while introducing a responsive botanical
editorial interface, persistent local functionality
and production offline support.

## 2. Technology Stack

- HTML5.
- CSS3.
- JavaScript ES modules.
- Node.js.
- Webpack.
- Native browser MediaDevices and MediaRecorder APIs.
- Canvas image capture.
- LocalStorage.
- IndexedDB.
- Service Worker and Cache Storage.
- Web App Manifest.
- Native Node.js automated test runner.
- Self-hosted Manrope and DM Sans variable fonts.
- Sharp build-time image optimization.

The deployed application does not require a
paid database or application backend.

## 3. Architecture

Browser application:

    Application entry point
        |
        +-- Router
        |
        +-- Shared Application Shell
        |       Header
        |       Navigation
        |       Menu Drawer
        |       Footer
        |       Floating Controls
        |
        +-- Welcome and Accounts
        +-- Homepage
        +-- Educational Page Registry
        +-- Information Page Dispatcher
        +-- Media Page Dispatcher
        |
        +-- Local Services
                Search
                Accounts
                Harvest Calculation
                Reminders
                Media Storage

The website uses client-side hash routing.

## 4. Main Source Directories

| Directory | Responsibility |
|---|---|
| css/ | Shared design system and page styling |
| js/components/ | Reusable interface components |
| js/config/ | Approved route and navigation configuration |
| js/core/ | Routing and storage foundations |
| js/pages/ | Homepage and application modules |
| js/services/ | Account, search, garden and media services |
| js/utils/ | Shared utility functions |
| data/ | Original generated Android educational datasets |
| img/ | Original visual assets |
| build/ | Production release and optimization plugins |
| scripts/ | Verification and production-preview tools |
| tests/ | Automated regression suite |
| docs/ | Architecture, handover and verification documents |
| dist/ | Compiled deployable website |

## 5. Route Coverage

The website represents 40 application route
equivalents.

| Module | Routes |
|---|---:|
| Welcome, Home and Profile Setup | 3 |
| Plantation Management | 10 |
| Pest Control | 8 |
| Waste Management | 9 |
| Profile, FAQ, About and Terms | 4 |
| Media and Notifications | 6 |
| Total | 40 |

MenuActivity is represented through the navigation
drawer rather than a separate route.

The original legacy FAQ Detail and Seasonal
Planting Activity exclusions are preserved.

## 6. Educational Dataset Inventory

The original 20 generated datasets are retained.

Important educational counts:

| Feature | Inventory |
|---|---:|
| Plants | 30 |
| Plant care steps | 90 |
| Harvest mappings | 30 |
| Planting seasons | 3 |
| Seasonal crop entries | 18 |
| Recommendation placements | 30 |
| Distinct recommended plant IDs | 29 |
| Soil topics | 5 |
| Pest profiles | 30 |
| Pest identification blocks | 9 |
| Pest causes | 8 |
| Pest prevention methods | 12 |
| Pest control techniques | 12 |
| Waste classifications | 3 |
| Waste examples | 26 |
| Waste segregation entries | 10 |
| Recyclable material groups | 5 |
| Recyclable material examples | 16 |
| Recycling practices | 4 |
| Recycling tips | 10 |
| Global search records | 84 |
| FAQ records | 6 |
| Terms clauses | 9 |
| Fixed informational reminders | 3 |

The original recommendation duplication and omission
are preserved.

Seasonal crop descriptions retain their original
non-clickable educational behavior.

## 7. Account Storage

The original local account service is wrapped by
a versioned persistent-account storage adapter.

The current storage envelope includes:

- Legacy-compatible account records.
- Active local account or guest session.
- Stable account identifiers.
- Garden records associated with local owner IDs.

Renaming an account preserves its stable identity.

Local User and Admin roles provide organizational
preferences only. They are not secure authorization
boundaries.

## 8. Garden Reminder Storage

Each local owner can save one active reminder for
each original plant ID.

The record includes:

- plantId.
- plantingDate.
- harvestDate.
- daysToHarvest.
- readHarvestDate.

The harvest date is calculated using the original
plant-specific growth period.

Calendar-date arithmetic avoids unintended shifts
caused by timezone conversions.

The Plants to Harvest counter includes reminders
whose expected harvest date has arrived.

Notification read state is tied to the current
harvest date.

## 9. IndexedDB Media Storage

Database: releaf-media

Object store: media

Compound key: [ownerId, id]

Owner lookup index: ownerId

Media fields:

- ownerId.
- id.
- kind.
- name.
- type.
- size.
- createdAt.
- source.
- blob.

Personal media is stored as browser Blob records.

Application limits:

- 20 media items per owner.
- 50 MiB per item.
- 200 MiB combined per owner.
- 60-second recording target limit.

Object URLs are created for display and revoked
when their associated views are released.

Profile reset spans IndexedDB and LocalStorage.
These systems do not provide one shared atomic
transaction.

## 10. Offline Architecture

Production Webpack compilation generates a release
inventory containing public asset paths, byte sizes
and SHA-256 integrity information.

A release identifier is derived from the inventory,
optimization aliases and service worker template.

The service worker prepares a versioned public
static-resource cache.

Personal media and account data are not included
in this cache.

The previous release remains active until controlled
tabs are closed, allowing a newly prepared release
to activate without forced replacement.

Offline support requires successful initial
online preparation.

## 11. Design System

The website uses the Botanical Editorial theme.

Primary palette:

- Deep olive: #273628
- Dark olive: #1B261C
- Muted sage: #4A5F4B
- Botanical lime: #DBE4A6
- Warm cream: #F8F7EF
- Primary text: #252D1E

Typography:

- Manrope variable font.
- DM Sans variable font.

The shared CSS includes responsive grid layouts,
visible keyboard focus and reduced-motion support.

## 12. Production Optimization

Eligible large PNG illustrations receive smaller
WebP derivatives during production compilation.

Original images remain unchanged.

Protected branding and artwork remain intact.

The actual release report records:

- Release identifier.
- Cached resource count.
- Total cache size.
- Optimized image inventory.
- Image byte reduction.
- JavaScript size and gzip estimate.
- Resource integrity metadata.

File-size recommendations may remain.

Image-byte reduction is not equivalent to a
measured page-load-time improvement.

## 13. Security and Privacy

The production HTML includes a restrictive Content
Security Policy.

The application uses local browser storage and
does not upload selected or captured media.

A separately generated public About projection
excludes unauthorized original contact details.

The production privacy audit checks known
unauthorized contact strings.

Only the compiled production output should be
deployed.

The security audit is limited in scope and does
not establish comprehensive security compliance.

## 14. Development Commands

    npm.cmd ci

    npm.cmd start

    node --test

    npm.cmd run build

    node scripts/audit-public-bundle.mjs

    node scripts/verify-release.mjs

    node scripts/serve-production.mjs

The original Android source directory must be
available when running source-extraction parity
tests.

Set RELEAF_ANDROID_SRC to the correct local path.

## 15. Known Limitations

- No secure online authentication.
- No cloud synchronization.
- No background operating-system harvest alarms.
- Browser-dependent camera and microphone support.
- Browser-dependent video recording and playback.
- Browser storage may be cleared or evicted.
- Multi-tab updates are not fully transactional.
- Initial offline preparation requires internet access.
- Actual accessibility conformance requires auditing.
- Asset redistribution authorization remains a
  separate public-release requirement.

## 16. Maintenance Procedure

When updating educational source content:

1. Review the original Android source.
2. Regenerate datasets using the extraction utility.
3. Review generated counts and content differences.
4. Regenerate the permitted public About projection
   if its authorized source content changes.
5. Run all automated tests.
6. Build production output.
7. Run the privacy audit.
8. Run the final release verifier.
9. Repeat applicable browser acceptance tests.
10. Generate and publish the new approved release.

Do not edit compiled dist files after release
integrity metadata has been generated.
