# Implementation Plan — Header & Hero Visual Correction

**Files to modify:** `index.html`, `assets/css/jambo.css`  
**Files NOT to modify:** `assets/js/main.js` (no strictly necessary changes identified), any other HTML pages, `admin/`, Firebase config, Firestore rules, `render.js`, `content-sync.js`, `content-cache.js`, `store.js`, `data.js`, `style.css`, `plugins.css`

**Verification for every item:** Open `index.html` in a browser (live server or `file://`). Inspect visually and with DevTools. No build step required — this is a static site.

---

## Problem 1: Header Redesign

### 1-A. Remove the diagonal contact bar from index.html

The `<div class="header-top-wrap">` block and its entire inner content (the contact info row and social row) must be removed from `index.html`. It is located inside `<header class="vs-header layout1 jts-nav-transparent">` → `<div class="sticky-wrapper">`, immediately before the main nav container row.

**What to remove in index.html** — delete the entire block:
```html
<div class="header-top-wrap">
  <div class="container custom-container">
    <div class="row">
      <div class="col-lg-12">
        <div class="header-top">
          ...
        </div>
      </div>
    </div>
  </div>
</div>
```
This includes the phone/email `<ul class="custom-ul">`, the separator SVGs, the "Follow on:" span, and the social icon `<ul>`. Nothing outside these tags is touched.

**What to add in index.html** — immediately after the opening `<div class="sticky-wrapper position-relative">`, before the main nav container row, insert a slim contact bar:
```html
<!-- Slim contact bar: forest green strip, phone+email left, social icons right -->
<div class="jts-top-bar">
  <div class="container custom-container">
    <div class="d-flex justify-content-between align-items-center">
      <ul class="jts-top-bar__contact">
        <li>
          <i class="fa-solid fa-phone-volume"></i>
          <a data-jts-href="tel:site.whatsapp" data-jts-text="site.phone"></a>
        </li>
        <li>
          <i class="fa-solid fa-envelope"></i>
          <a data-jts-href="mailto:site.email" data-jts-text="site.email"></a>
        </li>
      </ul>
      <ul class="jts-top-bar__social">
        <li>
          <a href="https://x.com/" data-pending="social" title="X / Twitter — link coming soon" target="_blank" rel="noopener">
            <i class="fa-brands fa-x-twitter"></i>
          </a>
        </li>
        <li>
          <a href="https://www.facebook.com/" data-pending="social" title="Facebook — link coming soon" target="_blank" rel="noopener">
            <i class="fab fa-facebook-f"></i>
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/" data-pending="social" title="LinkedIn — link coming soon" target="_blank" rel="noopener">
            <i class="fab fa-linkedin-in"></i>
          </a>
        </li>
      </ul>
    </div>
  </div>
</div>
```

**Files:** `index.html`  
**Verify:** Browser — the espresso-brown/orange diagonal band is gone; a thin green strip appears at the top of the page with phone, email, and social links in a clean single row.

---

### 1-B. Add CSS for the new slim contact bar in jambo.css

Append the following block to the end of jambo.css under a new `/* === Problem 1: Slim contact bar === */` comment:

```css
/* === Problem 1: Slim contact bar ===
   Replaces the removed .header-top-wrap diagonal band.
   Forest green background, slim 36px height, text and icons ivory/white.
   Hidden on mobile below md (keeps header uncluttered on small screens). */

.jts-top-bar {
  background-color: var(--color-primary);       /* #1E4D2B */
  padding: 7px 0;
  font-size: 0.8125rem;                          /* 13px */
  font-family: var(--font-body);
  color: rgba(255,255,255,0.90);
  position: relative;
  z-index: 2;
}

@media (max-width: 767px) {
  .jts-top-bar { display: none; }               /* hidden below md */
}

.jts-top-bar__contact,
.jts-top-bar__social {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: var(--space-md);                          /* 16px */
}

.jts-top-bar__contact li,
.jts-top-bar__social li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.jts-top-bar__contact i,
.jts-top-bar__social i {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.75);
}

.jts-top-bar__contact a {
  color: rgba(255,255,255,0.90);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.jts-top-bar__contact a:hover {
  color: var(--color-accent);                    /* #b05c14 */
}

.jts-top-bar__social a {
  color: rgba(255,255,255,0.75);
  font-size: 0.875rem;
  transition: color var(--transition-fast);
  text-decoration: none;
}

.jts-top-bar__social a:hover {
  color: #fff;
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** Contact bar is forest green `#1E4D2B`, ~36px tall, phone + email on the left, social icons on the right. No diagonal shapes, no espresso brown, no orange.

