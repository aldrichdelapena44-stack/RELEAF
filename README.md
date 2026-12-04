# RELEAF
## Integrating PWA, Browser Camera, Cloud Synchronization, and Weather APIs for Plantation, Pest, and Waste Management

**RELEAF – Your Guide to Sustainable Living**

A responsive environmental education web application adapted from an Android application into a modern browser-based platform.

---

## 1. Project Information

| Particular | Details |
|---|---|
| Project Name | RELEAF |
| Project Type | Android Application to Web Application Conversion |
| Course | IS107 – Application Development and Emerging Technologies |
| Application Category | Environmental Education and Sustainable Living |
| Frontend | HTML5, CSS3, JavaScript ES Modules |
| Build Tool | Webpack |
| Authentication | Firebase Authentication |
| Weather Integration | Open-Meteo API |
| Cloud Infrastructure | Cloudflare Workers and D1 (deployed backend managed separately) |
| Repository | GitHub |

## 2. Project Overview

RELEAF is an educational web application designed to promote environmental awareness, sustainable gardening, and responsible waste management.

The platform provides organized educational resources covering plantation management, seasonal planting, plant care, soil requirements, pest identification, pest prevention, waste classification, waste segregation, and recycling practices.

Originally developed as an Android application, RELEAF was converted into a responsive Progressive Web Application (PWA), making its educational resources accessible through modern desktop and mobile browsers.

The system also integrates browser-based camera functionality, personal media storage, verified account authentication, shared garden synchronization, and location-based weather information.

## 3. Objectives

- Provide accessible environmental education through a responsive web platform.
- Preserve and improve the original Android application's educational content.
- Support sustainable plantation and gardening practices.
- Educate users about pest identification, prevention, and management.
- Promote proper waste classification, segregation, and recycling.
- Integrate modern web technologies for offline access and browser-based media capture.
- Provide account authentication and controlled garden synchronization.
- Deliver weather information to support garden-planning decisions.

## 4. Major Features and Functionalities

### A. Plantation Management

Provides educational resources for plant cultivation and sustainable gardening.

Features:
- Plant Information and Descriptions
- Seasonal Planting Guide
- Recommended Plants for Different Seasons
- Basic Plant Care Instructions
- Soil Requirements
- Harvest Calculator and Garden Reminders

Content inventory:
- 30 plant profiles
- 90 plant-care instructions
- 3 planting seasons
- 18 seasonal crop entries
- 30 recommendation placements

### B. Pest Control and Identification

Provides educational information about common garden pests and practical management strategies.

Features:
- Common Plant Pest Information
- Pest Characteristics and Descriptions
- Causes of Pest Problems
- Pest Prevention Methods
- Basic Pest-Control Techniques
- Pest Identification Guide

Content inventory:
- 30 pest profiles
- 9 pest-identification guide sections
- 8 causes of pest problems
- 12 prevention methods
- 12 pest-control techniques

**Note:** Pest identification is an educational reference feature. The camera does not automatically diagnose pests through artificial intelligence or image recognition.

### C. Waste Management and Recycling

Promotes responsible waste handling through educational guides and illustrated examples.

Features:
- Waste Classification
- Waste Segregation
- Recyclable Materials Guide
- Recycling Concepts and Practices
- Recycling Tips

Content inventory:
- 3 waste classifications
- 26 illustrated examples
- 10 segregation entries
- 5 recyclable material groups
- 16 recyclable material examples
- 4 recycling practices
- 10 recycling tips

### D. Progressive Web Application (PWA)

Provides an application-like browsing experience through modern browser technologies.

Features:
- Web App Manifest
- Service Worker
- Offline asset caching
- Application installation support
- Offline preparation status

Selected educational resources remain accessible offline after initial preparation.

### E. Browser Camera and Media Management

Uses browser-native media technologies to document plants and garden conditions.

Features:
- Browser camera access
- Photo capture
- Video recording
- Local photo storage
- Local video storage
- Photo Gallery
- Video Gallery

Personal media is stored in a profile-scoped IndexedDB library.

### F. Account Authentication and Cloud Synchronization

Integrates Firebase Authentication and a shared-account synchronization architecture.

Features:
- Email and password registration
- Email verification
- Verified account login
- Account session management
- Garden synchronization
- Synchronization status monitoring
- Garden recovery interface

The synchronization client is designed to synchronize permitted profile information and garden reminders while excluding local credentials, roles, and personal media.

### G. Weather Dashboard

Provides weather information for location-based garden planning.

Features:
- City and town search
- Current weather conditions
- Humidity
- Rain probability
- Wind speed
- UV index
- 24-hour hourly forecast
- 7-day weather forecast
- Garden-planning recommendations
- Official DOST-PAGASA reference links

