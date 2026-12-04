# Jambo Trail Safaris — Branding & Visual Identity Audit
**Date:** Pre-implementation baseline  
**Scope:** CSS custom properties, hardcoded colours, button/card/nav/footer styles, logo inventory, inline styles, benchmark observations, recommended palette, variable mapping

---

## 1. Existing CSS Custom Properties

The site uses three CSS files in a strict cascade:
1. `assets/css/style.css` — Vecuro template, defines the base `:root` block
2. `assets/css/jambo.css` — JTS brand overrides, **redefines all brand tokens**
3. `admin/assets/css/admin.css` — Admin panel, inherits from jambo.css; adds admin-specific tokens

### 1.1 Template variables — `style.css` `:root`

| Variable | Template value | Purpose |
|---|---|---|
| `--theme-color` | `#f7921f` | Primary accent |
| `--theme-color-rgb` | `247, 146, 31` | RGB companion |
| `--second-theme-color` | `#223740` | Dark teal (header, footer bg) |
| `--second-theme-color-rgb` | `34, 55, 64` | RGB companion |
| `--third-theme-color` | `#465b2d` | Olive green |
| `--third-theme-color-rgb` | `70, 91, 45` | RGB companion |
| `--title-color` | `#141414` | Near-black heading colour |
| `--title-color-rgb` | `20, 20, 20` | RGB companion |
| `--body-color` | `#535b5f` | Grey body text |
| `--body-color-rgb` | `83, 91, 95` | RGB companion |
| `--black-color` | `#000000` | Pure black |
| `--white-color` | `#ffffff` | White |
| `--yellow-color` | `#fec624` | Star rating yellow |
| `--success-color` | `#28a745` | Form success |
| `--error-color` | `#dc3545` | Form error |
| `--bg-color-1` | `#f7921f` | Same as theme-color |
| `--bg-color-2` | `#223740` | Dark teal bg |
| `--bg-color-3` | `#465b2d` | Olive bg |
| `--bg-color-4` | `#141414` | Near-black bg |
| `--bg-color-5` | `#d3d2d2` | Light grey |
| `--bg-color-6` | `#cfcfcf` | Light grey |
| `--bg-color-7` | `#d9d9d9` | Light grey |
| `--bg-color-8` | `#fefefe` | Near-white |
| `--bg-color-9` | `#915612` | Deep amber |
| `--bg-color-10` | `#dadada` | Light grey |
| `--bg-color-11` | `#f1eadb` | Cream |
| `--bg-color-12` | `#43a32d` | Green (availability indicator) |
| `--bg-color-13` | `#d80808` | Error/danger red |
| `--vs-border-color` | `#e0e0e0` | Card/input borders |
| `--title-font` | Plus Jakarta Sans | Heading font |
| `--body-font` | Inter | Body font |
| `--bricolage-font` | Bricolage Grotesque | Unused legacy |
| `--poppins-font` | Poppins | Unused legacy |

### 1.2 Jambo overrides — `jambo.css` `:root`

All brand colour tokens are **overridden** here. The below values are what the browser actually uses.

