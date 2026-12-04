# RELEAF
## Capstone Defense and Demonstration Guide

## 1. Project Introduction

RELEAF: Your Guide to Sustainable Living

RELEAF is an environmental learning application
designed to provide accessible educational
resources for students, educators and community
members.

The website adapts the original Android application
into a responsive, browser-based learning platform
with local account management, garden reminders,
personal media storage and offline functionality.

## 2. Core Project Objectives

- Preserve the original educational information.
- Provide accessible learning about environmental
  management.
- Improve navigation and information discovery.
- Support responsive desktop and mobile interfaces.
- Enable local planting and harvest tracking.
- Support photographic and video documentation.
- Provide offline access after initial preparation.

## 3. Main Educational Modules

### Plantation Management

Contains plant profiles, seasonal recommendations,
plant care instructions, soil requirements and
harvest calculations.

### Pest Control

Contains common pest profiles, characteristics,
identification guidance, causes, prevention methods
and control techniques.

### Waste Management

Contains waste classifications, illustrated
examples, segregation guidance, recyclable materials,
recycling concepts and practical recycling tips.

## 4. Suggested Defense Presentation

Slide 1: Project Title

Slide 2: Environmental Learning Context

Slide 3: Project Objectives

Slide 4: Intended Users

Slide 5: Website Development Approach

Slide 6: Original Android Feature Parity

Slide 7: System Architecture

Slide 8: User Interface and Design System

Slide 9: Plantation Management

Slide 10: Pest Control

Slide 11: Waste Management

Slide 12: Harvest Calculator and Garden Reminders

Slide 13: Camera and Media Storage

Slide 14: Offline Progressive Web App

Slide 15: Testing and Performance Results

Slide 16: Security, Privacy and Limitations

Slide 17: Live Demonstration

Slide 18: Conclusion and Future Enhancements

## 5. Suggested Live Demonstration

Use a disposable defense account.

Prepare the production release and offline
resources before the presentation.

### Part A: Entry and Navigation

1. Open the Welcome page.
2. Show the original RELEAF branding.
3. Login using the prepared local demonstration account.
4. Introduce the homepage.
5. Demonstrate global search.

### Part B: Educational Modules

1. Search for Eggplant.
2. Open its plant profile.
3. Show the original specifications and care guide.
4. Open the seasonal recommendations.
5. Open the Aphids pest profile.
6. Switch to its characteristics view.
7. Open the Waste Classification page.
8. Show the illustrated biodegradable examples.

### Part C: Garden Tracking

1. Return to a plant profile.
2. Select a planting date.
3. Calculate the estimated harvest date.
4. Save the reminder.
5. Open the Profile Dashboard.
6. Show actual garden activity counters.
7. Open Notifications.
8. Demonstrate the read-state control.

### Part D: Camera and Media

1. Open Camera.
2. Enable the camera with permission.
3. Capture a test photograph.
4. Open Photo Gallery.
5. Open the saved photograph.
6. Demonstrate a short recording if supported.
7. Show media persistence after refreshing.

Prepare a permitted local file as a fallback
if the demonstration device cannot access
the camera.

### Part E: Offline Access

1. Show the activated service worker.
2. Confirm the application is prepared offline.
3. Switch the demonstration browser offline.
4. Reload RELEAF.
5. Open an educational page.
6. Demonstrate local search.
7. Restore the network connection.

Only perform the offline demonstration after
it has passed the actual browser acceptance test.

## 6. Suggested Opening Statement

Good day, respected panel members.

Today, we present RELEAF, Your Guide to Sustainable
Living, a browser-based environmental learning
application adapted from our original Android
project.

RELEAF brings together plantation management,
pest control, waste management and recycling
resources in a responsive and accessible
learning interface.

The system also provides local account management,
planting and harvest reminders, personal media
documentation and prepared offline access.

Our development approach emphasizes preservation
of the original educational content, practical
usability and local-first functionality.

We will demonstrate the application, explain its
technical architecture and present our verified
testing results and current limitations.

## 7. Anticipated Panel Questions

### Q1. What is RELEAF?

RELEAF is an environmental learning application
that provides educational guides about planting,
pest control, waste management and recycling.

### Q2. Why develop a website version?

A browser-based implementation enables access
through supported desktop and mobile browsers
without requiring an Android-specific installation.

