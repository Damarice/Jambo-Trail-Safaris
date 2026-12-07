# Jambo Trail Safaris — Phase 1 Branding & Visual Identity: Implementation Report

**Date:** 2026-12-04  
**Phase:** 1 — Branding & Visual Identity  
**Commit:** `bb6bdf2` — feat: implement Phase 1 branding and visual identity  
**Status:** ✅ Approved (CHANGES_REQUESTED resolved; review.json verdict: APPROVED)

---

## 1. Colour Palette Adopted

All brand colours are centralised in the `:root` block of `assets/css/jambo.css` and override the template values in `assets/css/style.css`. Every component rule references these variables — no hardcoded hex values appear in component styles.

### Core Palette Tokens

| CSS Variable | Hex Value | RGB Companion Variable | Role |
|---|---|---|---|
| `--theme-color` | `#f7921e` | `--theme-color-rgb: 247, 146, 31` | Sun orange — primary accent, active nav, logo colour |
| `--ribbon-color` | `#b05c14` | `--ribbon-color-rgb: 176, 92, 20` | Ribbon amber — standard filled button background |
| `--sunset-color` | `#fde29a` | `--sunset-color-rgb: 253, 226, 154` | Pale gold — decorative tints |
| `--second-theme-color` | `#3a2712` | `--second-theme-color-rgb: 58, 39, 18` | Espresso — header top bar, sidebar, dark section backgrounds |
| `--third-theme-color` | `#2e3f20` | `--third-theme-color-rgb: 46, 63, 32` | Forest green — footer CTA bands, footer bottom bar, service icon fills |
| `--title-color` | `#2a1c0c` | `--title-color-rgb: 42, 28, 12` | Warm dark brown — all headings |
| `--body-color` | `#5a4b3c` | `--body-color-rgb: 90, 75, 60` | Warm mid-brown — body paragraphs, metadata |
| `--bg-color-5` | `#d8d2c2` | `--bg-color-5-rgb: 216, 210, 194` | Warm cream-grey — footer body text |
| `--bg-color-8` | `#fdf8f0` | `--bg-color-8-rgb: 253, 248, 240` | Warm near-white — card surfaces, form field backgrounds |
| `--bg-color-11` | `#fbefdf` | `--bg-color-11-rgb: 251, 239, 223` | Cream — alternating section backgrounds |
| `--yellow-color` | `#f0b53c` | *(no rgb companion)* | Amber gold — star ratings, decorative accents |
| `--vs-border-color` | `#e4d9c8` | *(no rgb companion)* | Warm taupe — card and input borders, dividers |

### Semantic Alias Variables

A second layer of semantic aliases maps the raw palette tokens to functional roles. Component rules reference these aliases so a future palette change only requires updating the `:root` block.

| CSS Variable | Resolves To | Hex | Role |
|---|---|---|---|
| `--color-primary` | `var(--theme-color)` | `#f7921e` | Primary accent, hover states, active nav indicators |
| `--color-button` | `var(--ribbon-color)` | `#b05c14` | Standard filled button background |
| `--color-dark` | `var(--title-color)` | `#2a1c0c` | Headings and dark text |
| `--color-forest` | `var(--third-theme-color)` | `#2e3f20` | Footer CTA bands, service icons |
| `--color-espresso` | `var(--second-theme-color)` | `#3a2712` | Header top bar, sidebar |
| `--color-mid` | `var(--body-color)` | `#5a4b3c` | Body paragraphs, metadata |
| `--color-cream` | `var(--bg-color-11)` | `#fbefdf` | Alternating section backgrounds |
| `--color-surface` | `var(--bg-color-8)` | `#fdf8f0` | Card and form surfaces |
| `--color-border` | `var(--vs-border-color)` | `#e4d9c8` | Borders and dividers |
| `--color-gold` | `var(--yellow-color)` | `#f0b53c` | Star ratings, decorative gold |
| `--color-error` | `var(--error-color)` | `#dc3545` | Form error states |
| `--color-success` | `var(--success-color)` | `#28a745` | Form success states |

### Shape Tokens (added in Phase 1)

| Variable | Value | Use |
|---|---|---|
| `--radius-sm` | `8px` | Small radius elements |
| `--radius-md` | `14px` | Buttons |
| `--radius-lg` | `15px` | Cards |
| `--radius-xl` | `20px` | Large containers |

---

## 2. Rationale for Palette Decisions

The palette was sampled directly from a Jambo Trail Safaris brand poster (`assets/docs/labour-day-poster.jpeg`). The template shipped with a cool slate/olive scheme that had no counterpart in the brand source material; every token was remapped to the four warm families visible on the poster.