---

### 1-C. Override the main nav vertical padding and nav link spacing in jambo.css

The template's `.menu-style1 > ul > li > a` rule uses `padding: 56px 20px`, making the transparent overlay header very tall. Add an override in jambo.css:

```css
/* === Problem 1: Nav link padding — reduce excessive 56px top/bottom ===
   style.css sets padding: 56px 20px on .menu-style1 links.
   This override trims vertical padding so the transparent overlay nav
   sits cleanly over the hero without consuming excessive vertical space. */

.vs-header.layout1 .menu-style1 > ul > li > a {
  padding: 28px 18px;                            /* was 56px top/bottom */
}

/* Sticky nav (#navbars) link padding — already correct at the template default;
   no override needed there. */
```

**Files:** `assets/css/jambo.css`  
**Verify:** The transparent overlay header is visibly slimmer. Nav links are well-spaced but not oversized. No layout breakage on the sticky `#navbars` bar.

---

### 1-D. Override the CTA button to use `#b05c14` (the approved CTA amber-brown)

The existing `.jts-header-cta` rule uses `--color-primary` (forest green) as its background. The user's design system specifies `#b05c14` for CTA. Add an override:

```css
/* === Problem 1: Header CTA — override to CTA amber #b05c14 ===
   The existing .jts-header-cta in jambo.css Phase 2 Section 3 uses
   --color-primary. The approved CTA token is --color-accent (#b05c14). */

.jts-header-cta,
.jt-nav__cta {
  background: var(--color-accent);               /* #b05c14 */
}

.jts-header-cta:hover,
.jt-nav__cta:hover {
  background: var(--color-accent-dark);          /* #8C4810 */
}

/* Sticky nav Book/Enquire button also gets the CTA colour */
#navbars .vs-btn.style10 {
  background-color: var(--color-accent);         /* #b05c14 */
  border-radius: var(--radius-sm);
}

#navbars .vs-btn.style10:hover {
  background-color: var(--color-accent-dark);    /* #8C4810 */
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** The "Book / Enquire" button in both the transparent overlay header and the sticky `#navbars` bar is `#b05c14` amber-brown, not forest green.

---

### 1-E. Confirm sticky nav transparent-to-solid transition still works

The GSAP scroll trigger in `main.js` already animates `#navbars` from `opacity:0, y:-100` to visible at 300 px scroll. The `#navbars.jts-nav-scrolled` rule in jambo.css Phase 2 Section 3 applies `background: var(--color-surface, #fdf8f0)` and `box-shadow: var(--shadow-elevated)` — this is already correct. No change needed.

Confirm the transparent overlay `.jts-nav-transparent.vs-header.layout1 .header-bottom` rule in jambo.css Phase 2 Section 3 (`background: transparent; position: absolute; left: 0; right: 0; top: 0;`) still takes effect. It does — that rule is untouched.

**Files:** None (documentation / verification only)  
**Verify:** On scroll past ~300 px, `#navbars` slides in with a warm ivory `#fdf8f0` background and an elevated shadow. At the top of the page, the main header sits transparently over the hero.

---

### 1-F. Mobile nav — no changes needed

The `vsmobilemenu` plugin targets `.vs-menu-wrapper`, `.vs-menu-toggle`, and `.vs-mobile-menu`. None of these elements are inside `header-top-wrap`. Removing the contact bar and adding `jts-top-bar` does not touch any mobile menu markup or its JS hooks. The `jts-top-bar { display: none }` rule at ≤767px ensures it does not appear on mobile and cause stacking issues.

**Files:** None  
**Verify:** At 390 px viewport, the hamburger icon appears, tap it — the drawer slides in cleanly with the logo and nav links intact.

---

## Problem 2: Hero Overlay Fix

### 2-A. Remove the full-image dark overlay from `.hero-layout1::before`

This is the primary cause of photographs looking dark. The rule at jambo.css Phase 1 Section 8 (`/* 8. Hero overlay */`) applies a `linear-gradient` at up to 72% opacity across the entire hero. It must be neutralised:

