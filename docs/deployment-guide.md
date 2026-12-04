# RELEAF
## Production Deployment Guide

## 1. Deployment Model

RELEAF is a static Progressive Web App.

The production website is generated in dist/.

The deployed application requires a static web
server with HTTPS support.

No application server, SQL database or paid
authentication service is required by this version.

## 2. Release Prerequisites

Before public deployment:

- Complete automated regression testing.
- Complete the production build.
- Pass the public-bundle privacy audit.
- Pass the final release integrity verifier.
- Complete browser acceptance testing.
- Confirm authorization to publicly redistribute
  original images, branding and educational content.
- Review website-specific privacy and terms notices.
- Obtain any required institutional approval.

## 3. Reproduce the Build

From the project root:

    npm.cmd ci

    $env:RELEAF_ANDROID_SRC = "YOUR_ANDROID_SOURCE_PATH"

    node --test

    npm.cmd run build

    node scripts/audit-public-bundle.mjs

    node scripts/verify-release.mjs

Use the project's locked dependency versions.

Do not force unreviewed dependency upgrades.

## 4. Local Production Preview

Run:

    node scripts/serve-production.mjs

Open:

    http://localhost:8088/

The preview server serves the compiled dist
directory only.

It is intended for local testing, not direct
public internet hosting.

## 5. Choose an HTTPS Static Host

Suitable deployment models include:

- Institutional static website hosting.
- GitHub Pages.
- Netlify static hosting.
- Cloudflare Pages.
- Another approved HTTPS static host.

Follow the chosen provider's deployment procedure.

Use dist as the published output directory.

For a manual deployment, upload the contents
of the approved production ZIP.

Do not upload the complete development project.

## 6. Files That Must Not Be Publicly Deployed

Do not publish:

- Raw data/ repositories.
- Private original About contact data.
- Source extraction utilities.
- tests/.
- scripts/.
- node_modules/.
- Development backups.
- Private verification evidence.
- Browser storage exports.
- Personal photos or videos.

Only the approved compiled public release
should be uploaded.

## 7. Hosting Requirements

The hosting service must:

- Serve the website over HTTPS.
- Serve JavaScript with an appropriate MIME type.
- Serve WOFF2 fonts with an appropriate MIME type.
- Serve the Web App Manifest correctly.
- Make service-worker.js available at the
  deployed application's root.
- Serve the original relative asset paths.
- Avoid modifying compiled resource bytes.

The application uses hash routes and therefore
does not require server-side rendering of each
individual educational route.

## 8. Recommended Response Headers

Where the hosting service permits custom headers,
configure:

    X-Content-Type-Options: nosniff

    Referrer-Policy: no-referrer

    X-Frame-Options: DENY

    Permissions-Policy: camera=(self), microphone=(self), geolocation=()

The existing production HTML contains its
Content Security Policy.

Frame-embedding restrictions should be applied
as HTTP response headers.

Do not introduce a header policy that prevents
the intended same-origin camera, media or
service worker behavior.

## 9. Cache and Release Updates

Allow browsers to check for updated HTML and
service-worker.js files.

Avoid permanently caching the service worker
script at the hosting layer.

Do not modify generated files after build.

Resource integrity checks depend on the actual
compiled resource bytes matching the release
inventory.

Publish all release resources together where
the host supports atomic deployments.

When an update becomes available, close all
controlled RELEAF tabs and reopen the website.

## 10. Post-Deployment Acceptance

Open the actual HTTPS website.

Verify:

- Welcome and account entry.
- Homepage and navigation.
- Global educational search.
- All three educational modules.
- Profile and garden reminder functionality.
- Camera permission.
- Photo capture and video recording.
- Persistent media galleries.
- FAQ, About and Terms.
- Service worker installation.
- Offline reload.
- Installable application behavior.

Record the actual public URL, device, browser
version, release ID and test result.

## 11. Browser-Origin Storage

LocalStorage, IndexedDB and service worker
storage are associated with the website origin.

Data created at localhost:8080 is separate from
data created at localhost:8088.

A publicly deployed website also has its own
browser-local data.

Do not claim that development profile records
are transferred automatically to production.

## 12. Release Package Verification

The deployment ZIP is accompanied by a SHA-256
checksum.

On Windows, verify it using:

    Get-FileHash -Algorithm SHA256 "YOUR_RELEASE_FILE.zip"

Compare the value with the supplied checksum.

## 13. Rollback

Retain the previously approved production ZIP.

If a new release fails acceptance:

1. Stop the release process.
2. Restore the previous approved deployment.
3. Recheck service worker update behavior.
4. Investigate and correct the affected source.
5. Rebuild and repeat verification.

Do not delete all browser site data as a routine
rollback action, because this could delete
profiles, reminders and personal media.

## 14. Final Approval

A successful build does not by itself authorize
public redistribution.

The original asset rights, institutional approval
and applicable privacy requirements must be
resolved before publishing.