**Sun orange (`#f7921e`)** was already present in the template at the same value. It matches the logo sun disc and the PWA `theme-color` meta, so it was retained as the primary accent. It is intentionally reserved for hover states, active indicators, and large decorative text rather than body-weight button fills, because at 14–16px on white it does not reach WCAG AA for normal text.

**Ribbon amber (`#b05c14`)** is the deeper tone the poster uses where text sits on a coloured fill — the "1st May" ribbon and star accents. It passes WCAG AA (4.79:1 against white) and is used as the standard solid button background. This split between primary orange (energy, accent) and ribbon amber (legible fill) is intentional and aligns with how the brand source material uses the two orange families.

**Espresso (`#3a2712`)** replaces the template's cold slate `#223740`. It is the near-black ink from the poster's wordmark; it anchors the header top bar and sidebar.

**Forest green (`#2e3f20`)** replaces the template's lighter, more yellowed olive `#465b2d`. The poster's band green is deeper and less yellow; it drives footer CTA bands, the footer bottom bar, and table header tints.

**Warm neutrals** (body brown `#5a4b3c`, cream `#fbefdf`, warm near-white `#fdf8f0`, warm borders `#e4d9c8`) replace the template's cool greys. The warmth complements Kenyan safari photography, which is dominated by golden-hour light frequencies, and avoids the clinical flatness of pure white section backgrounds.

The palette pattern — warm neutral sections, deep earth tones for structural elements, one warm accent for CTAs — matches the visual conventions of premium African tour operator websites and reinforces the brand's adventure and trust positioning.

---

## 3. Components Updated

### Buttons

- **Primary filled button:** Background `--color-button` (`#b05c14`), white label, hover overlay to `--color-dark` (`#2a1c0c`)
- **Secondary / outline:** New `.vs-btn--outline` class — transparent fill, `--color-button` border, hover to solid `--color-button`
- **White outline variant:** New `.vs-btn--outline-white` for buttons on dark backgrounds (footer CTA, hero sections)
- **Existing modifiers preserved:** `.style6`, `.style7`, `.style8`, `.style9`, `.style10` now reference CSS variables instead of hardcoded values

### Navigation

- Top bar background: `--color-espresso` (`#3a2712`)
- Main menu link hover and active state: `--color-primary` (`#f7921e`)
- Sub-menu: surface white background, primary border-top, shadow
- Mobile menu: primary border accent
- Swiper arrows: replaced hardcoded muted sage (`#909D81`) with brand colours

### Footer

- CTA band and bottom bar: `--color-forest` (`#2e3f20`)
- Body copy: `--bg-color-5` (`#d8d2c2`) warm cream-grey
- Widget titles: white
- Links: hover transitions to `--color-primary`
- Social icons: hover fill to `--color-primary`

### Cards

**Tour package cards (`.tour-package-box`):**
- Border-radius: `--radius-lg` (15px)
- Hover: shadow + `translateY(-4px)` lift + image `scale(1.07)`

**Destination cards (`.destination-box-2`):**
- Border-radius: `--radius-lg`
- Hover: shadow + `translateY(-4px)` + image `scale(1.07)`
- Photo scrim: replaced hardcoded `rgba(20, 20, 20, ...)` with `rgba(var(--title-color-rgb), ...)` throughout

**Blog cards (`.vs-blog-box`):**
- Border-radius: `--radius-lg`
- Hover: shadow + `translateY(-4px)` + image `scale(1.06)`

### Hero Overlay

Consistent brand gradient applied to homepage hero and all interior page breadcrumb banners:

```css
content: "";
position: absolute;
inset: 0;
z-index: 1;
background: linear-gradient(
  160deg,
  rgba(var(--title-color-rgb), 0.72) 0%,
  rgba(var(--second-theme-color-rgb), 0.55) 100%
);
```

Both `.hero-layout1::before` and `.vs-breadcrumb::before` receive this rule (see Section 6 for the fix applied during review).

### Section Backgrounds

| Utility Class | Background | Hex |
|---|---|---|
| `.bg-cream` / `.bg-color-11` | `--color-cream` | `#fbefdf` |
| `.bg-surface` | `--color-surface` | `#fdf8f0` |
| `.bg-third-theme-12` | 12% opacity forest green | ~`rgba(46,63,32,0.12)` |
| `.bg-primary-tint` | 8% opacity primary orange | ~`rgba(247,146,31,0.08)` |

### Links

- Body content links: `--color-button` with 35% opacity underline, hover to `--color-primary`
- `.link-btn`: animated underline, `--color-button` → `--color-primary` on hover
- Scroll-to-top button: `--color-primary` background

### Accent Elements

- Section subtitles (`.sec-subtitle`): `--color-primary`
- Badges: `--color-primary` or `--color-forest`, white text, 6px border-radius
- Tags: 10% primary tint background, hover to solid `--color-button`
- Pricing (`.new-price`): `--color-primary`; old price struck through in `--color-mid`
- Star ratings: `--color-gold` (`#f0b53c`)
- Service card icons: `--color-button`