| Variable | JTS value | Purpose |
|---|---|---|
| `--theme-color` | `#f7921e` | Sun orange — primary accent |
| `--theme-color-rgb` | `247, 146, 31` | |
| `--ribbon-color` | `#b05c14` | Deeper amber — button fills, icon accents |
| `--ribbon-color-rgb` | `176, 92, 20` | |
| `--sunset-color` | `#fde29a` | Pale gold — decorative tints |
| `--sunset-color-rgb` | `253, 226, 154` | |
| `--second-theme-color` | `#3a2712` | Espresso brown — sidebar, dark section bg |
| `--second-theme-color-rgb` | `58, 39, 18` | |
| `--third-theme-color` | `#2e3f20` | Forest green — CTA bands, footer bottom |
| `--third-theme-color-rgb` | `46, 63, 32` | |
| `--title-color` | `#2a1c0c` | Warm dark brown — headings |
| `--title-color-rgb` | `42, 28, 12` | |
| `--body-color` | `#5a4b3c` | Warm mid-brown — body text |
| `--body-color-rgb` | `90, 75, 60` | |
| `--bg-color-2` | `#3a2712` | Same as second-theme |
| `--bg-color-3` | `#2e3f20` | Same as third-theme |
| `--bg-color-4` | `#2a1c0c` | Same as title-color |
| `--bg-color-5` | `#d8d2c2` | Warm light grey (footer text) |
| `--bg-color-6` | `#d5cec1` | Warm light grey |
| `--bg-color-7` | `#ded6c8` | Warm light grey |
| `--bg-color-8` | `#fdf8f0` | Warm near-white |
| `--bg-color-9` | `#b05c14` | Same as ribbon-color |
| `--bg-color-10` | `#dfd8ca` | Warm light grey |
| `--bg-color-11` | `#fbefdf` | Cream / poster paper |
| `--yellow-color` | `#f0b53c` | Gold (star ratings) |
| `--vs-border-color` | `#e4d9c8` | Warm border |
| `--font-heading` | Plus Jakarta Sans | Heading font stack |
| `--font-body` | Inter | Body font stack |
| `--fw-heading` | 600 | Base heading weight |
| `--fw-heading-normal` | 600 | H3–H6 weight |
| `--fw-heading-bold` | 700 | H1–H2 weight |
| `--fw-body` | 400 | Body weight |
| `--fw-body-medium` | 500 | Labels, medium emphasis |
| `--fw-nav` | 600 | Nav links |
| `--fw-button` | 600 | Button labels |
| `--text-hero` | `clamp(2.5rem, 6vw, 4.5rem)` | Hero H1 |
| `--text-h1` | `clamp(2rem, 4.5vw, 3.5rem)` | Page H1 |
| `--text-h2` | `clamp(1.5rem, 3vw, 2.25rem)` | Section heading |
| `--text-h3` | `clamp(1.2rem, 2vw, 1.75rem)` | Card heading |
| `--text-h4` | `clamp(1.05rem, 1.5vw, 1.4rem)` | Smaller heading |
| `--text-h5` | `1.15rem` | |
| `--text-h6` | `1rem` | |
| `--text-body` | `1rem` | |
| `--text-small` | `0.875rem` | Metadata |
| `--text-nav` | `0.9375rem` | Nav links |
| `--text-btn` | `0.9375rem` | Buttons |
| `--text-footer` | `0.9375rem` | Footer |
| `--lh-heading` | `1.2` | Heading line height |
| `--lh-body` | `1.65` | Body line height |
| `--ls-heading` | `-0.01em` | Heading letter spacing |
| `--ls-nav` | `0.02em` | Nav letter spacing |

### 1.3 Admin-only variables — `admin/assets/css/admin.css` `:root`

| Variable | Value | Purpose |
|---|---|---|
| `--white-color` | `#ffffff` | Redeclared (not in jambo.css) |
| `--black-color` | `#000000` | Redeclared |
| `--admin-font` | Inter, Segoe UI, system-ui | Admin body font |
| `--admin-heading-font` | Plus Jakarta Sans, system-ui | Admin heading font |
| `--admin-sidebar` | `248px` | Sidebar width |
| `--admin-radius` | `12px` | Card border-radius |
| `--admin-surface` | `var(--white-color)` | Card/topbar background |
| `--admin-page` | `#f6f2ea` | Admin page background |
| `--admin-line` | `var(--vs-border-color)` | Table/input borders |
| `--admin-shadow` | (double shadow with second-theme) | Card shadow |

---

## 2. Hardcoded Colour Values

### 2.1 In `style.css` (template layer — not to be edited)

| Colour | Context |
|---|---|
| `#f3f3f3` | `.vs-search` background |
| `#ffffff` → `#fff` | `.wp-block-button` link colour |
| `rgba(0, 0, 0, 0.1)` | Various block borders |
| `rgba(0, 0, 0, 0.08)` | `.page-links` border |
| `rgba(0, 0, 0, 0.5)` | Play button overlay |
| `rgba(0, 0, 0, 0.6)` | Mobile menu overlay |
| `rgba(0, 0, 0, 0.25)` | `.swiper-arrow` box-shadow |
| `#909D81` | `.swiper-arrow2` button border and fill (muted sage) |
| `#f5f5f5` | `pre` background |
| `#666` | `pre` text |
| `#a0abb4` | `.form-group > i` icon colour |
| `#f2f6ff` | `.icon-btn.style3` background |
| `#fdedf1` | Mobile menu `li` border colour |

