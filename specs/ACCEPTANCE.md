# Acceptance criteria

A change is done when every item that applies passes. Expected values live in `SPEC.md`; section
numbers below point there.

## Structure and content

- [ ] Exactly one `h1` (`Ali Bonagdaran`), one `h2` (`Experience`), and five `h3` elements.
- [ ] Exactly three profile links in the link row, in order, with the destinations and tab behavior in
      section 8.
- [ ] The Macquarie Group, ABS, and CommBank logos link to the destinations in section 8, open in
      new tabs, and have accessible names.
- [ ] No `nav`, `footer`, projects, about, skills, education, achievements, or contact section. Nothing
      follows the fifth row.
- [ ] The only images are the five employer logos.
- [ ] Visible text is exactly the list at the end of section 8. The email address is not visible.
- [ ] Dates read `2027 - Present`, `2026 - 2027`, `2025 - 2026`, `2024 - 2025`, `2023 - 2024`, `2019 - 2023`.
- [ ] No reference content in served files. This must return no matches:

```bash
rg -n --glob '!fonts/**' 'Andrew Qu|andrewqu|Chief of Software|Nooks|quuu' src public
```

## Geometry (section 2 to 5)

At 1440, 768, 390, and 320 wide, 1000 tall:

- [ ] Every position and size in the section 2 tables matches.
- [ ] `scrollWidth` equals the viewport width.
- [ ] The header is 48px and the Paper Mono name does not wrap or touch the theme toggle.
- [ ] At the default text size, the link text stays on one line 24px below the header. The Experience
      label starts 48px after that line.
- [ ] Interactive controls have at least a 44 × 44px hit area.
- [ ] With the browser default font size doubled, both pages fit the viewport. Links can wrap and
      experience dates stack when the content column is narrow.
- [ ] 768 and 1440 show full company names and dates in the right column. No phone label is visible.
- [ ] 390 and 320 show the phone labels, with each date right-aligned on the company line and never
      overlapping it. Roles use the full text width.
- [ ] Company names: the ABS group shows `ABS` below 360px and the full name from 360px up. No name
      truncates or wraps (each `h3` is one 24px line with `scrollWidth` equal to `clientWidth`).
- [ ] Hovering a grayscale logo shows its full color. The logo box background does not change. The
      ABS mark turns navy (light) or light blue (dark) on hover, and fades back when the pointer leaves.
      The Macquarie mark is black in light mode and white in dark mode.
- [ ] At 390, 768, and 1440 the ABS row is 112px and the other rows are 48px. At 320
      the ABS row is 132px, Service NSW is 68px, and the other rows are 48px. No text is clipped.
- [ ] ABS geometry matches section 5 at 320, 390, 768, and 1440 in both themes: the header center
      equals the logo center; dot centers equal the logo center x and the role text block's vertical
      center; each date shares its role's vertical center and ends at the same right edge as the other
      dates; connector segments meet through the 16px gap and share the dot center x (0px difference
      in `getBoundingClientRect`).

## Theme and motion (section 7)

- [ ] Background and text colors match the token table in both themes.
- [ ] The toggle shows a moon in light and a sun in dark, and switches to the opposite resolved theme.
- [ ] The choice persists across reloads under the `theme` key. With nothing saved, the OS preference
      applies. No flash on load.
- [ ] Selected text uses the blue background and matching foreground from section 7 in both themes.
- [ ] The selected-text contrast is at least 4.5:1 in both themes.
- [ ] Only the links and the toggle change color on hover. The name is static, selectable text.
- [ ] Reduced motion leaves the page static and fully usable.
- [ ] No hydration mismatch warning in the console.

## Links, assets, and SEO (sections 8 and 9)

- [ ] `/resume.pdf`, `/og.png` (1200 × 630), `/favicon.svg`, `/robots.txt`, `/sitemap.xml`, and all
      five `/logos/*.svg` return 200.
- [ ] The ABS mask and the grayscale logos are legible in both themes.
- [ ] Title, meta description, canonical `https://www.alib.au/`, `og:url`, `og:title`,
      `og:description`, `og:image`, `twitter:card`, and both `theme-color` values are present.
- [ ] The JSON-LD `Person` script is present, invisible, and its `sameAs` lists only LinkedIn and
      GitHub.

## Accessibility (section 10)

- [ ] Main page tab order is toggle, `LinkedIn`, `GitHub`, `Contact`, then the linked employer logos
      in experience order. On the 404 page, the toggle comes before `Back home`. Every focus outline shows.
- [ ] The name has no `aria-label`. The list is labelled by the `Experience` heading.
- [ ] Logo images have empty alt text. Linked logos have accessible names, and each company heading is
      exposed once.
- [ ] Contrast meets WCAG AA. The page is readable and navigable with JavaScript off.

## 404 page (section 11)

- [ ] An unknown URL shows a Paper Mono `404`, a Lower Pixel castle message, and `Back home`.
- [ ] Paper Mono and Lower Pixel are served as local WOFF2 assets. The page makes no third-party font request.
- [ ] It matches the main page in both themes and has no horizontal scroll at the four viewports.

## Build and deployment

- [ ] `corepack pnpm check` passes, including from a clean `pnpm install --frozen-lockfile`.
- [ ] `curl -H "Accept: text/markdown"` on `/` returns markdown with `Content-Type: text/markdown`.
  Without that header, `/` returns HTML. Both responses send `Vary: Accept`.
- [ ] The build has the four routes and the `out/` files in section 12.
- [ ] Hosting config still matches the Deployment section of `README.md`.
- [ ] No em dash in the page, metadata, docs, comments, or specs. This must return no matches:

```bash
rg -n '\x{2014}|&m[d]ash;' README.md AGENTS.md CLAUDE.md GEMINI.md .github specs public src --glob '!specs/reference/**'
```

## Visual review

Compare fresh screenshots, taken after fonts load, with the four captures in `specs/reference/`.
Compare geometry, not pixels: column and padding, header height, name size, vertical gaps, row pitch,
icon size, type hierarchy, date position, and theme surfaces.