```css
/* === Problem 2: Remove full-image dark overlay from hero-layout1 ===
   The existing Phase 1 rule .hero-layout1::before applies
   rgba(42,28,12,0.72) across the entire section — that is what
   darkens all three photographs. Setting display:none on a ::before
   is not supported; we override it to have no visible background. */

.hero-layout1::before {
  background: none;                              /* removes the dark brown gradient */
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** All three hero slide photographs are significantly brighter. The full-bleed dark cast is gone.

---

### 2-B. Replace the per-slide bottom-heavy overlay with a localized left-side text gradient

The existing `.jts-hero-slide__bg::after` rule applies a 180° vertical gradient that reaches 82% opacity at the bottom, compounding with the section overlay above. Replace it with a left-to-right localized gradient that creates contrast only behind the text, not across the whole photograph:

```css
/* === Problem 2: Replace per-slide overlay with localized text-side gradient ===
   Old rule: 180deg bottom-heavy gradient up to 0.82 opacity (too dark).
   New rule: left-to-right gradient covering only the left/text side,
   fading to transparent at centre-right. Text remains readable; right
   portion of photograph is fully clear. */

.jts-hero-slide__bg::after {
  background: linear-gradient(
    to right,
    rgba(0,0,0,0.65) 0%,
    rgba(0,0,0,0.30) 50%,
    rgba(0,0,0,0)    100%
  );
}
```

This overrides the existing Phase 3.1 rule. Because jambo.css is a single append-only file, this new rule must be placed **after** the Phase 3.1 block. It wins the cascade by order.

**Files:** `assets/css/jambo.css`  
**Verify:** Each slide's photograph is bright and clear on the right half. The left/text area has a subtle dark fade that improves text legibility. No heavy full-image darkness.

---

### 2-C. Remove the opacity/filter on slide content that was pushing brightness down

There is no `opacity`, `filter`, or `brightness` applied to `.jts-hero-slide__bg` itself (confirmed in investigation — the darkening is overlay-only). No CSS change needed here.

The `hero-layout1` background-size legacy rules in style.css (`background-size: 100% 100%`) are overridden by jambo.css for ≥1200px (`background-size: cover`). Those remain unchanged.

**Files:** None  
**Verify:** DevTools on `.jts-hero-slide__bg` shows no `filter`, `opacity`, or `brightness` properties on the element itself.

---

## Problem 3: Hero Content Refinement

### 3-A. Reduce hero H1 font size

The current `--text-hero: clamp(2.5rem, 6vw, 4.5rem)` reaches 72px on large screens and is confirmed as "too large" by the user. The `.hero-layout1 .sec-title` rule in jambo.css uses this variable directly.

Override the variable and the rule:

```css
/* === Problem 3: Reduce hero heading size ===
   Old --text-hero: clamp(2.5rem, 6vw, 4.5rem) = 40–72px.
   New:              clamp(2rem,   4vw, 3.5rem) = 32–56px.
   Keeps headings prominent without dominating the photograph. */

.hero-layout1 .sec-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
}
```

The mobile overrides in jambo.css at `@media (max-width: 575.98px)` and `@media (max-width: 430px)` target `.jts-hero-slide__content h1.sec-title` and remain unchanged — they already use appropriate mobile sizes (`clamp(1.6rem, 7vw, 2.2rem)`) and those rules are more specific than the new one, so they continue to win on small screens.

**Files:** `assets/css/jambo.css`  
**Verify:** At 1440px wide, the H1 is visibly smaller than before (~56px vs ~72px). Heading is prominent but the photograph is now the dominant visual. At 390 px, size is unchanged from before.

---

### 3-B. Adjust slide content alignment to vertical centre

The `.jts-hero-slide` rule currently uses `align-items: flex-end`, pinning content to the bottom third of each slide. Combined with the reduced heading and the search panel overlapping the bottom, this causes the text block to feel cramped. Change to `center`:

```css
/* === Problem 3: Vertically centre slide content ===
   Old: align-items: flex-end (content stuck to bottom).
   New: flex-end is kept for the slide container so the search panel
   doesn't obscure the content, but we add padding-bottom to clear it
   and shift the content block upward visually. */

.jts-hero-slide {
  align-items: center;                           /* was flex-end */
}