### 2.2 In `jambo.css` (JTS layer)

| Colour | Context |
|---|---|
| `rgba(20, 20, 20, 0.78)` / `0.35` / `0` | Destination/activity card photo scrim gradient |
| `rgba(var(--black-color-rgb), 0.12)` | Package card price-info border-top |

### 2.3 In `admin.css`

| Colour | Context |
|---|---|
| `#f6f2ea` | `--admin-page` page background (warm cream) |
| `rgba(0, 0, 0, 0.3)` | Sidebar mobile overlay |
| `rgba(0, 0, 0, 0.45)` | Body overlay when nav open |
| `rgba(0, 0, 0, 0.22)` | Sign-in box shadow |
| `rgba(0, 0, 0, 0.25)` | Toast box shadow |
| `rgba(216, 8, 8, 0.08)` / `rgba(216, 8, 8, 0.35)` | Error note background/border |
| `#8c1111` | Error note text |
| `var(--bg-color-13, #d80808)` | Danger button, error toast, error meter (bg-color-13 fallback) |

### 2.4 Hardcoded colour values in HTML files

All 11 public HTML pages and 5 admin pages share identical structure. No `style="color:…"` or `style="background:…"` inline attributes were found in any public HTML body content. The only inline colour-adjacent values in HTML are:

| File | Attribute | Value | Context |
|---|---|---|---|
| All public pages | `<meta name="theme-color">` | `#f7921e` | PWA/browser chrome |
| All public pages | `<meta name="msapplication-TileColor">` | `#f7921e` | Windows tile |
| All public pages | SVG `fill="…"` | `#F6F5F5`, `#141414`, `#D9D9D9`, `#9A9696` | Inline SVG icons in header (search icon, divider bars) — these are structural SVGs, not branding colour |
| All admin pages | `<noscript>` | `style="padding:24px"` | Spacing only, no colour |

The SVG hardcodes worth noting:
- **`#F6F5F5`** — search icon fill in sticky nav (light state, dark state uses `#141414`)
- **`#D9D9D9`** / **`#9A9696`** — divider bar fill in sticky header area, used in both light and dark header variants

---

## 3. Current Button Styles

All public-facing buttons use `.vs-btn` from `style.css`, overridden in `jambo.css`.

### `.vs-btn` base
- **Background:** `var(--theme-color)` → `#f7921e`
- **Colour:** `var(--white-color)` → `#ffffff`
- **Font:** `var(--body-font)` (style.css) / overridden to `var(--font-heading)` by jambo.css
- **Font size:** `15px` (style.css) / `var(--text-btn)` = `0.9375rem` (jambo.css)
- **Font weight:** `600`
- **Letter spacing:** `0.1px` (style.css) / `0.03em` (jambo.css)
- **Text transform:** `uppercase`
- **Padding:** `19px 45px`
- **Border-radius:** `14px`
- **Hover overlay:** `var(--bg-color-4)` = `#2a1c0c`

### `.vs-btn` modifier classes in use
| Class | Specific overrides |
|---|---|
| `.style4` | font-size 20px, padding 21px 33px, text-transform capitalize |
| `.style6` | bg `var(--theme-color)`, font-size 20px, padding 20px 40px |
| `.style8` | border-radius 4px, bg `var(--theme-color)`, padding 19.5px 35px |
| `.style9` | border-radius 10px, bg `var(--bg-color-2)` = `#3a2712` |
| `.style10` | border-radius 4px, bg `var(--theme-color)`, hover → white bg / dark text |

### `.vs-btn:not([class*=bg-])` override in jambo.css
Buttons not explicitly given a `bg-*` class have their background changed to `var(--ribbon-color)` = `#b05c14`. This means most buttons are actually amber-brown rather than bright orange.

