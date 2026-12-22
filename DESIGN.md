---
name: Ali Bonagdaran
description: A monochrome personal page with a Paper Mono name and blue text selection.
colors:
  paper: "#ffffff"
  void: "#000000"
  ink: "#101828"
  frost: "#f3f4f6"
  slate: "#4a5565"
  steel: "#99a1af"
  ash: "#6a7282"
  ash-dark: "#707786"
  selection-light: "#bfdbfe"
  selection-dark: "#365f8b"
  selection-ink: "#101828"
  selection-frost: "#f3f4f6"
typography:
  display:
    fontFamily: "Paper Mono, monospace"
    fontSize: "min(8vw, 3rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
  body:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  link:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
  label:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0.05em"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "64px"
  xl: "80px"
  page: "96px"
components:
  link:
    textColor: "{colors.slate}"
    typography: "{typography.link}"
  link-hover:
    textColor: "{colors.ink}"
  link-dark:
    textColor: "{colors.steel}"
  link-dark-hover:
    textColor: "{colors.frost}"
  theme-toggle:
    textColor: "{colors.slate}"
    padding: "12px"
    size: "44px"
  experience-row:
    height: "48px"
---

# Design System: Ali Bonagdaran

## Overview

**Creative North Star: "The Calling Card"**

The site is a calling card: small, exact, and taken in within a second. One centered column holds a
name, three links, and four employer rows covering five roles. There is no prose, no imagery beyond
employer marks, and no surface other than the page itself. Everything a visitor needs to judge Ali's
path is in names, labels, and dates.

The mood is crisp and technical. Contrast is high, the palette is pure black and white with a short
cool gray scale, and alignment is measured to the pixel. Paper Mono sets the name and 404 numeral. Lower Pixel sets the castle message. The rest stays in a quiet geometric sans. A restrained blue appears only when visitors select
text.

The layout follows andrewqu.com for spacing, type, and theming. None of its content is used.

**Key Characteristics:**

- One 672px column, top-aligned, with 24px between the header and link text at default size.
- Monochrome: white or black page and cool gray text, with blue reserved for text selection.
- Paper Mono on the name and 404 numeral, Lower Pixel on the castle message.
- Equal care in light and dark themes.
- Flat. No borders, cards, shadows, or separators.
- Motion limited to 300ms color transitions and the theme switch.

## Colors

A neutral system: a pure page color and three steps of cool gray text, with selection blue in both
themes.

### Neutral

- **Paper** (`paper`): the light page background.
- **Void** (`void`): the dark page background. True black, not a tinted near-black.
- **Ink** (`ink`): primary text in light mode (the name, company names), hover color for links and
  the toggle, focus outline, and the ABS logo fill.
- **Frost** (`frost`): the same roles as Ink in dark mode.
- **Slate** (`slate`): secondary text in light mode: roles, links, and the toggle at rest.
- **Steel** (`steel`): the same roles as Slate in dark mode.
- **Ash** (`ash`, `ash-dark`): muted text for the `Experience` label and dates.
- **Selection blue** (`selection-light`, `selection-dark`): selected-text background in each theme.
  Selected text uses Ink in light mode and Frost in dark mode.

### Named Rules

**The Selection Rule.** Blue is reserved for selected text. It does not appear in links, logos, or
other page states.

**The Three Steps Rule.** Text uses exactly three levels per theme: primary, secondary, muted. A new
element takes one of them; it never introduces a fourth gray.

## Typography

**Display Font:** Paper Mono (with monospace fallback)
**Body Font:** Geist (with Arial, sans-serif)
**404 Font:** Paper Mono Semibold for the numeral and Lower Pixel for the castle message.

**Character:** Paper Mono gives the name and 404 numeral equal-width characters. Geist keeps
the links, labels, and experience rows neutral and readable.

### Hierarchy

- **Display** (400, `min(8vw, 3rem)`, line-height 1, tight tracking): the name.
  48px from 768px up at the default text size. The name can wrap when the browser font grows.
- **Title** (500, 16px, 24px): company names in experience rows.
- **Body** (400, 14px, 20px): roles and dates.
- **Link** (600, 14px, 20px): the three profile links and the 404 link.
- **Label** (500, 14px, wide tracking, uppercase): the `Experience` section label.
- **Error numeral** (600, Paper Mono, `min(38vw, 12rem)`, line-height 1, tight
  tracking): the `404` on the 404 page.
