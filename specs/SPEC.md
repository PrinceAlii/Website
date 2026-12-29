# Site specification

Design, content, and implementation contract for `https://www.alib.au`. The hard rules are in
`AGENTS.md`. The checks for done are in `ACCEPTANCE.md`. All measurements are CSS pixels at device
scale 1.

## 1. Reference captures

Captured from [andrewqu.com](https://www.andrewqu.com/) on 16 November 2026 with Chromium via
Playwright on Windows. The files in `specs/reference/` contain Andrew Qu's personal content. They are
design evidence only and are not deployed.

| File | Viewport | Theme |
| --- | --- | --- |
| `andrew-desktop-1440-light.png` | 1440 × 1000 | light |
| `andrew-desktop-1440-dark.png` | 1440 × 1000 | dark |
| `andrew-mobile-390-light.png` | 390 × 1000 | light |
| `andrew-mobile-390-dark.png` | 390 × 1000 | dark |

`reference/measurements/*.json` holds the raw browser measurements for each capture: bounding boxes,
computed fonts, colors, spacing, and flex properties for the header, name, toggle, links, heading, and
each experience row. The reference name animation was stubbed out so the captures show the rest
state. Captures are 1000px tall because of `min-h-screen`.

Deliberate differences from the reference:

- Ali's longer name uses fluid type sizing (section 3) and phones use short company labels (section 5).
  The reference uses a fixed 48px name.
- The homepage link text starts 24px below the header at the default text size.
- The reference always shows a moon icon. This site shows a sun in dark mode.
- The reference name flip animation is not used. The name is static.
- Ali has five experience rows. The ABS row holds two positions (section 5). This must not change the
  layout.

## 2. Layout

```
96px top padding
Ali Bonagdaran                          moon/sun    header, 48px
12px
LinkedIn  GitHub  Contact                           link targets, 44px
36px
EXPERIENCE                                          label, 20px
24px
[logo]  Macquarie Group                   2027 - Present
        Cloud Engineer
24px
[logo]  ABS                                        ABS header, 44px
12px
        ●  Role                         2026 - 2027  position, 20px
16px
        ●  Role                            2025 - 2026  position, 20px
24px
... three more rows, then the page ends
```

- Centered `main`, `max-width: 672px` (`max-w-2xl`), padding `96px 32px` at `sm` (640px) and up,
  `96px 24px` below.
- Do not vertically center the page or add filler. The page is much shorter than the viewport.
- No tablet or mobile navigation, hamburger, or layout switcher.

1440px viewport (`main` at `x=384`, content `x=416`, 608px wide):

| Element | x | y | width | height |
| --- | ---: | ---: | ---: | ---: |
| Header | 416 | 96 | 608 | 48 |
| Name | 416 | 96 | 390.44 | 48 |
| Link row | 416 | 156 | 608 | 44 |
| `EXPERIENCE` | 416 | 236 | 608 | 20 |
| Rows 1 to 5 | 416 | 280, 352, 488, 560, 632 | 608 | 48, 112, 48, 48, 48 |
| Single-position text block (rows 1, 3 to 5) | 480 | row top + 2 | - | - |
| ABS logo center | 440 | 374 | - | - |
| ABS dot centers | 440 | 418 and 454 | - | - |
| ABS dates | right edge 1024 | center y 418 and 454 | - | 20 each |

ABS row (row 2) is 112px when both roles fit on one line: a 44px header, 12px, then two 20px
positions with 16px between them. The group grows when a role wraps on a narrow viewport. Logo center
and company center line up, and each dot centers on its role text block (see section 5).

| Link | x | width |
| --- | ---: | ---: |
| LinkedIn | 416 | 56.9 |
| GitHub | 488.9 | 45.97 |
| Contact | 550.87 | 53.8 |

768px: same as desktop inside the 672px column. Name 48px, 390.44px wide.

390px viewport (content `x=24`, 342px wide):

| Element | x | y | width | height |
| --- | ---: | ---: | ---: | ---: |
| Header | 24 | 96 | 342 | 48 |
| Name | 24 | 104.39 | 253.78 | 31.20 |
| Link row | 24 | 156 | 342 | 44 |
| `EXPERIENCE` | 24 | 236 | 342 | 20 |
| Rows 1 to 5 | 24 | 280, 352, 488, 560, 632 | 342 | 48, 112, 48, 48, 48 |
| ABS header (row 2) | 24 | 352 | 342 | 44 |
| ABS logo (row 2) | 24 | 352 (center y 374) | 48 | 44 |
| ABS dots (row 2) | center x 48 | 418 and 454 | 8 | 8 each |
| ABS role text area (row 2) | 88 | 408 and 444 | 278 | 20 and 20 |
| ABS dates (row 2) | right edge 366 | center y 418 and 454 | - | 20 each |
| Logo slot (rows 1, 3 to 5) | 24 | row top + 2 | 48 | 44 |
| Text block (rows 1, 3 to 5) | 88 | row top + 2 | 278 | - |

320px viewport (content `x=24`, 272px wide):

| Element | x | y | width | height |
| --- | ---: | ---: | ---: | ---: |
| Header | 24 | 96 | 272 | 48 |
| Name | 24 | 107.20 | 208.23 | 25.59 |
| Link row | 24 | 156 | 272 | 44 |
| `EXPERIENCE` | 24 | 236 | 272 | 20 |
| Rows 1 to 5 | 24 | 280, 352, 508, 580, 672 | 272 | 48, 132, 48, 68, 48 |
| Text block | 88 | row top + 2 | 208 | - |
| ABS positions (row 2) | 88 | 408 and 464 | 208 | 40 and 20 |
| ABS dots (row 2) | center x 48 | 428 and 474 | 8 | 8 each |
| ABS dates (row 2) | right edge 296 | center y 428 and 474 | - | 20 each |

`document.documentElement.scrollWidth` equals the viewport width at 320, 390, 768, and 1440.
The tables assume a 16px browser font default. Below a 17rem-wide content column, the name can
wrap and experience dates sit below their roles. The link row wraps as needed.

## 3. Header

- Flex, `align-items: center`, `justify-content: space-between`, minimum height 48px, and 12px to the
  link hit area. At the default text size, the header is 48px and link text starts 24px below it.
- Name: Paper Mono, weight 400, `line-height: 1`, `tracking-tight` (-0.025em), and
  `min(8vw, 3rem)`. That gives 48px at 768 and up, 31.2px at 390, and 25.6px at 320. It stays on one
  line with at least 8px between the name and the toggle. No `aria-label`, hover state, or animation.
- Theme toggle: one 44 × 44px button with a centered 20 × 20px icon, vertically centered,
  `aria-label="Toggle theme"`, pointer cursor. Moon outline (`stroke-width: 1.5`) in light mode, sun
  outline in dark mode.

## 4. Links and label

- Link row: flex, `flex-wrap: wrap` as a safety net only, 16px column gap, 8px row gap, and 36px below the hit areas.
  The three links fit on one line at every supported width at the default text size.
- Each link has a hit area of at least 44 × 44px. Links: Geist Sans 14px/20px, weight 600, secondary text color, primary on hover. No separators,
  icons, arrows, underlines, pills, or button chrome.
- `Experience` label: the only `h2`, rendered uppercase by CSS. Geist Sans 14px/20px, weight 500,
  `tracking-wider` (0.7px), muted color in both themes, margin-bottom 24px. The list uses
  `aria-labelledby` to point at it.

## 5. Experience rows

- `ul` with 24px gaps (`space-y-6`). Each `li` is flex, `align-items: flex-start`, 16px gap, 2px
  vertical padding so the 44px logo slot and the 44px text block share a center line.
- Logo slot: 48 × 44, `flex-shrink: 0`, contents centered.
- Company (`h3`): 16px/24px, weight 500, primary color.
- Role: 14px/20px, weight 400, secondary color.
- Date: 14px/20px, weight 400, muted color.
- No border, separator, card background, or hover surface.

At `sm` and up: full company names. The date is right-aligned in its own column
(`justify-content: space-between`), vertically centered against the two-line company and role block.

Below `sm`:

- Company and date share one line, date at the right with at least 8px gap, vertically centered on
  the company line (2px below its top). The role spans the full text width below.
- Company labels are `ABS`, `CommBank`, `Service NSW`, `McDonald's` (`shortCompany`, falling
  back to the full name). CSS shows only one of the two labels at a time, so screen readers get one
  name.
- Full names show whenever they fit on one line. They never truncate or wrap. Where a full name does
  not fit, the short label is used:
  - Single-position rows: the full name shows from `sm` (640px) up. Below `sm` the company shares its
    line with the date. `Commonwealth Bank of Australia` (about 250px at 16px) does not fit beside
    a date on a phone, so it shows `CommBank` there. `Service NSW` and `McDonald's` are the same full
    and short names.
  - The ABS group: the full name shows from 360px up. `Australian Bureau of Statistics` is about
    228px at 16px, and the text column is 112px narrower than the viewport, so it fits from about
    340px. 360px is the threshold used so there is a margin. Below 360px it shows `ABS`.
- Rows are 48px at 390. At 320 only the Service NSW row grows to 68px. Never force a fixed row height
  that clips a wrapped role.

Employers with several positions (ABS) use a grouped timeline. This is the chosen layout, replacing the
earlier experiments:

- A header row, 44px tall, flex with `align-items: center`: the logo slot (48 × 44) and the company
  `h3` (24px line). The logo and the company line share one center line (y = 22 from the header top).
- 12px below the header, then a timeline `ol`. Positions are 16px apart. Each role and date share a
  centered line; the role can wrap, while the date stays on one line at the right edge shared by the
  dates in the other rows. Position text starts at x = 64 (48px logo slot + 16px gap), the same as
  the company name.
- One dot per position: 8px circle, centered on the logo's center line (x = 24 in the logo slot) and
  on the vertical center of the role's line box. This keeps the dot centered on the job title when
  the title wraps.
- A 2px line joins the dot centers on the same x. Its segments meet in the middle of the 16px gap and
  adapt to the height of wrapped role text. The last position has no line below it.
- Role: 14px/20px, weight 500, primary color. Date: 14px/20px, weight 400, muted color. No location,
  duration, or skills.
- Below 360px the header shows the `shortCompany` label (`ABS`). From 360px up it shows the full name.
- At 390px and up, both roles fit on one line and the group is 112px tall. At 320px the first role
  wraps to two lines and the group is 132px tall. The next row starts 24px below the group.

## 6. Logos

| File | Source | Treatment |
| --- | --- | --- |
| `public/logos/macquarie.svg` | [Official Macquarie logo](https://www.macquarie.com/assets/macq/site-wide-assets/common-icons/macquarie-logo.svg), emblem extracted 22 December 2026 | 28px mask, black in light mode and white in dark mode. |
| `public/logos/abs.svg` | Official inline SVG from https://www.abs.gov.au/ | White artwork on transparent. Used as a CSS mask, 36 × 32, filled with the primary text color. |
| `public/logos/commbank.svg` | https://www.commbank.com.au/content/dam/commbank/commBank-logo.svg, unchanged | Grayscale, about 28px tall, `brightness-90` in light mode so both tones show. |
| `public/logos/service-nsw.svg` | https://www.service.nsw.gov.au/themes/snsw_theme/images/servicensw-logo.svg, circular symbol extracted without the wordmark | Grayscale, about 28px tall. |
| `public/logos/mcdonalds.svg` | https://commons.wikimedia.org/wiki/File:McDonald%27s_Golden_Arches.svg, unchanged | Grayscale, 28px tall, natural aspect ratio, `brightness-75` in light mode. |

Hover: each grayscale logo shows its full color while the pointer is over it, using
`hover:grayscale-0 hover:brightness-100` inside `(hover: hover)`, with a 300ms transition. Only the
filter changes. The logo box and its background stay the same. The ABS mark rests gray and turns navy
(light) or light blue (dark) on hover, with the same 300ms transition. The Macquarie mark stays black
in light mode and white in dark mode.

The Macquarie Group, ABS, and CommBank logo marks link to their employer websites. They open in a new
tab, include an accessible name, and have a 44 × 44px focus target. Other employer marks are not
links.

Logos use `alt=""` because the company name sits next to them. They remain trademarks of their
owners, identify employers only, and do not imply endorsement.

## 7. Color, theme, and motion

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#ffffff` | `#000000` |
| Primary text, focus outline, link and toggle hover | `#101828` | `#f3f4f6` |
| Secondary text (roles, links, toggle) | `#4a5565` | `#99a1af` |
| Muted text (dates, label) | `#6a7282` | `#707786` |
| Text selection background | `#bfdbfe` | `#365f8b` |
| Text selection foreground | `#101828` | `#f3f4f6` |

- The gray palette is overridden in the Tailwind `@theme` in `src/app/globals.css`. No gradients,
  glows, or shadows. Blue is reserved for text selection.
- Selected-text contrast is 12.49:1 in light mode and 6.03:1 in dark mode.
- `next-themes` `ThemeProvider` in `src/app/layout.tsx`: `attribute="class"` (`.dark` on `<html>`),
  `storageKey="theme"`, and the library's system default. The OS preference applies until the visitor picks a theme. The toggle switches
  to the opposite of the resolved theme, reading the `dark` class before hydration. Do not use
  `localStorage` directly or default to a fixed theme.
- Background, text, link, and toggle colors transition over 300ms. That and the theme switch are the
  only motion. No name animation, load or scroll effects, route transitions, smooth scrolling, or
  animated backgrounds.
- Focus: `:focus-visible` shows a 2px outline with 4px offset in the primary text color. Never remove
  it.
- `prefers-reduced-motion: reduce` sets animations and transitions to 0.01ms. Nothing depends on
  motion.

## 8. Content

| Field | Value | Where it appears |
| --- | --- | --- |
| Name | Ali Bonagdaran | Header `h1`, title |
| Role | Cloud Engineer, Macquarie Group | First row, JSON-LD |
| Location | Sydney, NSW | Data only |
| Email | `alibonagdaran@gmail.com` | Only the `Contact` href |
| Site URL | `https://www.alib.au` | Metadata, sitemap, JSON-LD |
| Description | Cloud Engineer at Macquarie Group. Sydney-based, focused on cloud platforms and developer tooling. | Meta description only |

| Label | Destination | Opens |
| --- | --- | --- |
| LinkedIn | `https://www.linkedin.com/in/alibonagdaran/` | New tab |
| GitHub | `https://github.com/PrinceAlii` | New tab |
| Contact | `mailto:alibonagdaran@gmail.com` | Same tab |

| Employer logo | Destination | Opens |
| --- | --- | --- |
| Macquarie Group | `https://www.macquarie.com` | New tab |
| ABS | `https://www.abs.gov.au` | New tab |
| CommBank | `https://www.cba.com.au` | New tab |

New-tab links use `target="_blank"` and `rel="noopener noreferrer"`. `Contact` has neither.

| # | Company | Phone label | Role | Dates | Display | Logo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Macquarie Group | Macquarie | Cloud Engineer | 2027-01 to Present | 2027 - Present | `macquarie` |
| 2 | Australian Bureau of Statistics | ABS | Graduate DevOps Engineer; Cadet, DevOps | 2026-02 to 2027-01; 2025-03 to 2026-02 | 2026 - 2027; 2025 - 2026 | `abs` |
| 3 | Commonwealth Bank of Australia | CommBank | Business Banking Associate | 2024-11 to 2025-06 | 2024 - 2025 | `commbank` |
| 4 | Service NSW | Service NSW | Customer & Digital Service Representative | 2023-03 to 2024-11 | 2023 - 2024 | `service-nsw` |
| 5 | McDonald's | McDonald's | Crew Member | 2019-08 to 2023-03 | 2019 - 2023 | `mcdonalds` |

Each row shows company, role, and date only. The ABS row is the grouped timeline in section 5. Locations, highlights, and skills stay in the data.

Data that is not rendered:

- `src/data/education.ts`: UTS Bachelor of Information Technology, 2023 - 2025, WAM 82.58, GPA 6.21,
  Distinction, Enterprise Systems Development major, Networking and Cybersecurity sub-major.
- `src/data/skills.ts`: operating systems, languages, cloud and DevOps, containers, tooling, home lab.
- `src/data/achievements.ts`: 2nd in NSW IPT (2022 HSC) and an in-progress AWS certification.

The complete visible text of the main page is the name, the three link labels, `Experience`, and the
five company labels, six role titles, and date ranges.

## 9. Metadata and assets

- `metadataBase` and site URL `https://www.alib.au`. Title `Ali Bonagdaran`. Description from
  `profile.description`. Canonical `/`. Locale `en_AU`.
- Open Graph: title, description, URL, site name, `/og.png` (1200 × 630, made from Ali's name and
  role, footer reads `alib.au`). Twitter card `summary_large_image` with the same image.
- Icon `/favicon.svg`, a custom "A" mark. `themeColor` white in light and black in dark.
  `colorScheme: light dark`.
- JSON-LD `Person` in `src/app/layout.tsx`: `name`, `url`, `jobTitle`, `worksFor`, and `sameAs` with
  only the LinkedIn and GitHub URLs. `<` is escaped. Not visible on the page.
- `src/app/sitemap.ts` is `force-static` (required by static export) and lists
  `https://www.alib.au/`. `public/robots.txt` allows all and contains
  `Sitemap: https://www.alib.au/sitemap.xml`.
- `public/resume.pdf` is Ali's real resume. It is still published at `/resume.pdf` but is not linked
  from the page. Keep it current.
- No metadata may mention the reference site or its author.

Geist is from [vercel/geist-font](https://github.com/vercel/geist-font), vendored in
`src/fonts/` under the SIL Open Font License 1.1 (`OFL.txt`, `AUTHORS.txt`). The shipped Geist file is subset to Basic Latin, Latin-1, and common
punctuation (70KB to 25KB, weight axis kept) with `pyftsubset`. Lower Pixel Regular is
by IbraCreative, from [1001Fonts](https://www.1001fonts.com/lower-pixel-font.html), under the
[1001Fonts Free For Personal Use License](https://www.1001fonts.com/licenses/ffp.html). That license
allows font format conversion and web embedding for personal use. The full 210-glyph font is
converted from OTF to WOFF2 without subsetting or other changes. It is for this personal,
noncommercial site only. All fonts use `next/font/local`, so clients download them from the site.

| File | Variable | Use |
| --- | --- | --- |
| `Geist-Variable.woff2` | `--font-geist-sans` | Body, labels, and links |
| `LowerPixel-Regular.woff2` | `--font-lower-pixel` | 404 message, weight 400 |
| `PaperMono-Variable.woff2` | `--font-paper-mono` | Name, weight 400, and 404 numeral, weight 600 |

[Paper Mono v1.0](https://github.com/paper-design/paper-mono/releases) uses the original variable
WOFF2 under the SIL Open Font License 1.1 (`src/fonts/OFL-PaperMono.txt`). Only the 404 page
uses Lower Pixel, so it is not preloaded.

## 10. Accessibility

- One `h1`, one `h2`, one `h3` per experience. The experience list is a real `ul`.
- Main page tab order: theme toggle, `LinkedIn`, `GitHub`, `Contact`. On the 404 page, the toggle
  comes before `Back home`.
- Text contrast meets WCAG AA at the grays above. Selected text uses the background and foreground
  colors in section 7.
- The page works without JavaScript. Only the theme toggle needs it.

## 11. 404 page

`src/app/not-found.tsx` is a server component using the same column, padding, and colors as the
main page, in both themes. From top to bottom:

- A 48px header with the shared theme toggle aligned right, followed by 64px of space.
- `404` as the `h1`, in Paper Mono Semibold (section 9), `min(38vw, 12rem)` (192px on
  desktop, about 122px at 320), `line-height: 1`, tight tracking, primary text color.
- `I’m sorry, that page is in another castle!` sits 24px below in Lower Pixel 16px/24px, secondary
  color. It stays on one line from 390px up and wraps to two lines at 320px.
- 16px below: the `Back home` link to `/`, with the same minimum target size as the profile links.

No link row, images, or animation. The toggle uses the same theme setting and behavior as the main
page. It builds to `/_not-found` and is served as `out/404.html`.

## 12. Build output

The build has four static routes: `/`, `/_not-found`, `/sitemap.xml`, and `/index.md`. `next.config.ts` sets
`output: "export"`, `images: { unoptimized: true }`, and `trailingSlash: true`. After a build, `out/`
contains `index.html`, `index.md`, `404.html`, `sitemap.xml`, `resume.pdf`, `og.png`, `robots.txt`, `_headers`,
and `_next/`.