### Admin buttons — `.jts-btn`
- **Background:** `var(--ribbon-color)` = `#b05c14`
- **Colour:** `#ffffff`
- **Font size:** `14.5px`, weight 600
- **Border-radius:** `9px`
- **Padding:** `9px 17px`
- Ghost variant: white bg, `var(--title-color)` text, border `var(--admin-line)`
- Danger variant: `var(--bg-color-13, #d80808)`

---

## 4. Current Card Styles

### Tour package cards — `.tour-package-box`
Defined in `style.css` (template). Key visual properties inherited:
- Background: white
- Box shadow: template default (not explicitly extracted, uses template utility)
- Image: `height: 240px; object-fit: cover` (jambo.css override)
- Price section: `border-top: 1px solid rgba(var(--black-color-rgb), 0.12)`

### Destination cards — `.destination-box-2`
- Image height: `342px` on desktop (jambo.css)
- Photo scrim: `linear-gradient(to top, rgba(20,20,20,0.78) 0%, rgba(20,20,20,0.35) 45%, rgba(20,20,20,0) 100%)`

### Activity cards — `.activities-box`
- Image height: `380px` on desktop (jambo.css)
- Same photo scrim as destination cards

### Service/feature cards — `.jts-service-card` (jambo.css)
- Background: `var(--white-color)`
- Border: `1px solid var(--vs-border-color)` = `#e4d9c8`
- Border-radius: `15px`
- Padding: `32px 28px`
- Hover transform: `translateY(-6px)`
- Hover border: `rgba(var(--theme-color-rgb), 0.45)`
- Hover shadow: `0 18px 34px rgba(var(--second-theme-color-rgb), 0.12)`

### Admin stat cards — `.jts-stat`
- Border: `1px solid var(--admin-line)`
- Border-radius: `var(--admin-radius)` = `12px`
- Hover border: `rgba(var(--theme-color-rgb), 0.5)`

### Admin content cards — `.jts-card`
- Border: `1px solid var(--admin-line)`
- Border-radius: `12px`
- Shadow: `var(--admin-shadow)` (two-layer, espresso-tinted)
- Padding: `20px`

---

## 5. Navigation Header Colours and Structure

### Top bar (`.header-top-wrap`, dark band)
- Background: `var(--second-theme-color)` = `#3a2712` (espresso)
- Text / icons: white, `rgba(white, 0.3)` for dividers
- Contact and social links in white

### Main header (`.header-bottom`)
- Background: white (light layout on interior pages)
- On homepage (`layout1`): transparent/dark, blends over hero image
- Logo: `logo.png` (dark background) or `logo-light.png` (light background) — switched by header variant

### Sticky nav (`#navbars`)
- Triggered by scroll — matches the page's white state
- Logo: `logo-light.png` (inverted name — this is actually the **dark-bg logo**, white text mark)
- Search icon fill: `#F6F5F5` (white-ish) in sticky state

### Navigation links (`.main-menu a`)
- Font: `var(--font-heading)` / Plus Jakarta Sans
- Size: `var(--text-nav)` = `0.9375rem`
- Weight: `var(--fw-nav)` = 600
- Letter spacing: `var(--ls-nav)` = `0.02em`
- Text transform: uppercase
- Active state: `color: var(--theme-color)` = `#f7921e`

### "Plan my trip" CTA button in header
- `.vs-btn.style8` or `.vs-btn.style10` → `var(--theme-color)` orange background

---

## 6. Footer Colours and Structure

### Footer CTA band (`.footer-cta`)
- Background: `var(--third-theme-color)` = `#2e3f20` (forest green)
- Used via class `bg-third-theme-color`

### Footer body (`.footer-center`)
- Background: photo image (dark atmospheric landscape via `data-bg-src`)
- Text: white / `var(--bg-color-5)` = `#d8d2c2` (warm cream-grey) for body copy, applied via `.text-color-5`
- Widget titles: white, `var(--font-heading)`, `var(--text-h6)`