### Q3. How did you preserve the original application?

We extracted educational content from the original
Android source into structured JavaScript datasets.

Route mappings, content counts, source comparisons
and integrity hashes help verify preservation.

### Q4. How many website pages are implemented?

The route architecture represents 40 website
route equivalents. Dynamic routes can display
multiple individual plant, pest, soil and media
records.

This should not be confused with 40 unique static
HTML documents.

### Q5. Why use JavaScript and Webpack?

JavaScript supports the browser interface,
application routing and local services.

Webpack produces the compiled production website
and supports the release-building process.

### Q6. Why use a local-first approach?

The educational project is designed to operate
with browser-local resources and data storage.

This avoids requiring a paid database service
for the current implementation.

### Q7. Why use LocalStorage?

LocalStorage is suitable for the relatively
small structured account and garden records
used by the application.

### Q8. Why use IndexedDB for media?

Photos and videos contain binary data and can
be considerably larger than ordinary account
records.

IndexedDB supports storing Blob objects without
converting them into LocalStorage text records.

### Q9. How is the harvest date calculated?

RELEAF adds the original plant-specific growth
period to the selected planting date.

The result is an estimated harvest-check date,
not a guaranteed maturity date.

### Q10. Does RELEAF provide notifications when closed?

The current implementation provides persistent
in-app harvest notifications.

It does not guarantee background operating-system
alarms when the application is closed.

### Q11. How does RELEAF work offline?

A production service worker prepares public
application resources in Cache Storage.

After successful initial preparation, those
resources can be used without an active network
connection.

LocalStorage and IndexedDB retain the browser-local
account, reminder and media records.

### Q12. Can another device access the same account?

Not automatically.

The current accounts and records are stored
within a browser origin and are not synchronized
through a cloud backend.

### Q13. Is the Admin role secure?

No.

User and Admin are local demonstration role
preferences. A production-grade administration
system would require genuine authentication
and server-side authorization.

### Q14. How does the system protect media privacy?

The current implementation does not upload
personal media to a server.

Media is associated with local profile identifiers
and stored in IndexedDB.

This provides logical separation rather than
encryption or a secure access-control boundary.

### Q15. What happens when the camera is unavailable?

The application provides a local file-selection
alternative for supported photos and videos.

### Q16. How did you improve performance?

Eligible large educational illustrations receive
smaller WebP derivatives during compilation.

Typography is self-hosted, and the production
release includes a versioned offline resource cache.

Actual image byte savings are measured in the
release report.

### Q17. Why are Webpack warnings still present?

The application preserves original educational
assets and protected branding.

Some resources and the application bundle exceed
Webpack's recommended size thresholds.

These are performance recommendations rather
than compilation errors.

### Q18. How was the system tested?

The automated regression suite verifies routing,
dataset parity, storage logic, search, integration
contracts and production service worker behavior.

Actual browser testing supplements these tests
for camera permissions, recording, media playback,
IndexedDB persistence and offline behavior.

### Q19. What are the project's limitations?

The current version has local demonstration
accounts, no cloud synchronization, browser-dependent
media capabilities and browser-managed storage.

Initial offline preparation requires internet
access.

The educational guidance does not replace
professional agricultural advice.

### Q20. What future improvements are possible?

Potential enhancements include secure accounts,
cloud synchronization, advanced accessibility
auditing, improved media management, localized
content and further performance optimization.

These should be described as proposed future
features, not current functionality.

## 8. Testing Results for the Defense

Use the actual final verification reports.

Report:

- Total automated tests.
- Passed tests.
- Failed tests.
- Skipped tests.
- Production compilation result.
- Privacy audit result.
- Original dataset inventory.
- Route coverage.
- Actual offline cache size.
- Actual optimized image reduction.
- Browser acceptance results.

Do not claim usability ratings, measured speed
improvements or participant satisfaction without
the corresponding research evidence.

## 9. Suggested Closing Statement

In conclusion, RELEAF demonstrates how the
original environmental learning resources can
be delivered through a responsive browser-based
application.

The project preserves its educational foundation
while introducing interactive learning interfaces,
local garden tracking, personal media documentation
and prepared offline access.

We recognize the limitations of browser-local
storage, demonstration accounts and device-dependent
media support.

These limitations provide clear directions for
future development.

Thank you, and we welcome your questions and
recommendations.
