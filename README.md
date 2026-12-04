
# RELEAF – Your Guide to Sustainable Living 🌱

A responsive educational web application dedicated to
gardening, environmental awareness, and sustainable living.

## Project Information

- Project: RELEAF
- Course: IS107 – Application Development and Emerging Technologies
- Project Type: Android Application to Web Application Conversion
- Version: 1.0.0

## Live Application

https://releaf-staging-app.aldrichdelapena44.workers.dev/

## Project Overview

RELEAF provides an organized platform for learning about
plantation management, seasonal planting, plant care,
pest management, waste segregation, recycling, and
environmental sustainability.

The application adapts the original Android learning
experience into a responsive web application.

## Main Features

- Welcome Screen and Homepage
- Plant Information and Plantation Management
- Seasonal Planting Recommendations
- Plant Care and Soil Requirements
- Pest Identification and Pest Control
- Waste Classification and Segregation
- Recycling Materials and Practices
- Garden Reminders and Harvest Planning
- Weather Dashboard
- Camera Capture and Video Recording
- Photo Gallery and Video Gallery
- User Profile and Account Management
- Firebase Authentication
- Shared Garden Synchronization
- Progressive Web App and Offline Access

## Technologies Used

- HTML5
- CSS3
- JavaScript ES Modules
- Node.js
- Webpack
- Firebase Authentication
- IndexedDB
- Service Worker API
- Browser Media APIs
- Open-Meteo Weather API

## Project Structure

- `backend/` – Local development backend
- `build/` – Build and release utilities
- `css/` – Stylesheets and design system
- `data/` – Educational content and datasets
- `docs/` – Technical documentation and user guide
- `img/` – Application images and assets
- `js/` – Frontend application source
- `scripts/` – Build and verification scripts
- `tests/` – Automated test files
- `tools/` – Development and migration utilities

## Installation and Local Development

### Prerequisites

- Node.js
- npm
- IntelliJ IDEA or another code editor

### Install Dependencies

```bash
npm ci
```

### Run Automated Tests

```bash
npm test
```

### Build the Production Website

```bash
npm run build
```

### Start Local Development

```bash
npm start
```

For a local production preview after building:

```bash
node scripts/serve-production.mjs
```

## Progressive Web App

RELEAF uses a Web App Manifest and Service Worker
to support installation and offline access to
selected application resources.

## Documentation

Refer to the `docs/` directory for the architecture,
deployment guide, feature parity matrix, and user manual.

## Security

Do not commit private environment files, authentication
credentials, service-account keys, API tokens, or
local database files.

## Academic Project

Developed as part of IS107 – Application Development
and Emerging Technologies.

**RELEAF – Growing a Greener Future.**

## Backend and Deployment Notes

The repository includes a local Node.js and SQLite
development backend under the backend/ directory.

The frontend also includes Firebase Authentication
integration and shared-account API client functionality.

The Cloudflare Worker and D1 server implementation
supporting the deployed staging website are managed
separately and are not included in this repository snapshot.

The local development backend is intended for
loopback testing and is not a public production server.