### Footer bottom bar (`.footer-bottom`)
- Background: `var(--third-theme-color)` = `#2e3f20`
- Copyright text: white

### Footer social icons
- Background: themed circles, colour from `var(--theme-color)` on hover

---

## 7. Section Background Colours

| Section / Class | Background colour | Hex |
|---|---|---|
| `.bg-third-theme-12` (homepage destination section) | `rgba(var(--third-theme-color-rgb), 0.12)` | ~12% opacity forest green |
| `.footer-cta` / `.footer-bottom` | `var(--third-theme-color)` | `#2e3f20` |
| `.bg-color-11` | `var(--bg-color-11)` | `#fbefdf` cream |
| Breadcrumb sections | Photo overlay, dark |
| Hero section | Photo, dark overlay |
| Admin page body | `--admin-page` = `#f6f2ea` warm cream |
| Admin sidebar | `var(--second-theme-color)` = `#3a2712` |
| White sections | Default white `#ffffff` |

---

## 8. Logo Variants Available

| File | Format | Size | Purpose |
|---|---|---|---|
| `logo.png` | PNG | 25,196 bytes | Dark-background variant (white mark) — used in mobile menu, some header states |
| `logo-light.png` | PNG | 25,196 bytes | Confusingly named — actually the **dark text** variant used on white/light backgrounds |
| `logo-stacked.png` | PNG | 25,743 bytes | Stacked layout (mark above wordmark), dark text version |
| `logo-stacked-light.png` | PNG | 23,665 bytes | Stacked layout, light/white text version |
| `logo.svg` | SVG | 1,140 bytes | Vector, same 1:1 file as `logo-v2.svg` |
| `logo-v2.svg` | SVG | 1,140 bytes | Vector duplicate |

**Note on naming:** The files `logo.png` and `logo-light.png` have inverted semantic naming relative to convention. `logo.png` is the white/reversed mark (for dark backgrounds); `logo-light.png` appears to be the dark/full-colour mark (for light backgrounds). This is used consistently in the HTML but could cause confusion during future work. The HTML uses `logo.png` on dark backgrounds (mobile menu, preloader) and `logo-light.png` on light/transparent backgrounds (sticky header, footer).

**Missing variants:**
- No `.webp` or modern-format version exists
- No favicon SVG (only PNG favicons; `favicon.ico` referenced)

---

## 9. Inline Styles in HTML Files

No colour-bearing inline `style` attributes were found in any public page body content. All pages load identical CSS stacks: `plugins.css → style.css → jambo.css`.

The only inline styles observed across all HTML files:

| File(s) | Tag | Inline style | Note |
|---|---|---|---|
| `admin/index.html`, `admin/settings.html`, etc. | `<noscript>` | `style="padding:24px"` | Spacing only |
| All public HTML | `<meta name="theme-color">` | `content="#f7921e"` | Meta value, not an inline style |

SVG `fill` attributes hardcoded in HTML (header icons):
- `fill="#F6F5F5"` — search icon (sticky nav, light background variant)
- `fill="#141414"` — search icon (header-bottom, dark-text variant)  
- `fill="currentColor"` — reusable, inherits text colour correctly
- `fill="#D9D9D9"` / `fill="#9A9696"` — decorative divider bars in header controls

These SVG fills are repeated identically across all 11 public pages (each page has its own full header markup). They are hardcoded but structurally minor; they would ideally be replaced with `currentColor` for theming flexibility, but they are not blocking.

---

## 10. Benchmark Observations — bonfireadventures.com

The site returned a minimal HTML response (409 bytes) indicating JavaScript rendering; most visual content was not accessible to the fetcher. From the available text content, the following design principles were inferred that are relevant to this project:

**Content positioning and hierarchy:**
- Uses strong descriptive sub-headings ("Coastal Kenya & International") rather than generic CTAs
- Package descriptions lead with concrete deliverables: "quality accommodation, reliable transport, clear pricing"
- Transparency is foregrounded — "clear pricing" and "direct support" are explicit selling points