.jts-hero-slide__content {
  padding-bottom: calc(var(--space-3xl) + 80px); /* 64px + 80px search panel clearance */
  padding-top: var(--space-3xl);                 /* 64px */
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** On desktop, the headline and CTAs sit near the vertical centre of each slide, not pressed to the bottom. The search panel (positioned `bottom: 80px`) does not overlap the text content.

---

### 3-C. CTA button sizing — reduce oversized style6 padding

The `.vs-btn.style6` from style.css has `font-size: 20px; padding: 20px 40px`. These are outsized for the refined hero. Add an override:

```css
/* === Problem 3: Reduce hero CTA button size ===
   .vs-btn.style6 from style.css: font-size:20px, padding:20px 40px.
   Refined to match the cleaner token-based button sizing. */

.hero-layout1 .vs-btn.style6 {
  font-size: var(--text-btn);                    /* 0.9375rem = 15px */
  padding: 13px 28px;
  background-color: var(--color-accent);         /* #b05c14 — matches CTA system */
  border-radius: var(--radius-md);
}

.hero-layout1 .vs-btn.style6:hover {
  background-color: var(--color-accent-dark);    /* #8C4810 */
}

/* Outline-white CTA */
.hero-layout1 .vs-btn--outline-white {
  font-size: var(--text-btn);                    /* 0.9375rem */
  padding: 11px 26px;                            /* 2px less to account for 2px border */
}
```

Also adjust the CTA wrapper bottom margin from `mb-5` (48px) to something tighter — but `mb-5` is a Bootstrap utility in HTML. Add a CSS override instead:

```css
.hero-layout1 .jts-hero-slide__content .title-area .d-flex.mb-5 {
  margin-bottom: var(--space-xl) !important;     /* 32px, was 48px */
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** "Explore Safaris" and "Enquire Now" buttons are smaller and proportional to the text. Primary hero CTA is `#b05c14` amber-brown.

---

### 3-D. Swiper arrows and pagination — refine glassmorphism arrows

The existing `.jts-hero-prev` / `.jts-hero-next` rules already provide good glassmorphism arrow styling. The only adjustment needed is to make them slightly smaller on desktop (currently 48px) and to confirm the pagination pill-dot is visible against the lighter hero. Add:

```css
/* === Problem 3: Refine hero arrows and pagination on lighter hero ===
   Arrows: add a slightly stronger border to stay legible on bright photos.
   Pagination: dots use cream colour — ensure they remain visible. */

.jts-hero-prev,
.jts-hero-next {
  border-color: rgba(255,255,255,0.55);          /* slightly more opaque than the 0.4 default */
  background: rgba(0,0,0,0.20);                  /* dark tint rather than white tint */
}

.jts-hero-prev:hover,
.jts-hero-next:hover {
  background: rgba(0,0,0,0.42);
  border-color: rgba(255,255,255,0.80);
}

.hero-swiper-pagination .swiper-pagination-bullet {
  background: rgba(255,255,255,0.65);            /* slightly more visible on bright photo */
}

.hero-swiper-pagination .swiper-pagination-bullet-active {
  background: #fff;                              /* fully white active dot */
  width: 28px;                                   /* pill shape unchanged */
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** Arrows and pagination dots are legible against bright photographs. No colour bleed into the image. Clicking arrows advances slides.

---

### 3-E. main.js — no changes needed

The Swiper instance in the inline script at the bottom of `index.html` already includes:
- `pauseOnMouseEnter: true` in the autoplay config
- `prefersReduced ? false : { delay: 5500, ... }` guard for reduced-motion
- `speed: prefersReduced ? 0 : 1200` for the transition

No changes to `main.js` or the inline Swiper script are required.

---

## Problem 4: Search Panel Redesign

### 4-A. Remove the heavy outer `.search-box` container styling in jambo.css

The `style.css` rule for `.search-box` applies:
- `background: rgba(217,217,217,0.2)` outer translucent shell
- `backdrop-filter: blur(2px)` frosted glass
- `padding: 15px 16px` outer extra padding

The `style.css` rule for `.search-box form` applies:
- `background: rgba(var(--white-color-rgb), 0.95)` near-opaque inner white
- `border: 1px solid rgba(var(--white-color-rgb), 0.2)` white border
- `padding: 20px 35px` inner padding
- `grid-template-columns: repeat(4, minmax(0, 1fr))` grid layout

Override all of these in jambo.css to produce a clean single-layer white panel:

```css
/* === Problem 4: Search panel — remove layered container, single clean surface ===
   style.css .search-box: outer frosted glass shell with 15px 16px padding.
   style.css .search-box form: near-opaque white inner with 20px 35px padding.
   Both layers are replaced here with a single clean white/ivory surface. */

.search-box {
  background: transparent;                       /* remove grey outer shell */
  backdrop-filter: none;                         /* remove blur */
  padding: 0;                                    /* remove outer padding */
  border-radius: 0;
}

.search-box form {
  background: #ffffff;                           /* clean white — no opacity */
  border: none;                                  /* remove white border */
  border-radius: var(--radius-md);               /* 14px */
  padding: 20px 24px;                            /* reduced from 20px 35px */
  box-shadow: 0 8px 32px rgba(0,0,0,0.18);       /* single clear shadow */
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: end;
  gap: 0;
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** The search panel no longer shows the outer frosted-glass shell. Only one clean white box is visible, sitting on the hero photograph.

---

### 4-B. Reduce per-field padding and tighten the form group layout

The existing `form-group` inside `.search-box form` uses `padding: 0 24px` per group. Combined with the outer and inner padding, this totals 75px each side. Reduce to sensible spacing:

```css
/* === Problem 4: Search form field groups — reduce padding ===
   Per-field padding was 0 24px, totalling 75px per side with outer layers.
   Now outer layers are removed; keep 0 16px per field for internal spacing. */

.search-box form .form-group {
  padding: 8px 16px;
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.search-box form .form-group:first-child {
  padding-left: 8px;
  border-left: none;
}

.search-box form .form-group:last-child {
  padding-right: 8px;
  border-right: none;
}

/* Labels inside the search form */
.search-box form .form-label {
  color: var(--color-text-heading);              /* #1A2410 */
  font-size: 0.8125rem;
  font-weight: var(--fw-nav);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

/* Select dropdowns inside the search form */
.search-box form .form-select {
  border: none;
  background: transparent;
  color: var(--color-text-heading);
  font-size: 0.9375rem;
  font-weight: var(--fw-body-medium);
  padding: 4px 0;
  appearance: auto;
}

.search-box form .form-select:focus {
  box-shadow: none;
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: 2px;
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** The three select fields (Destination, Duration, Budget) and Search button sit in a clean single-row horizontal layout with a vertical divider line between each field. No excessive whitespace.

---

### 4-C. Style the Search button with `#b05c14` CTA colour

The submit button uses class `.vs-btn.style4`. style.css sizes it at `font-size: 20px; padding: 21px 33px; min-height: 57px` — oversized for this panel. Override for the search form context:

```css
/* === Problem 4: Search button — CTA amber, reduced sizing ===
   .vs-btn.style4 from style.css: font-size:20px, padding:21px 33px.
   Override within the search form to match CTA token and panel height. */

.search-box form .vs-btn.style4 {
  background-color: var(--color-accent);         /* #b05c14 */
  color: #fff;
  font-size: var(--text-btn);                    /* 0.9375rem */
  padding: 12px 24px;
  min-height: auto;
  border-radius: var(--radius-sm);               /* 8px */
  width: 100%;
  transition: background-color var(--transition-fast);
}

.search-box form .vs-btn.style4::before,
.search-box form .vs-btn.style4::after {
  display: none;                                 /* disable template pseudo-element flip effect */
}

.search-box form .vs-btn.style4:hover {
  background-color: var(--color-accent-dark);    /* #8C4810 */
  color: #fff;
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** The "Search" button is `#b05c14` amber-brown with white text. Hovering darkens it. Width fills its grid column.

---

### 4-D. Mobile responsive layout for the search panel

On mobile, the 4-column grid stacks to a single column. Add:

```css
/* === Problem 4: Search panel — mobile stacked layout ===
   Below 768px: single-column layout, fields stack vertically,
   each field gets a bottom border instead of a right border. */

@media (max-width: 767.98px) {
  .search-box form {
    grid-template-columns: 1fr;
    padding: 16px;
    gap: 0;
  }

  .search-box form .form-group {
    padding: 10px 8px;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }

  .search-box form .form-group:last-child {
    border-bottom: none;
    padding-top: 14px;
  }

  .search-box form .form-select {
    appearance: auto;
    padding: 6px 0;
  }

  .jts-hero-search-wrap {
    bottom: 40px;                                /* reduce from 80px on mobile */
  }
}

@media (max-width: 575.98px) {
  .jts-hero-search-wrap {
    bottom: 20px;
  }

  .search-box form {
    border-radius: var(--radius-sm);
  }
}
```

**Files:** `assets/css/jambo.css`  
**Verify:** At 390 px and 375 px, the search panel stacks with Destination, Duration, Budget, and Search button each on their own row. No horizontal overflow.

---

### 4-E. Confirm select elements and data connections are NOT touched

The three `<select>` elements in `index.html` — `#select-division`, `#search-duration`, `#search-budget` — and their `<option>` values are **not modified in any way**. The `hero-search-form` `id` and `action="#packages"` attribute are also left untouched. The CSS changes above target only visual properties (`background`, `border`, `padding`, `font-size`). The jQuery UI `selectmenu()` call in `main.js` for `#select-division` is unaffected.

**Files:** None  
**Verify:** The search form still filters the `#packages` section by selecting Destination, Duration, and Budget and clicking Search.

---

## Digest

### index.html

| Block | Change |
|---|---|
| `<div class="header-top-wrap">` block (inside `<header>` → `.sticky-wrapper`) | **Remove** entirely — this is the diagonal contact bar |
| Replace with `<div class="jts-top-bar">` | **Insert** before the main nav container row, with phone/email on left, social icons on right |
| `<select id="select-division">`, `<select id="search-duration">`, `<select id="search-budget">` | **Not touched** |
| `<form id="hero-search-form">` and its `action`, `id` attributes | **Not touched** |
| Swiper `<script>` at bottom of body | **Not touched** |

### assets/css/jambo.css

All changes are **appended** at the end of jambo.css, after the existing Phase 3.1 block. No existing rules are deleted or edited in-file — the cascade order means the new rules win by appearing later. Add a single clearly labelled block at the end:

| Selector / rule | Purpose |
|---|---|
| `.jts-top-bar` and children | New slim forest-green contact bar; hidden below 768px |
| `.vs-header.layout1 .menu-style1 > ul > li > a { padding: 28px 18px }` | Reduce excessive 56px nav link vertical padding |
| `.jts-header-cta, .jt-nav__cta { background: var(--color-accent) }` | CTA button to `#b05c14` |
| `#navbars .vs-btn.style10 { background-color: var(--color-accent) }` | Sticky nav CTA to `#b05c14` |
| `.hero-layout1::before { background: none }` | Remove full-image dark overlay |
| `.jts-hero-slide__bg::after { background: linear-gradient(to right, ...) }` | Localized left-side text gradient only |
| `.hero-layout1 .sec-title { font-size: clamp(2rem, 4vw, 3.5rem) }` | Reduce H1 from 72px max to 56px max |
| `.jts-hero-slide { align-items: center }` | Centre slide content vertically |
| `.jts-hero-slide__content { padding-bottom: calc(var(--space-3xl) + 80px) }` | Clear search panel overlap |
| `.hero-layout1 .vs-btn.style6 { ... }` | Reduce oversized CTA padding, apply `#b05c14` |
| `.hero-layout1 .vs-btn--outline-white { ... }` | Reduce outline CTA padding |
| `.jts-hero-prev, .jts-hero-next { border-color, background }` | Darken arrow tint for legibility on bright photo |
| `.hero-swiper-pagination` bullet overrides | Brighter dots on light hero |
| `.search-box { background: transparent; backdrop-filter: none; padding: 0 }` | Remove outer frosted shell |
| `.search-box form { background: #fff; border: none; padding: 20px 24px; box-shadow }` | Single clean white surface |
| `.search-box form .form-group { padding: 8px 16px; border-right }` | Field separators, reduced padding |
| `.search-box form .vs-btn.style4 { background-color: var(--color-accent) }` | Search button to `#b05c14` |
| `@media (max-width: 767.98px)` search panel mobile overrides | Single-column stacked layout |

### assets/js/main.js

**Not modified.** The Swiper config already has `pauseOnMouseEnter: true` and the `prefersReducedMotion` guard. GSAP scroll behaviour is correct. No JS changes are strictly necessary.

---

## Verification sequence

After implementing all changes, verify in this order:

1. Open `index.html` in a browser at 1440px.
2. **Header:** Confirm the diagonal espresso/orange band is gone. A slim forest-green bar with phone, email, and social icons appears at the very top.
3. **Nav:** Confirm the transparent overlay header is slimmer (28px link padding, not 56px). The "Book / Enquire" CTA is `#b05c14`.
4. **Hero brightness:** All three slides show clear, bright photographs. No heavy dark cast across the full image. Left side has a subtle gradient gradient; right side of image is fully clear.
5. **Hero heading:** H1 is visibly smaller than before (~56px at 1440px) but still prominent.
6. **Search panel:** A single clean white box with Destination, Duration, Budget, and Search. No frosted-glass outer layer. Search button is `#b05c14`.
7. Scroll to 300 px — `#navbars` slides in with an ivory background and the `#b05c14` CTA.
8. Resize to 390 px — search panel stacks vertically, mobile menu hamburger works, `jts-top-bar` is hidden.
9. Click the prev/next arrows — slides advance. Click Search with a destination selected — page scrolls to `#packages` and cards filter.
