# RELEAF - Modern Botanical Editorial Design System

## 1. Design Direction

RELEAF is an educational sustainability website adapted
from the original Android application.

The design combines the clean RELEAF plant and pest
presentation with editorial website layouts, interactive
carousels and botanical visual elements.

Original Android educational content and approved
visual assets remain the content authority.

## 2. Official Color Palette

| Role | Color | Hex |
|---|---|---|
| Primary background | Deep Olive | #273628 |
| Elevated dark surface | Muted Sage | #354636 |
| Primary accent and CTA | Botanical Lime | #DBE4A6 |
| Primary ink | Charcoal Olive | #252D1E |
| Light background | Warm Cream | #F8F7EF |
| Footer | Midnight Forest | #1B261C |
| Dark decorative border | Forest Border | #314132 |
| Middle foliage | Forest Sage | #4A5F4B |

All shared color variables are centralized in:

css/tokens.css

Original educational images are not recolored.

## 3. Typography

Heading font: Manrope.

Body font: DM Sans.

Hero typography uses responsive clamp values.

The website uses clear visual hierarchy, readable
paragraphs and compact uppercase section labels.

Local font integration remains scheduled for the
final offline-support milestone.

## 4. Layout System

- Maximum overall layout width: 1440px.
- Maximum content width: 1280px.
- Responsive gutters and section spacing.
- Natural document scrolling.
- No ordinary page locked to viewport height.
- Warm Cream and Deep Olive editorial sections.
- Rounded cards and restrained shadows.

## 5. Navigation

Desktop navigation uses two sticky header tiers.

Main navigation:

- Home
- Plants
- Pests
- Waste & Soil
- Guides & FAQ

Secondary navigation:

- Popular Plants
- Common Pests
- Seasonal Guide
- Care Reminders

A compact responsive navigation drawer contains FAQ,
About Us, Terms and Conditions, and Logout. Learning
destinations remain in the primary and secondary navigation;
Profile and Care Reminders remain available through the header.

The original Android route registry remains authoritative.

## 6. Entry Experience and Accounts

The Welcome page uses an animated botanical aviary
with the original RELEAF mascot.

The original mascot image remains unchanged.

CSS animation produces horizontal walking, hopping
and whole-image fluttering.

Create Account and Login use the existing profile
setup route with query parameters.

User and Admin are local demonstration roles.

LocalStorage does not provide secure authentication
or genuine administrator authorization.

Password verification records use PBKDF2-SHA256 with a random salt. Plaintext passwords are not persisted. The check is browser-local and is not a security boundary.

## 7. Educational Card System

Shared educational cards use original isolated plant
and pest artwork.

Cards support:

- Numbered badges.
- Original record names.
- Source-based descriptions.
- Seasonal or pest-type labels.
- Registered detail links.
- Lazy image loading.

Shared specification grids support a 2-column layout
for plant and pest detail pages.

Missing educational attributes must not be fabricated.

## 8. Carousel System

### Type A - Featured Spotlight

Three representative educational records.

Vertical numbered thumbnail navigation.

Manual selection, keyboard controls and swipe support.

### Type B - Horizontal Edge-Peek

Recommended Plants and Common Pests.

Four complete cards and a partial fifth card on
sufficiently wide desktop layouts.

Native scrolling, scroll snapping and mouse dragging.

### Type C - Fanned Polaroid

Three waste classifications and two practical guides.

Numbered cards, controlled visual rotation and
selected educational summaries.

### Type D - Center-Focus Coverflow

Educational media previews.

Center frame scale: 1.00.

Side frame scale: 0.88.

The layout adapts to smaller or empty collections.

Educational previews must not be represented as
user-captured photographs.

## 9. Original Quote Banners

All four original RELEAF quote banners are retained.

Automatic playback uses the original 2400 ms interval
when the user enables playback.

The initial state is paused.

## 10. Homepage Sections

The editorial homepage contains:

1. Botanical hero and global live search.
2. Infinite educational marquee.
3. Start Exploring bento.
4. Original RELEAF quote banners.
5. Recommended Plants carousel.
6. Common Plant Pests carousel.
7. Waste Classification Polaroid carousel.
8. Interactive seasonal planting.
9. Educational statistics bento.
10. Media Spotlight and Coverflow.
11. Four-step recycling timeline.
12. Soil Requirements collage.

The shared shell supplies the sticky header,
floating controls and botanical footer.

## 11. Botanical Footer

Three duplicated inline SVG foliage tracks create
continuous horizontal parallax movement.

| Layer | Color | Loop Duration |
|---|---|---|
| Back | #DBE4A6 | 45 seconds |
| Middle | #4A5F4B | 32 seconds |
| Front | #354636 | 22 seconds |

The tracks move infinitely to the left using
translateX(-50%).

A visible control pauses and resumes animation.

Reduced-motion preferences disable continuous motion.

Footer Contact links and unauthorized contact
information remain excluded.

## 12. Motion and Accessibility

- Visible keyboard focus.
- Native modal dialogs.
- Accessible search suggestions.
- Keyboard-operable season tabs.
- Carousel navigation controls.
- IntersectionObserver scroll reveals.
- Reduced-motion support.
- Scroll-progress ring.
- No loading spinners.

Browser-level accessibility verification remains
necessary in addition to automated source tests.

## 13. Source Integrity

The original Android repositories and protected
website images must remain unchanged.

Educational counts come from the verified datasets.

No invented media files, fabricated statistics or
placeholder educational descriptions are permitted.

## 14. Implementation Status

This specification describes the Day 1 frontend
implementation supplied in Batches 01 through 06.

Technical acceptance depends on successful local
regression tests and production compilation.

Visual acceptance requires desktop and mobile
browser verification.

The remaining educational pages and browser-based
media functionality are scheduled for Days 2 and 3.