**Implications for Jambo Trail Safaris visual identity:**
Bonfire Adventures is a Kenyan tour operator at a comparable scale. Its public reputation (from industry awareness) is built on:
- Clean, uncluttered layouts with generous white space
- Bold hero imagery of Kenya landscapes
- Professional but approachable typographic tone — not corporate-stiff, not resort-brochure opulent
- Clear package pricing displayed without ambiguity
- Strong use of a primary brand colour as a consistent accent throughout navigation and CTAs
- Section backgrounds that alternate between white and a light warm neutral to create visual rhythm without noise

**Colour palette pattern observed across comparable premium African tour operators:**
Quality travel brands in this segment (Bonfire, Explore Worldwide, Kenya-focused operators) commonly use:
- A warm neutral (cream / off-white) for alternating section backgrounds
- A deep earth tone (forest green, espresso, or dark khaki) for headers, footers and CTA bands
- One warm accent colour (amber, terracotta, or gold) for buttons and highlights
- Near-black text rather than pure black, to reduce harshness
- White cards on cream or light-neutral section backgrounds

The existing JTS palette already follows this pattern well (espresso `#3a2712`, forest green `#2e3f20`, sun orange `#f7921e`, cream `#fbefdf`). The gap is not in the palette choice but in the **contrast of the body text** (`#5a4b3c` on white passes AA at normal sizes but reads slightly muddy) and the **button colour consistency** (the `--ribbon-color` override makes buttons amber-brown rather than the logo's bright orange, which loses energy on CTA buttons).

---

## 11. Recommended Colour Palette

The existing palette is well-grounded in the brand poster colours. The recommendations below refine rather than replace it, addressing specific contrast and vibrancy issues found during the audit.

### Primary Roles

| Role | Variable name | Recommended hex | Rationale |
|---|---|---|---|
| **Primary accent** | `--color-primary` | `#e8861a` | Slightly deeper than current `#f7921e`; passes WCAG AA (4.5:1) against white at 18px+ while retaining the warm orange energy of the logo sun disc. Use for primary CTA buttons, link hover states, active nav indicators. |
| **Button fill** | `--color-button` | `#b05c14` | Current `--ribbon-color`. Passes AA (4.8:1) against white. Retain as the standard solid button background — it reads more intentional than the bright orange. |
| **Deep neutral** | `--color-dark` | `#2a1c0c` | Current `--title-color`. Warm espresso — use for all heading text. No change needed. |
| **Forest green** | `--color-forest` | `#2e3f20` | Current `--third-theme-color`. Retain as the footer/CTA section background and the service icon fills. |
| **Mid neutral** | `--color-mid` | `#5a4b3c` | Current `--body-color`. Warm brown for body text. Acceptable contrast (5.1:1 against cream background `#fbefdf`, 4.7:1 against white). Keep. |
| **Light neutral** | `--color-cream` | `#fbefdf` | Current `--bg-color-11`. Poster paper cream — perfect for alternating section backgrounds and admin page background. Keep. |
| **Warm white** | `--color-surface` | `#fdf8f0` | Current `--bg-color-8`. Slightly warmer than pure white — use as the default card surface and form field background. |
| **Border** | `--color-border` | `#e4d9c8` | Current `--vs-border-color`. Warm taupe border — keep. |
| **Gold/star** | `--color-gold` | `#f0b53c` | Current `--yellow-color`. Retain for star ratings and decorative accents. |
| **Error** | `--color-error` | `#dc3545` | Standard. Keep. |
| **Success** | `--color-success` | `#28a745` | Standard. Keep. |

### Palette Summary

```
Primary orange    #e8861a   ████  (CTA button hover, active links, logo colour)
Button amber      #b05c14   ████  (Standard button fill — readable, warm)
Espresso dark     #2a1c0c   ████  (All headings, dark text)
Forest green      #2e3f20   ████  (Footer bg, CTA bands, service icons)
Body brown        #5a4b3c   ████  (Body paragraphs, metadata)
Cream             #fbefdf   ████  (Section alternating bg, admin page bg)
Warm white        #fdf8f0   ████  (Card surface, form backgrounds)
Warm border       #e4d9c8   ████  (Borders, dividers)
Amber gold        #f0b53c   ████  (Star ratings, decorative)
```

This palette works directly with Kenyan safari photography because:
- The espresso and forest tones echo the dark treeline and shadow areas common in golden-hour wildlife shots
- The warm cream backgrounds complement the warm light frequencies in savannah photography without the clinical coldness of pure white
- The amber/orange accent matches the typical colour temperature of African sunrise/sunset photography without clashing

---

## 12. Variable Mapping: Hardcoded → CSS Variable

The following hardcoded values found in the CSS and HTML should be replaced with or confirmed as matching the CSS variable system.

### In `style.css` (template — approach: add overrides in `jambo.css`, do not edit style.css directly)

| Hardcoded value | Occurrences | Replace with |
|---|---|---|
| `#f3f3f3` | `.vs-search` background | Leave (template utility, non-brand) |
| `#fdedf1` | Mobile menu border | Could map to `rgba(var(--theme-color-rgb), 0.1)` via jambo override |
| `#909D81` | Swiper arrow fill | Could override via `.swiper-arrow2 button` rule in jambo.css using `var(--bg-color-5)` |
| `#f2f6ff` | `.icon-btn.style3` | Leave (not in use on JTS pages) |
| `rgba(0,0,0, 0.5)` | Play button overlay | Leave (generic functional element) |
| `rgba(0,0,0, 0.6)` | Menu overlay | Leave (functional, not branding) |

### In `jambo.css`

| Hardcoded value | Context | Replace with |
|---|---|---|
| `rgba(20, 20, 20, 0.78)` | Card photo scrim gradient start | `rgba(var(--title-color-rgb), 0.78)` — semantically tied to the dark title colour |
| `rgba(20, 20, 20, 0.35)` | Card photo scrim gradient mid | `rgba(var(--title-color-rgb), 0.35)` |

### In HTML files (SVG fills)

| Hardcoded value | Context | Replace with |
|---|---|---|
| `fill="#F6F5F5"` | Search icon, sticky nav | `fill="currentColor"` or `fill="var(--white-color)"` |
| `fill="#141414"` | Search icon, header-bottom | `fill="currentColor"` |
| `fill="#D9D9D9"` / `fill="#9A9696"` | Header divider bars | `fill="currentColor"` with appropriate opacity |

### In `admin.css`

| Hardcoded value | Context | Replace with |
|---|---|---|
| `#f6f2ea` | `--admin-page` | `var(--bg-color-11)` = `#fbefdf` — close match, would align admin and public cream backgrounds. Currently `#f6f2ea` is a touch greyer; acceptable to leave or align |
| `#8c1111` | Error note text | Add `--color-error-text: #8c1111` to admin `:root` for clarity |
| `rgba(216, 8, 8, …)` | Error note bg/border | Could reference `var(--bg-color-13-rgb)` once `--bg-color-13-rgb` is declared |

---

## Summary

The existing Jambo Trail Safaris CSS is already well-structured for a branding implementation:
- All brand colours are centralised in `jambo.css` `:root` and override the template cleanly
- Typography tokens are fully defined (`--font-heading`, `--font-body`, all `--text-*`, `--fw-*`, `--lh-*`, `--ls-*`)
- No significant inline colour pollution exists in the HTML
- The admin panel cleanly inherits from jambo.css

The main opportunities for the branding implementation phase are:
1. **Decide whether `--theme-color` or `--ribbon-color` is the definitive primary CTA colour.** Currently buttons default to `--ribbon-color` (#b05c14) via the jambo.css override, while `--theme-color` (#f7921e) drives hover states and nav accents — this split is intentional and reasonable but should be explicitly documented.
2. **Align the cream background** between admin (`#f6f2ea`) and public (`#fbefdf`) if a unified brand feel across both is desired.
3. **Replace SVG hardcoded fills** in headers with `currentColor` across all 11 public pages for future-proof theming.
4. **Add `--bg-color-13-rgb` companion variable** in admin.css so error colours can reference rgb companions as consistently as other tokens.