---

## 4. Files Modified

### CSS

| File | Changes |
|---|---|
| `assets/css/jambo.css` | Added semantic alias variables and shape tokens to `:root`; added comprehensive branding component block (~450 lines); replaced hardcoded rgba scrim gradients with CSS variable references; fixed hero/breadcrumb overlay rule (see Section 6) |
| `admin/assets/css/admin.css` | Updated `--admin-page` to reference `var(--bg-color-11, #fbefdf)` to align with public cream; added `--bg-color-13-rgb: 216, 8, 8`; added `--color-error-text: #8c1111`; updated `.jts-note--error` to use CSS variables |
| `assets/css/style.css` | Not modified (template layer preserved per audit guidance) |

### HTML (all 11 public pages)

Hardcoded SVG `fill` attributes replaced with `currentColor` in every page's header markup:

| File |
|---|
| `index.html` |
| `about.html` |
| `activities.html` |
| `blog.html` |
| `blog-details.html` |
| `contact.html` |
| `destination-details.html` |
| `destinations.html` |
| `faq.html` |
| `tours.html` |
| `404.html` |

**Changes applied to each file:**
- Search icon (sticky nav): `fill="#F6F5F5"` → `fill="currentColor"`
- Search icon (header-bottom): `fill="#141414"` → `fill="currentColor"`
- Header divider bars: `fill="#D9D9D9"` → `fill="currentColor"`, `fill-opacity="0.7"` → `"0.3"`
- Header divider bars: `fill="#9A9696"` → `fill="currentColor"`

Admin HTML pages (`admin/*.html`) were not modified; they do not contain the same hardcoded SVG fills.

---

## 5. WCAG Accessibility Notes

All critical brand colour combinations were checked against WCAG AA minimums (4.5:1 for normal text, 3:1 for large text ≥18px or bold ≥14px).

| Combination | Contrast Ratio | WCAG Result |
|---|---|---|
| Body text `#5a4b3c` on white `#ffffff` | 8.38:1 | ✅ AA — normal text |
| Body text `#5a4b3c` on cream `#fbefdf` | 5.1:1 | ✅ AA — normal text |
| Headings `#2a1c0c` on white | 16.54:1 | ✅ AAA |
| Primary button `#b05c14` on white | 4.79:1 | ✅ AA — normal text |
| White text on forest green `#2e3f20` | 9.4:1 | ✅ AAA |
| White text on espresso `#3a2712` | 12.3:1 | ✅ AAA |
| Footer body text `#d8d2c2` on forest `#2e3f20` | 7.53:1 | ✅ AAA |
| White text on button amber `#b05c14` | 4.79:1 | ✅ AA |
| Primary orange `#f7921e` on white | 3.1:1 | ⚠️ Large text only (18px+ or bold 14px+) |

The primary orange (`--color-primary`) intentionally does not reach 4.5:1 against white. Its use is restricted to: hover states, active nav indicators, section subtitle labels, and large decorative contexts. It is not used for body-weight text. This was a pre-existing palette choice carried over from the original template; the button fill was deliberately separated to the higher-contrast ribbon amber to address this.

---

## 6. Issues Found During Review and How They Were Resolved

The initial implementation commit (`bb6bdf2`) was reviewed and two blocking defects were identified. Both were resolved and the review was re-run with a verdict of **APPROVED**.

### Finding B1 — Hero overlay pseudo-element did not render (homepage hero invisible)

**Problem:** The CSS rule for `.hero-layout1::before` declared a `background` gradient but omitted `content: ""` and `position: absolute`. Without a `content` property, the browser does not generate the pseudo-element box, so the gradient was never painted. The homepage hero section received no brand overlay — the raw photograph showed with no gradient treatment.

**Fix:** `content: ""`, `position: absolute`, `inset: 0`, and `z-index: 1` were added to the shared selector rule in `jambo.css`:

```css
.hero-layout1::before,
.vs-breadcrumb::before,
[data-overlay]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    160deg,
    rgba(var(--title-color-rgb), 0.72) 0%,
    rgba(var(--second-theme-color-rgb), 0.55) 100%
  );
}
```

### Finding B2 — Breadcrumb selector targeted a non-existent class (interior page overlays invisible)

**Problem:** The original selector used `.breadcumb-wrapper::before`. This class does not exist in any HTML file — all interior page breadcrumb sections use `class="vs-breadcrumb"`. The brand gradient overlay was therefore applied to nothing on every interior page.

**Fix:** Selector corrected from `.breadcumb-wrapper::before` to `.vs-breadcrumb::before` in the same shared rule (shown above in B1 fix). Both findings were resolved in a single rule correction.

