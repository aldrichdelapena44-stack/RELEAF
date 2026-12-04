# RELEAF - Borrowed Reference Items

## Purpose

This document records asset provenance, visual references,
licensing limitations and approved exceptions.

## Original Android project

The original Android project remains the single source
of truth for educational content, application data,
referenced artwork and application behavior.

Milestone 2 copied 141 PNG files without altering their
original bytes and converted 21 Android XML vector icons
into standalone SVG files.

The Android resource chatgpt_image_reference.png was
copied using the approved destination:

img/recycling/recycling_symbol.png

Detailed resource provenance, dimensions, file sizes,
SHA-256 hashes and source locations are documented in
asset-audit.md.

## Protected website assets

The following existing website files are preserved:

- img/banners/ic_greeting_bird.png
- img/banners/releaf_logo_wordmark.png
- img/banners/splash_bottom_art.png

The existing wordmark differs from the Android version.
This is an approved exception.

All protected image integrity tests passed.

## Duplicate Android resources

The six plant_border_design variants are byte-identical.

The user selected the higher-resolution drawable-nodpi
versions of soil_loam.png and soil_nutrients.png.

## External design references

The 20 supplied reference screenshots are used only
for layout and component design guidance.

Their logos, photographs, written content and external
branding must not be copied into the RELEAF website.

Existing RELEAF typography, color tokens and design
identity remain authoritative.

## Licensing and redistribution

Asset ownership, licensing and public redistribution
permissions have not been independently verified.

The presence of artwork in the supplied Android project
does not establish public redistribution rights.

The project team must verify ownership, attribution
requirements and applicable licenses before deployment.

## Restrictions

- Do not substitute the missing releaf_logo drawable.
- Do not overwrite protected website artwork.
- Do not resize or recompress PNGs without approval.
- Do not publish unauthorized contact information.
- Do not reuse third-party reference artwork without permission.

## Milestone 2 verification

Asset migration completed successfully.

All 137 generated data image paths were verified.

All 16 automated tests passed.

No Android source files were modified during asset migration.