- **Error message** (400, Lower Pixel): the short 404 message.

### Named Rules

**The Nameplate Rule.** Paper Mono belongs to the name and 404 numeral. Keep it out of links,
labels, experience rows, and dates.

**The No Prose Rule.** Type sizes stop at 16px below the name because there is nothing longer than a
role title to set. Do not add a size for paragraphs.

## Layout

A single centered column, 672px maximum, with 32px side padding from 640px up and 24px below. The
column is top-aligned with 96px of top padding and is never vertically centered.

At default text size, the 48px header sits 24px above the link text. The `Experience` label
starts 48px below the bottom of the link text line. The list starts 24px below the label.
Single-position rows are 48px. The ABS group is 112px at
768px and 1440px, 132px at 390px, and 152px at 320px because its first role wraps.

Each experience row is a 48 × 44 logo slot, a 16px gap, then a text block. In single-position rows,
the date sits in its own right column from 640px up, centered against the company and role lines.
Below 640px, it shares the company line and the role spans the full width beneath. Phones show short
company labels (`ABS`, `CommBank`) so the date never collides with the name. The grouped ABS row
keeps each date on its role line at default text size. Below a 17rem-wide content column, dates
stack below roles so enlarged text can reflow.

**The No Overflow Rule.** The page never scrolls horizontally, from 320px to 1440px.

## Elevation & Depth

The system is completely flat. There are no shadows, borders, background tints, or layered
surfaces. Depth comes only from the three-step gray hierarchy and from weight. The focus ring
(2px solid, 4px offset, primary text color) is the only drawn outline.

**The Flat Page Rule.** Nothing sits on a surface. If an element seems to need a card or divider,
remove it or use spacing instead.

## Shapes

No corner radius anywhere, because there are no containers. The only shapes are the outline icons
in the theme toggle (1.5px stroke, round caps) and the employer logos, shown in grayscale.

## Components

### Links

Plain text, no chrome.

- **Style:** Link typography in Slate (Steel in dark), 16px apart at default text size, with targets at least 44 × 44px.
- **Hover:** shifts to Ink (Frost in dark) over 300ms. No underline, icon, or arrow.
- **Focus:** 2px outline, 4px offset, in the primary text color.

### Theme Toggle

A bare icon button at the right of the header.

- **Shape:** 20px outline icon centered in a 44px slot. Moon in light mode, sun in dark.
- **Color:** Slate at rest, Ink on hover (Steel and Frost in dark). Pointer cursor.
- **Focus:** same outline as links.

### Experience Row (signature)

Single-position rows show a logo, company, role, and date.

- **Logo:** grayscale employer mark, about 28px tall, centered in a 48 × 44 slot. The ABS mark is a
  mask filled with the primary text color so it reads on both pages.
- **Text:** company in Title, role in Body (secondary), date in Body (muted), formatted
  `2026 - Present` with a spaced hyphen.
- **States:** none. Rows are not interactive and have no hover surface.

The ABS employer row groups its two positions under one company header. It uses one logo and a short
timeline, as detailed in `specs/SPEC.md` section 5. Dates share a line with each role and align to the
same right edge as the dates in the other rows. Each dot centers on its role text. The group grows
when a role wraps on a narrow viewport.

## Do's and Don'ts

### Do:

- **Do** use Ink/Frost, Slate/Steel, and Ash for page text. Use selection colors only for selected
  text, with Ink/Frost foregrounds.
- **Do** keep the documented spacing at the default text size and 48px single-position rows. Let the ABS group grow
  with wrapped role lines while keeping dates and timeline dots centered with their roles.
- **Do** check both themes at 320, 390, 768, and 1440px for every change.
- **Do** keep logos grayscale and tune brightness per mark so they read at a similar weight.
- **Do** keep the visible focus outline on every interactive element.

### Don't:

- **Don't** use selection blue outside selected text. Don't add gradients, glows, or shadows.
- **Don't** add cards, borders, separators, pills, or background tints.
- **Don't** use Lower Pixel outside the 404 message.
- **Don't** animate the name or add load, scroll, or hover motion beyond 300ms color changes.
- **Don't** add paragraphs, taglines, or helper text to the page.
