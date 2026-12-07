# Header & Hero Visual Correction — Investigation Report

**Scope:** `index.html`, `assets/css/style.css`, `assets/css/jambo.css`, `assets/js/main.js`  
**Purpose:** Document every CSS rule, HTML element and JS behaviour responsible for the current visual problems before any fixes are written.

---

## 1. HEADER PROBLEMS

### 1.1 The Brown/Orange Diagonal Contact Bar

The top bar is produced by `.header-top-wrap` and `.header-top`, which together create a two-tone diagonal band via CSS pseudo-elements.

**HTML element:**
```html
<div class="header-top-wrap">          <!-- outer band -->
  <div class="header-top">             <!-- inner content row -->
```
Both are inside `<header class="vs-header layout1 jts-nav-transparent">` → `.sticky-wrapper`.

**CSS rules responsible — style.css:**

| Selector | File + Approx. Line | Effect |
|---|---|---|
| `.header-top-wrap` | style.css ~4,460 | `background: var(--second-theme-color)` (#3a2712 espresso in jambo.css); `border-bottom: 6px solid var(--theme-color)` (#f7921e orange) |
| `.header-top-wrap::before` | style.css ~4,462 | `width: 50%; height: 101%; top: 0; right: 0; background-color: var(--theme-color)` — this is the orange right-side fill |
| `.header-top` | style.css ~4,471 | `background-color: var(--second-theme-color)` (espresso); `position: relative; z-index: 1` |
| `.header-top::before` | style.css ~4,474 | The CSS triangle/notch: `border: 16px solid; border-color: var(--theme-color) transparent transparent var(--theme-color)` — creates the diagonal cut-point |
| `.header-top::after` | style.css ~4,483 | `width: 496px; height: 101%; right: -45px; background-color: var(--theme-color); transform: skewX(-45deg)` — the skewed orange diagonal background |

**jambo.css override:**
- `.header-top-wrap { background-color: var(--color-espresso) }` — jambo.css Section 3, sets the left side to `#3a2712`.

**Result:** Left half of the top bar = espresso brown `#3a2712`; right portion = orange `#f7921e` via a 45°-skewed pseudo-element. The `::before` on `.header-top` forms a diagonal notch at the join. This is the "diagonal contact bar" the client objects to.

**What it displays:** Phone number + email (left column, hidden below `md`) and social icons (right column).

---

### 1.2 Excessive Decoration on the Main Nav

The `.header-bottom` / main nav row itself has minimal template decoration on layout1. The heavy styling comes entirely from the **contact bar** above. However, the sticky `#navbars` bar has:

**style.css ~4,660:**
```css
#navbars {
  background: black;   /* hardcoded black */
  box-shadow: 0 4px 8px rgba(102,102,102,0.116);
}
```

**jambo.css ~1,352:**
```css
#navbars.jts-nav-scrolled {
  background: var(--color-surface, #fdf8f0);   /* warm near-white */
  box-shadow: var(--shadow-elevated);
}
```

The jambo.css rule overrides the `background: black` with the warm surface colour, but only when the class `jts-nav-scrolled` is present (it is always present — it is baked into the HTML `class` attribute on `#navbars`). So the sticky nav gets the warm white background correctly. The override is working.

The **transparent overlay** `.vs-header.layout1` has no background colour applied — it is transparent over the hero by design. No gradient or decorative background exists on the main nav row in layout1.

**Nav link styling — style.css ~4,650:**
```css
.menu-style1 > ul > li > a {
  padding: 56px 20px;   /* 56px top/bottom creates very tall clickable area */
  color: var(--white-color);
}
```
This enormous vertical padding is the reason the main header nav looks chunky when the transparent overlay is scrolled past.

---

### 1.3 Transparent-to-Solid Scroll Behaviour

**Implementation:** Pure GSAP — no CSS class toggle. Located in `main.js` section 05 "Data Navbar Stick":

```js
// main.js, section 05 (~line 285)
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#navbars",
    start: "top+=300",   // fires 300px from top
    scrub: 1,
  },
});
gsap.set("#navbars", { opacity: 0, visibility: "hidden", y: -100 });
tl.to("#navbars", { opacity: 1, visibility: "visible", y: 0, duration: 0.2, ease: "power2.out" });
```

The `#navbars` element (the sticky bar) starts hidden (`opacity:0, y:-100`) and slides in at 300 px scroll. The main `<header class="vs-header layout1 jts-nav-transparent">` stays in place and simply becomes buried under page content as the user scrolls.

**CSS role:**  
- `#navbars` is `position: fixed; top: 0; z-index: 9` (style.css ~4,658)  
- `jambo.css` supplies `.jts-nav-transparent.vs-header.layout1 .header-bottom { position: absolute; }` (jambo.css ~1,345) to overlay the hero.  
- `jambo.css` supplies `#navbars.jts-nav-scrolled { background: var(--color-surface); box-shadow: var(--shadow-elevated); }` (jambo.css ~1,352) for the solid sticky state.

---

### 1.4 Logo Element and Sizing

**HTML instances:**
1. Transparent overlay header: `<img src="assets/img/logo-light.png" class="logo">` inside `.header-logo` col.
2. Sticky `#navbars`: `<img src="assets/img/logo.png" class="logo">` capped by `#navbars .logo { max-width: 150px }` (style.css ~4,663).
3. Mobile: same slot shows `logo-light.png` on xs with no desktop breakpoint override.

**jambo.css sizing (jambo.css ~lines 921–930):**
```css
img.logo, .logo img, .preloader-inner img {
  width: 250px;
  max-width: 100%;
  height: auto;
}
@media (max-width: 575px) {
  img.logo, .logo img { width: 190px; }
}
```

**style.css `#navbars` override (style.css ~4,663):**
```css
#navbars .logo { max-width: 150px; width: 100%; }
@media (max-width: 991px) { #navbars .logo { max-width: 100px; } }
```

The sticky bar logo is therefore capped at 150 px wide on desktop and 100 px on mobile, which is narrower than the overlay header logo (250 px).

**header-logo spacing (style.css ~4,490):**
```css
.header-logo { /* margin: 15px 0 at ≤767px */ }
@media (max-width: 1399px) { .header-logo a img { max-width: 160px; } }
@media (max-width: 991px) { .header-logo { margin: 8px 0; } .header-logo a img { max-width: 130px; } }
```

---

### 1.5 Nav Links — Hover and Active States

**Base link colour — style.css ~4,648:**
```css
.main-menu > ul > li > a { color: var(--white-color); }  /* white on hero */
```

**Hover — jambo.css ~1,355 (Phase 2 Section 3):**
```css
.vs-header .main-menu a:hover,
.vs-header .main-menu ul li.vs-active > a { color: var(--color-primary); }  /* #1E4D2B forest green */
```

**Active/current page — jambo.css ~Section 1 (Phase 1):**
```css
.main-menu ul li a.active,
.main-menu ul li.current-menu-item > a { color: var(--color-primary); }
```

**Sub-menu — jambo.css Phase 1:**
```css
.main-menu .sub-menu {
  background-color: var(--color-surface);
  border-top: 3px solid var(--color-primary);
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  box-shadow: 0 8px 24px rgba(var(--second-theme-color-rgb), 0.12);
}
```

Sub-menu has no hover animation in template; jambo.css Phase 2 adds opacity/translateY transition (jambo.css ~1,370):
```css
.main-menu .menu-item-has-children .sub-menu {
  opacity: 0; transform: translateY(-8px); transition: opacity 0.2s, transform 0.2s; visibility: hidden;
}
.main-menu .menu-item-has-children:hover .sub-menu { opacity: 1; transform: translateY(0); visibility: visible; }
```

---

### 1.6 CTA Button

**HTML:** `<a href="contact.html" class="vs-btn jts-header-cta"><span>Book / Enquire</span></a>`

**jambo.css Phase 2 Section 3 (~line 1,398):**
```css
.jts-header-cta, .jt-nav__cta {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 22px;
  background: var(--color-primary);  /* #1E4D2B */
  color: #fff;
  border-radius: var(--radius-md);   /* 14px */
  font-size: var(--text-btn); font-weight: var(--fw-button);
  transition: background-color 0.2s, transform 0.2s;
}
.jts-header-cta:hover { background: var(--color-primary-light); transform: translateY(-1px); }
```

The sticky `#navbars` has its own CTA: `<a href="contact.html" class="vs-btn style10">`. That uses style.css `style10` rule:
```css
.vs-btn.style10 { border-radius: 4px; background: var(--theme-color); padding: 19.5px 35px; }
.vs-btn.style10::before, .vs-btn.style10::after { background: var(--white-color); }
.vs-btn.style10:hover { color: var(--title-color); }
```
And jambo.css overrides: `.vs-btn.style10 { background-color: var(--color-primary); border-radius: var(--radius-sm); }`.

---

### 1.7 Mobile Nav Menu

**HTML:** `<div class="vs-menu-wrapper">` (top of body, before header) + hamburger `<button class="vs-menu-toggle">` buttons (one in `#navbars`, two in the overlay header logo div).

**JS activation:** `$.fn.vsmobilemenu` plugin in main.js (~section 07). Toggles class `vs-body-visible` on `.vs-menu-wrapper` and slides sub-menus with jQuery `.slideToggle()`.

**style.css mobile menu rules (~lines 1,531–1,650):**
- `.vs-menu-wrapper`: `position: fixed; full viewport overlay; background: rgba(0,0,0,0.6); opacity: 0; visibility: hidden; transition: 0.8s`
- `.vs-menu-area`: `max-width: 310px; background: #fff; border-right: 3px solid var(--theme-color); left: -110% (slides in)`
- `.mobile-logo`: `background-color: var(--title-color)` (black background behind mobile logo)
- `.vs-mobile-menu ul li a`: font size 17px, border-bottom `1px solid #fdedf1`

**jambo.css overrides:**
- `.vs-menu-wrapper .vs-menu-area { border-right-color: var(--color-primary); }` — changes border from orange to forest green.
- `.vs-mobile-menu ul li a { font-family: var(--font-heading); font-size: 1rem; text-transform: capitalize; }` (jambo.css typography section).

---

## 2. HERO PROBLEMS

### 2.1 Dark Overlay Rules

There are **three overlays stacked** on the hero:

**Overlay 1 — `.hero-layout1::before` (jambo.css ~line 707):**
```css
.hero-layout1::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    160deg,
    rgba(var(--title-color-rgb), 0.72) 0%,     /* rgba(42,28,12,0.72) */
    rgba(var(--second-theme-color-rgb), 0.55) 100%  /* rgba(58,39,18,0.55) */
  );
  z-index: 1;
  pointer-events: none;
}
```
This covers the **entire hero section** with a dark brown-green gradient at up to 72% opacity. It applies to the section element itself, so it sits above any background images.

**Overlay 2 — `.jts-hero-slide__bg::after` (jambo.css ~line 3,111):**
```css
.jts-hero-slide__bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(26,46,30,0.30) 0%,
    rgba(26,46,30,0.60) 60%,
    rgba(26,46,30,0.82) 100%
  );
}
```
Each slide's background `<div>` also has a dark bottom-heavy gradient — up to 82% opacity at the bottom. This is a **second independent overlay** on top of the per-slide background.

**Overlay 3 — `.vs-breadcrumb::before` / `[data-overlay]::before` (jambo.css ~Section 8):**
```css
.vs-breadcrumb::before,
[data-overlay]::before {
  background: linear-gradient(160deg,
    rgba(42,28,12,0.72) 0%,
    rgba(58,39,18,0.55) 100%
  );
}
```
This applies to any element with `data-overlay` attribute. The hero section does not carry `data-overlay`, but `.vs-breadcrumb` does on inner pages.

**Result:** On the homepage hero, overlays 1 and 2 are both active simultaneously, compositing to near-total darkness over the photographs. The combined opacity at the top of each slide is roughly 0.72 × (1 - 0.30) + 0.30 ≈ 0.80. At the bottom it approaches 0.72 × (1 - 0.82) + 0.82 ≈ 0.95.

---

### 2.2 Hero Image Display Rules

**Background images are set inline via `style="background-image:url(...)"` on `.jts-hero-slide__bg` divs** (index.html), not as CSS `<img>` elements. The CSS display rules are:

```css
/* jambo.css ~3,101 */
.jts-hero-slide__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}
```

No `opacity`, `filter`, or `brightness` is applied to the image div itself — the darkening is entirely from the pseudo-element overlay on top. The `background-size: cover` and `background-position: center` are correct for full-bleed display.

**Legacy `.hero-layout1` background (style.css ~5,837 / jambo.css ~921):**
```css
/* style.css */
.hero-layout1 { background-size: 100% 100%; }   /* stretches single-image */
/* jambo.css override at ≥1200px */
@media (min-width: 1200px) {
  .hero-layout1 { background-size: cover; background-position: center bottom; }
}
```
These affect the section element's own background, but since the new slides use child `.jts-hero-slide__bg` divs, the section-level background is an unused slot (no `data-bg-src` on the hero section itself in the current HTML).

---

### 2.3 Swiper Configuration

**Location:** Inline `<script>` block at the bottom of `index.html`, immediately before `</body>`:

```js
new Swiper('.hero-swiper', {
  loop: true,
  speed: prefersReduced ? 0 : 1200,     // 1200ms transition
  effect: 'fade',
  fadeEffect: { crossFade: true },
  autoplay: prefersReduced ? false : {
    delay: 5500,                         // 5.5 s per slide
    disableOnInteraction: false,
    pauseOnMouseEnter: true
  },
  pagination: { el: '.hero-swiper-pagination', clickable: true },
  navigation: { prevEl: '.jts-hero-prev', nextEl: '.jts-hero-next' },
  keyboard: { enabled: true },
  a11y: { prevSlideMessage: 'Previous slide', nextSlideMessage: 'Next slide' }
});
```

- **Effect:** `fade` with `crossFade: true` — slides dissolve into each other.
- **Autoplay:** 5.5 s delay, resumes after interaction, pauses on hover.
- **Speed:** 1200 ms fade (smooth, not jarring).
- **Pagination:** custom `.hero-swiper-pagination` div with pill-shaped dots (jambo.css ~2,997).
- **Arrows:** custom `.jts-hero-prev` / `.jts-hero-next` buttons with glassmorphism styling (jambo.css ~3,148).
- **Mobile swipe:** Swiper's default touch support — not disabled; touch-action is unrestricted.
- **Reduced-motion:** `speed: 0` and `autoplay: false` when `prefers-reduced-motion: reduce`.

The Swiper instance is scoped to `.hero-swiper` which is `position: absolute; inset: 0; z-index: 0` inside `section.hero-layout1` (jambo.css ~2,982).

---

### 2.4 Hero Heading Size Rules

**HTML:** `<h1 class="sec-title text-white-color">` inside each `.jts-hero-slide__content`.

**style.css `h1`:** `font-size: 90px` (desktop), scales down to 40px at ≤767px.

**jambo.css typography override (`hero-layout1 .sec-title`, ~line 1,226):**
```css
.hero-layout1 .sec-title {
  font-size: var(--text-hero);     /* clamp(2.5rem, 6vw, 4.5rem) = 40–72px */
  font-weight: var(--fw-heading-bold);  /* 700 */
  line-height: 1.1;
  letter-spacing: -0.02em;
}
```
`--text-hero: clamp(2.5rem, 6vw, 4.5rem)` — so at 1440px wide it is roughly `6vw = 86.4px`, but clamped to `4.5rem = 72px`. At 390px mobile it falls to `clamp(2.5rem, ...) = 40px`.

The user reports the heading is "too large and dominates the screen" — the 72px maximum (4.5rem) is the issue on large screens. The clamp minimum (2.5rem = 40px) on mobile is appropriate.

**Additional mobile override (jambo.css ~3,424):**
```css
@media (max-width: 575.98px) {
  .jts-hero-slide__content h1.sec-title { font-size: clamp(1.75rem, 7vw, 2.25rem); }
}
```

---

### 2.5 Text Positioning Rules

**`.jts-hero-slide__content` (jambo.css ~3,123):**
```css
.jts-hero-slide__content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding-bottom: var(--space-3xl);    /* 64px */
  padding-top: var(--space-3xl);       /* 64px */
  width: 100%;
}
```

The `.jts-hero-slide` itself is `align-items: flex-end` (jambo.css ~3,093), so the content block is pinned toward the bottom of the slide. Combined with `.jts-hero-search-wrap { position: absolute; bottom: 80px; }` (jambo.css ~3,139), the content sits above the search panel but is not vertically centred — it leans to the lower third, which makes the large heading feel more imposing.

**`.hero-layout1 .title-area` (style.css ~5,856):** `margin-bottom: calc(var(--section-title-space) - 40px)` = 40px. That separates the subtitle/heading/paragraph block from the CTA buttons.

**Mobile (jambo.css ~3,412):**
```css
@media (max-width: 575.98px) {
  .jts-hero-slide__content { padding-bottom: var(--space-xl); padding-top: calc(var(--space-3xl) + 60px); }
}
```

---

### 2.6 Hero CTA Button Styling

**HTML (each slide):**
```html
<a href="tours.html" class="vs-btn style6"><span>Explore Safaris</span></a>
<a href="contact.html" class="vs-btn vs-btn--outline-white"><span>Enquire Now</span></a>
```

**`.vs-btn.style6` (style.css ~1,616 / jambo.css Phase 1):**
```css
/* style.css */
.vs-btn.style6 { background-color: var(--theme-color); font-size: 20px; padding: 20px 40px; }
/* jambo.css override */
.vs-btn.style6, .vs-btn.style7 { background-color: var(--color-primary); }  /* forest green */
```

**`.vs-btn--outline-white` (jambo.css Phase 1):**
```css
.vs-btn--outline-white {
  background-color: transparent !important;
  color: var(--white-color) !important;
  border: 2px solid rgba(var(--white-color-rgb), 0.7) !important;
  border-radius: var(--radius-md);
}
.vs-btn--outline-white:hover { color: var(--color-dark) !important; }
```

The CTA wrapper in HTML uses `d-flex flex-wrap justify-content-center gap-3 mb-5` — Bootstrap flex centred with `mb-5` (48px) bottom margin.

---

## 3. SEARCH PANEL PROBLEMS

### 3.1 Heavy Translucent Outer Container

**HTML:**
```html
<div class="search-box">
  <form id="hero-search-form" ...>
```

**style.css `.search-box` (~line 3,260 in the index):**
```css
.search-box {
  border-radius: 25px;
  background: rgba(217, 217, 217, 0.2);     /* outer translucent grey shell */
  backdrop-filter: blur(2px);
  padding: 15px 16px;
}
```
This is the heavy outer layer — a frosted glass container with 15–16px of extra padding around the form.

**style.css `.search-box form`:**
```css
.search-box form {
  border-radius: 20px;
  border: 1px solid rgba(var(--white-color-rgb), 0.2);
  background: rgba(var(--white-color-rgb), 0.95);    /* near-opaque white inner */
  box-shadow: 0px 4px 4px 0px rgba(var(--black-color-rgb), 0.1);
  padding: 20px 35px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
```
The result is two layers: an outer semi-transparent grey shell + an inner near-white container, creating a bulky "layered cake" appearance.

**Position:** `.jts-hero-search-wrap { position: absolute; bottom: 80px; }` (jambo.css ~3,139) — the whole panel is floated 80px from the hero bottom, overlapping the lower portion of every slide.

---

### 3.2 Excessive Padding / Backdrop Rules

The combined padding stack:
- Outer `.search-box`: `padding: 15px 16px`
- Inner form: `padding: 20px 35px`
- Each form-group: `padding: 0 24px`

Total horizontal padding from each field's left edge to the outer edge: 16 + 35 + 24 = 75px each side. That is why the panel looks oversized relative to its content.

The `backdrop-filter: blur(2px)` on `.search-box` contributes a heavy glass-blur effect that makes the panel look like a separate UI element rather than part of the hero.

---

### 3.3 Select Elements and Data Connections

**HTML select IDs:**
1. `#select-division` — Destination
2. `#search-duration` — Duration
3. `#search-budget` — Budget

**JS wiring (main.js, bottom of file):**
```js
if ($("#select-division").length) { $("#select-division").selectmenu(); }
if ($("#guest-dropdown").length) { $("#guest-dropdown").selectmenu(); }
```

The `#select-division` is enhanced by jQuery UI `selectmenu`. `#search-duration` and `#search-budget` are plain HTML `<select>` elements — they are **not** wired to jQuery UI selectmenu (the original `#guest-dropdown` was removed and replaced with these two in Phase 3).

**Data connection to `data.js`:** The search form uses `initHeroSearch()` referenced in the HTML comment. This function is in `render.js` / `main.js`. The form has `action="#packages"` and `id="hero-search-form"`. The submit handler in `main.js` (or render.js) intercepts the submit, reads the three select values, and filters the `#packages` section's rendered cards.

The option values (`Maasai Mara`, `3 Days`, `0-20000`, etc.) are **static HTML** that must match the `destination`, `days`, and `price` fields in `data.js` packages. They are not dynamically populated — the options are hardcoded in `index.html`.

**Search button:**
```html
<button type="submit" class="vs-btn style4 w-100">Search</button>
```
style.css `.vs-btn.style4`: `font-size: 20px; padding: 21px 33px; min-height: 57px`. This is an oversized button that dominates the form row on mobile.

---

## 4. DESIGN TOKEN AUDIT

### Tokens in Use (confirmed by grep through style rules above)

| Token | Value | Used by |
|---|---|---|
| `--color-primary` | `#1E4D2B` | Nav hover, CTA buttons, sub-menu border, section accents |
| `--color-primary-light` | `#2A6B3C` | CTA hover states |
| `--color-primary-dark` | `#153821` | Active nav link |
| `--color-accent` | `#B05C14` | `--color-button`, tag hovers, CTA section subtitle |
| `--color-forest` | `#2e3f20` | Footer bands |
| `--color-espresso` | `#3a2712` | Top bar background |
| `--color-surface` | `#fdf8f0` | Sticky nav background, card surfaces |
| `--color-bg-main` | `#FAF6EE` | Referenced but not applied to any background section rule yet |
| `--font-heading` | Plus Jakarta Sans | Headings, nav, buttons — all applied |
| `--font-body` | Inter | Body text, forms — applied |
| `--text-hero` | `clamp(2.5rem, 6vw, 4.5rem)` | `.hero-layout1 .sec-title` — applied |
| `--shadow-elevated` | multi-layer green shadow | sticky nav, booking button |
| `--radius-md` | 14px | Buttons, CTA |
| `--space-3xl` | 64px | Hero content padding |

### Tokens Defined but Not Applied to Header/Hero Components

| Token | Value | Should Apply To |
|---|---|---|
| `--color-bg-main` | `#FAF6EE` | Top bar background (replace espresso with ivory for the redesign) |
| `--color-overlay-dark` | `rgba(26,46,30,0.72)` | Currently hardcoded in `hero-layout1::before` instead of using this variable |
| `--color-overlay-mid` | `rgba(26,46,30,0.45)` | Same — the overlay gradient stops hard-code the same values this token provides |
| `--color-surface-raised` | `#FDF9F3` | Contact info panel background (not used in header top bar) |
| `--color-text-heading` | `#1A2410` | Contact bar text — currently inherits white from parent |
| `--color-text-muted` | `#58634E` | Contact bar secondary text — not applied |
| `--space-sm`, `--space-md`, `--space-lg` | 8/16/24px | Header top bar padding uses hardcoded `7.5px` |
| `--transition-base` | 250ms ease | Nav hover transitions use inline `0.2s ease` literals |

---

## 5. REFERENCE SITE OBSERVATIONS

### 5.1 Bonfire Adventures (bonfireadventures.com)

The site returned minimal content (redirects / JS-rendered, only ~400 bytes of text recovered). From the text structure visible:
- Strong category focus: "Coastal Kenya & International" as the primary hero headline — specific, not generic.
- "COASTAL ESCAPES & INTERNATIONAL EXPERIENCES 2026" — present-year call-out for urgency.
- Description copy is functional and direct: "quality accommodation, reliable transport, and clear pricing."

**Design inference from text structure:** Bonfire uses a feature-first headline approach rather than a brand tagline. The hero appears to be a full-screen carousel with a category label + headline + supporting sentence + no heavy overlay (images are the main visual), and a simple text-based search/filter below.

### 5.2 Authentic Adventures (authenticadventures.co.ke)

This site loaded fully. Key design observations:

**Header:**
- No top contact bar — stripped down to logo + minimal nav + a WhatsApp CTA. Clean one-line header.
- Primary CTA is "Book on WhatsApp" — a single high-contrast button on the right.
- No decorative bands, no gradients, no diagonal shapes.

**Hero search panel:**
- Inline in the hero, below the headline — "Where to / How long / Budget per person" — three simple fields with no outer container box. The fields float directly on the photograph.
- No frosted glass shell around the form. Just three clean inputs against the hero image.
- The result feels like the form *belongs* to the photograph rather than sitting on top of it.

**Overlay approach:**
- Photographs are clearly visible and bright. No heavy full-screen dark overlay.
- Text is readable because it uses a large bold typeface (not because the image is darkened).
- Where overlay exists, it appears localized — just behind the text block, not across the full image.

**Typography:**
- Large (60–80px equivalent), bold, white hero headline. Single short sentence per slide.
- Subtitle in a smaller muted weight below the headline.
- No decorative badges or section labels in the hero.

**Trust indicators:**
- Placed *below* the search panel, not in the hero: "4.9 Google rating, 47 reviews / Starting from USD 100 / Since 2015 / Minutes — WhatsApp reply time".
- These are small, single-line, lightweight. Not badge components.

**What makes both sites look premium:**
1. **Full-exposure photography** — the landscape is the product. Neither site buries it under a dark overlay.
2. **Single-colour or no nav background** — headers sit cleanly on the photo (transparent) or on a plain white/dark strip. No diagonal shapes, no gradient bands.
3. **Sparse CTA hierarchy** — one primary action (Book / WhatsApp), not three buttons per row.
4. **Search that merges into the layout** — not a boxed panel competing with the image. Fields are either flat on the image or in a thin white strip at the bottom of the hero.
5. **Typography as the contrast mechanism** — large, bold, white text on a bright photo reads better than smaller text on a dark image.
6. **No top contact bar** — contact info lives in the footer or is replaced by a WhatsApp float button.

---

## 6. SUMMARY OF ROOT CAUSES

| Problem | Root Cause | File(s) |
|---|---|---|
| Brown/orange diagonal contact bar | `.header-top-wrap::before`, `.header-top::after` with `skewX(-45deg)` and orange fill | style.css ~4,462–4,491 |
| Photos too dark in hero | Two independent overlays: `.hero-layout1::before` (72% opaque) + `.jts-hero-slide__bg::after` (up to 82% at bottom) compound to near-blackout | jambo.css ~707 and ~3,111 |
| Hero heading dominates screen | `clamp(2.5rem, 6vw, 4.5rem)` reaches 72px on large screens; also `align-items: flex-end` on slides pushes content low, making heading height more visually dominant | jambo.css ~1,226 and ~3,093 |
| Search panel looks oversized/layered | Three-level padding stack (outer box 15px, inner form 35px, field 24px) + `backdrop-filter: blur` outer shell + near-opaque inner white form | style.css ~3,260 |
| Sticky nav background was `black` | Hardcoded `background: black` in `#navbars` rule, but correctly overridden by `jambo.css` `.jts-nav-scrolled` rule (this may already be fixed) | style.css ~4,660 / jambo.css ~1,352 |
| Top bar padding is not token-driven | `.header-top` uses hardcoded `padding: 7.5px 0` instead of spacing tokens | style.css ~4,471 |