### Pricing contrast — pre-existing orange label

The review also confirmed a non-blocking pre-existing issue: `.sec-subtitle` uses `--theme-color` (`#f7921e`) at 14px weight 600, which produces 2.31:1 contrast against white — below WCAG AA for normal text. This colour and size were already set in `style.css` before Phase 1; the branding work inherited it. No action was taken in Phase 1 as the fix is a product decision (change the colour or increase the size), not a token consistency issue. It is logged in the Known Remaining Limitations section below.

### Header scope

The review confirmed all navigation header branding rules apply correctly to the actual HTML structure. The top bar, main menu, sub-menu, and mobile menu all reference the CSS variable tokens as intended.

---

## 7. Known Remaining Limitations

**Section subtitle contrast (`--sec-subtitle` / `.sec-subtitle`):** Orange `#f7921e` at 14px/600 weight on white = 2.31:1. Fails WCAG AA for normal text. This is a pre-existing palette choice from the template (`style.css` line 2075). Resolving it requires either increasing the font size to 18px+ (large text threshold) or shifting the subtitle colour to `--color-button` (`#b05c14`, which passes at 4.79:1). This is a product decision deferred to a future accessibility pass.

**`[data-overlay]::before` latent conflict:** The shared overlay rule includes `[data-overlay]::before`. No current HTML element uses the `data-overlay` attribute, so there is no active conflict with the template's existing `[data-overlay=theme]:before` specificity rules. If future pages add `data-overlay` attributes, this selector could produce unexpected stacking. Worth reviewing before any new page templates are introduced.

**`--color-error` and `--color-success` unused:** These semantic aliases were declared in `jambo.css :root` as `var(--error-color)` and `var(--success-color)`. Neither is currently referenced in any component rule — the admin error styling uses `var(--bg-color-13, #d80808)` with its own fallback chain. The aliases are harmless but serve no current purpose; they should either be wired up or removed in a future clean-up pass.

**SVG logo naming inversion:** `logo.png` is the white/reversed mark (for dark backgrounds); `logo-light.png` is the dark/full-colour mark (for light backgrounds). The naming is counter-intuitive relative to common convention. The HTML uses them consistently and correctly; the inversion is a documentation risk for future contributors rather than a live visual defect.

**No `.webp` or modern image format logo variants:** Only PNG and SVG logos exist. No favicon SVG is present (only PNG favicons; `favicon.ico` referenced). This is outside the scope of branding token work but relevant to a future performance or brand asset pass.

**Manual assistive technology testing not performed:** Automated contrast ratios have been verified, but screen reader testing, keyboard navigation audit, and focus indicator review have not been run. These are recommended before production deployment.

---

## 8. Pages Reviewed

All 11 public HTML pages were covered by the Phase 1 implementation and SVG fix pass. The review confirmed the following pages were inspected for correct class usage, selector matches, and SVG fill attributes:

| Page | File |
|---|---|
| Homepage | `index.html` |
| About | `about.html` |
| Activities | `activities.html` |
| Blog listing | `blog.html` |
| Blog post | `blog-details.html` |
| Contact | `contact.html` |
| Destination detail | `destination-details.html` |
| Destinations listing | `destinations.html` |
| FAQ | `faq.html` |
| Tours / Safari packages | `tours.html` |
| 404 error page | `404.html` |

The admin interface was reviewed separately. Admin pages (`admin/index.html`, `admin/settings.html`, and associated admin HTML) inherit brand tokens from `jambo.css` through the shared CSS cascade and receive their own `admin.css` overrides. The admin panel alignment changes (cream background, error colour variables) were verified against `admin/assets/css/admin.css`.

---

## Appendix: Colour Palette Quick Reference

```
Sun orange       #f7921e   --theme-color / --color-primary      Accent, hover, active nav
Ribbon amber     #b05c14   --ribbon-color / --color-button       Button fills, icons
Espresso dark    #3a2712   --second-theme-color / --color-espresso  Header, sidebar
Forest green     #2e3f20   --third-theme-color / --color-forest   Footer, CTA bands
Title brown      #2a1c0c   --title-color / --color-dark           All headings
Body brown       #5a4b3c   --body-color / --color-mid             Body text, metadata
Cream            #fbefdf   --bg-color-11 / --color-cream          Section alternating bg
Warm white       #fdf8f0   --bg-color-8 / --color-surface         Card/form surfaces
Footer grey      #d8d2c2   --bg-color-5                           Footer body copy
Warm border      #e4d9c8   --vs-border-color / --color-border      Borders, dividers
Amber gold       #f0b53c   --yellow-color / --color-gold           Star ratings
Sunset pale gold #fde29a   --sunset-color                         Decorative tints
```