Weather information is provided through Open-Meteo. Official weather warnings should be obtained directly from DOST-PAGASA.

### H. Additional Features

- Global search covering 84 learning topics
- User Profile Dashboard
- Garden Activity Monitoring
- FAQ
- About RELEAF
- Terms and Conditions
- Notifications
- Responsive navigation

---

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive design and styling |
| JavaScript ES Modules | Application logic |
| Webpack | Bundling and production builds |
| Node.js | Development tools and backend runtime |
| Firebase Authentication | Account registration and verification |
| Cloudflare Workers | Deployed application hosting and API infrastructure |
| Cloudflare D1 | Shared-account data infrastructure |
| Open-Meteo API | Weather forecasts and geocoding |
| Service Worker API | Offline resource caching |
| Web App Manifest | PWA installation |
| MediaDevices API | Browser camera access |
| MediaRecorder API | Video recording |
| IndexedDB | Personal media storage |
| LocalStorage | Local application data |

## 6. System Architecture and Project Structure

The project follows a modular architecture separating application logic, educational datasets, user interfaces, and supporting services.

Main directories:

- `backend/` – Local Node.js and SQLite development backend.
- `build/` – Build and release utilities.
- `css/` – Stylesheets, design tokens, and responsive layouts.
- `data/` – Educational content and datasets.
- `docs/` – Technical documentation and user guides.
- `img/` – Application images and visual assets.
- `js/` – Frontend application modules and services.
- `scripts/` – Development, build, and verification scripts.
- `tests/` – Automated tests and regression checks.
- `tools/` – Development and migration utilities.

Important root files:

- `index.html` – Main application entry point.
- `package.json` – Project dependencies and scripts.
- `webpack.common.js` – Shared Webpack configuration.
- `webpack.config.dev.js` – Development configuration.
- `webpack.config.prod.js` – Production configuration.
- `service-worker.js` – PWA offline functionality.
- `site.webmanifest` – PWA application configuration.
- `.gitignore` – Excludes private and generated files.

## 7. Installation and Local Development

### Prerequisites

- Node.js
- npm
- IntelliJ IDEA or another code editor
- Modern web browser

### Clone the Repository

`git clone https://github.com/aldrichdelapena44-stack/RELEAF.git`

`cd RELEAF`

### Install Dependencies

`npm ci`

### Start Development Server

`npm start`

### Run Automated Tests

`npm test`

### Build Production Website

`npm run build`

### Run Local Production Preview

`node scripts/serve-production.mjs`

The separate local development backend can be started with:

`node backend/start.mjs --project . --port 8122`

The local Node.js/SQLite backend is intended for loopback development and testing, not public production hosting.

## 8. Deployment and Application Access

**Live Staging Application:**

https://releaf-staging-app.aldrichdelapena44.workers.dev/

**GitHub Source Code Repository:**

https://github.com/aldrichdelapena44-stack/RELEAF

The application is deployed through Cloudflare Workers.

The deployed Worker and D1 implementation, including its deployment bindings, are managed separately and are not included in this repository snapshot.

The live application is a staging deployment, not a claim of a finalized production release.

## 9. Security, Privacy, and Data Management

RELEAF follows a separation between local browser data and shared account information.

- Personal photos and videos are stored locally using IndexedDB.
- Local credentials are not included in the garden synchronization payload.
- Shared synchronization is restricted to permitted profile information and garden reminders.
- Environment files, private keys, service-account credentials, and local databases must not be committed to GitHub.
- Camera and microphone access require browser permission and a secure context such as HTTPS or localhost.

## 10. Known Limitations and Verification Notes

The following distinctions should be maintained when evaluating the project:

1. The deployed Cloudflare Worker/D1 server source and binding configuration are not included in this repository.
2. The separate Node.js/SQLite backend is intended for local development.
3. The profile-picture upload interface is visible in the deployed website, but its implementation is not verified in the supplied source archive.
4. Pest identification is educational and does not use automated image recognition.
5. Offline access covers prepared application resources; authentication, cloud synchronization, and live weather refresh require connectivity.
6. Camera capture, video recording, cross-device synchronization, and offline behavior require live browser and device acceptance testing.

The repository includes an automated test suite covering application routing, educational content, media, weather, PWA functionality, authentication, and synchronization.

## 11. Academic Project

RELEAF was developed as part of **IS107 – Application Development and Emerging Technologies**, focusing on the conversion of an Android application into a responsive web application while integrating modern web technologies.

The project demonstrates the application of Progressive Web Applications, browser-native media APIs, cloud authentication and synchronization, and API-driven weather information in an environmental education platform.

---

**RELEAF – Your Guide to Sustainable Living**

*Growing a Greener Future.*
