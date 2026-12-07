# Implementation Plan — Phase 3.1: Premium Homepage Refinement

All file and line references are grounded in the investigation report, image inventory, and source files read during planning. The coder does not need to re-read source files for any item below.

---

## 1. Hero Slideshow — Per-slide unique content, arrows, pause-on-hover, reduced-motion

**What to do.**
Restructure the hero so each `swiper-slide` contains its own text, replace the shared `.jt-hero__content` text with per-slide markup, add prev/next arrow buttons, and update the inline Swiper config.

### 1a. HTML restructuring (index.html lines 371–467)

Replace the current structure (3 empty background-image slides + a single `.jt-hero__content` above them) with 3 self-contained slides. Each slide holds its own subtitle, H1, paragraph, and CTAs. The `.jt-hero__content` wrapper and the shared search box stay, but the title-area div moves inside each slide.

**Slide 1 — Flagship hero.**
- Image: `./assets/img/hero/hero-layout1-bg.jpg`
- Subtitle: "karibu kenya" (keep existing)
- H1: "Your Kenyan safari starts here"
- P: "Unforgettable Trails, Timeless Memories" (data.js `site.strapline`)
- CTA 1: `<a href="tours.html" class="vs-btn style6"><span>Explore Safaris</span></a>`
- CTA 2: `<a href="contact.html" class="vs-btn vs-btn--outline-white"><span>Enquire Now</span></a>`

**Slide 2 — Great Migration / Maasai Mara.**
- Image: `./assets/img/jts/wildebeest-migration.jpg` (move use from Services section to hero slide 2 — this displaces the most-repeated image to above-the-fold where it has the most impact)
- Subtitle: "maasai mara"
- H1: "Witness the Great Migration"
- P: "One and a half million wildebeest. The Mara River. July to October."
- CTA 1: `<a href="destination-details.html?destination=maasai-mara" class="vs-btn style6"><span>Explore the Mara</span></a>`
- CTA 2: `<a href="contact.html" class="vs-btn vs-btn--outline-white"><span>Plan This Trip</span></a>`

**Slide 3 — Northern Kenya / Samburu.**
- Image: `./assets/img/jts/rhino-scenery-tree-tsavo-west-national-park.jpg` (currently unused — excellent landscape)
- Subtitle: "tsavo west"
- H1: "Kenya beyond the well-worn path"
- P: "Rhino, leopard and old-growth trees in one of Kenya's wildest parks."
- CTA 1: `<a href="tours.html" class="vs-btn style6"><span>See All Safaris</span></a>`
- CTA 2: `<a href="contact.html" class="vs-btn vs-btn--outline-white"><span>Enquire Now</span></a>`

**New HTML structure for a single slide (apply the same pattern to all 3):**
```html
<div class="swiper-slide jts-hero-slide">
  <div class="jts-hero-slide__bg" style="background-image:url('./assets/img/hero/hero-layout1-bg.jpg')"></div>
  <div class="jts-hero-slide__content">
    <span class="sec-subtitle mb-0">karibu kenya</span>
    <h1 class="sec-title text-white-color">Your Kenyan safari starts here</h1>
    <p class="text-white-color mb-4">Unforgettable Trails, Timeless Memories</p>
    <div class="d-flex flex-wrap justify-content-center gap-3 mb-5">
      <a href="tours.html" class="vs-btn style6"><span>Explore Safaris</span></a>
      <a href="contact.html" class="vs-btn vs-btn--outline-white"><span>Enquire Now</span></a>
    </div>
  </div>
</div>
```

Move the Quick Search form (`.search-box` div, lines 403–460) **outside** the Swiper entirely. It stays in the outer `.jt-hero__content` wrapper directly below the `</div class="swiper hero-swiper">` closing tag at line 379, so it overlays all slides equally.

Remove the `<img class="fade-anim" … src="assets/img/icons/hero-sun.png">` decorative icon from inside the slide content (the `fade-anim` GSAP animation on it conflicts with Swiper slide transitions; remove it or move it to the outer wrapper). Keep it in the outer `.jt-hero__content` row above the Swiper if desired, but do not put it inside a swiper-slide.

Add two nav arrow buttons immediately inside the `.hero-layout1` section (after `.swiper.hero-swiper`):
```html
<button class="jts-hero-prev" aria-label="Previous slide">
  <i class="fa-solid fa-chevron-left"></i>
</button>
<button class="jts-hero-next" aria-label="Next slide">
  <i class="fa-solid fa-chevron-right"></i>
</button>
```

### 1b. Update the inline Swiper init script (index.html lines 1299–1311)

Replace the existing inline `<script>` with:
```js
(function () {
  if (!document.querySelector('.hero-swiper')) { return; }
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  new Swiper('.hero-swiper', {
    loop: true,
    speed: prefersReduced ? 0 : 1200,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    autoplay: prefersReduced ? false : {
      delay: 5500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: { el: '.hero-swiper-pagination', clickable: true },
    navigation: { prevEl: '.jts-hero-prev', nextEl: '.jts-hero-next' },
    a11y: { prevSlideMessage: 'Previous slide', nextSlideMessage: 'Next slide' }
  });
}());
```

### 1c. CSS for per-slide layout and arrows (jambo.css)

Add these rules in the `/* ===================== HERO ===================== */` block (after the existing `.hero-swiper-pagination` rules):

```css
/* Per-slide layout */
.jts-hero-slide {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-height: 100vh;
}
.jts-hero-slide__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  z-index: 0;
}
/* Per-slide gradient overlay — darker at bottom for text legibility */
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
.jts-hero-slide__content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding-bottom: var(--space-3xl);
  width: 100%;
}

/* Hero nav arrows */
.jts-hero-prev,
.jts-hero-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: var(--z-overlay);
  width: 48px;
  height: 48px;
  border: 1px solid rgba(255,255,255,0.4);
  border-radius: var(--radius-circle);
  background: rgba(255,255,255,0.12);
  color: #fff;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition-base), border-color var(--transition-base);
  backdrop-filter: blur(4px);
}
.jts-hero-prev { left: var(--space-lg); }
.jts-hero-next { right: var(--space-lg); }
.jts-hero-prev:hover,
.jts-hero-next:hover {
  background: rgba(255,255,255,0.28);
  border-color: rgba(255,255,255,0.7);
}
@media (max-width: 575.98px) {
  .jts-hero-prev { left: var(--space-sm); }
  .jts-hero-next { right: var(--space-sm); }
}
/* Reduced-motion: static on first slide, no crossfade */
@media (prefers-reduced-motion: reduce) {
  .jts-hero-slide__bg { transition: none !important; }
  .hero-swiper .swiper-wrapper { transition: none !important; }
}
```

**Files:** `index.html` (lines 371–467, 1299–1311), `assets/css/jambo.css`

**Verify:** Open index.html in a browser. The hero shows 3 different background images with 3 different headlines. Pagination dots are visible. Left/right arrows appear and advance/retreat slides. Hovering the hero pauses autoplay. Enabling OS reduced-motion setting shows no animated transitions.

---

## 2. Testimonials/Ratings audit — Remove the unsupported block

**What to do.**
The `.vs-services-box-style1.v2` block at index.html lines 863–887 renders "traveller feedback", "Travellers keep coming back to us", five static stars, and "Traveller Rating" with no data backing (confirmed: no `testimonials` array in data.js). Remove this entire block and replace it with a verifiable trust statement drawing on the company's advantages.

**Remove** the full `<div class="col-12 fade-anim">...</div>` block (lines 863–888 inclusive) that wraps the `.vs-services-box-style1.v2` element.

**Replace it** with:
```html
<div class="col-12 fade-anim">
  <div class="vs-services-box-style1 v2 jts-trust-statement">
    <div class="title-area text-center text-md-start">
      <span class="sec-subtitle text-white-color">why jambo trail</span>
      <h4 class="sec-title text-white-color">
        Customized safaris, clear pricing, local expertise
      </h4>
    </div>
    <div class="jts-advantage-pills mt-3" data-jts="advantages" data-jts-card="advantage-pill"></div>
    <img src="assets/img/icons/acacia-tree.png" alt="" class="eiffel-tower">
  </div>
</div>
```

Add the `advantage-pill` template to render.js is **not permitted** (render.js is off-limits). Instead, render the 5 advantage items as hardcoded HTML pills using the verified data.js `advantages` values:

```html
<div class="col-12 fade-anim">
  <div class="vs-services-box-style1 v2 jts-trust-statement">
    <div class="title-area text-center text-md-start">
      <span class="sec-subtitle text-white-color">why jambo trail</span>
      <h4 class="sec-title text-white-color">
        Customized safaris, clear pricing, local expertise
      </h4>
    </div>
    <ul class="jts-trust-pills custom-ul d-flex flex-wrap gap-2 mt-3">
      <li><span class="jts-trust-pill"><i class="fa-solid fa-sliders me-1"></i>Customized travel solutions</span></li>
      <li><span class="jts-trust-pill"><i class="fa-solid fa-tags me-1"></i>Competitive pricing</span></li>
      <li><span class="jts-trust-pill"><i class="fa-solid fa-map me-1"></i>In-depth destination knowledge</span></li>
      <li><span class="jts-trust-pill"><i class="fa-solid fa-handshake me-1"></i>Strong industry partnerships</span></li>
      <li><span class="jts-trust-pill"><i class="fa-solid fa-shield-check me-1"></i>Professional and reliable service</span></li>
    </ul>
    <img src="assets/img/icons/acacia-tree.png" alt="" class="eiffel-tower">
  </div>
</div>
```

Add CSS for `.jts-trust-pills` and `.jts-trust-pill` in jambo.css:
```css
.jts-trust-pill {
  display: inline-flex;
  align-items: center;
  padding: var(--space-xs) var(--space-md);
  border: 1px solid rgba(255,255,255,0.35);
  border-radius: var(--radius-pill);
  font-size: var(--text-small);
  color: #fff;
  background: rgba(255,255,255,0.08);
}
```

**Files:** `index.html` (lines 863–888), `assets/css/jambo.css`

**Verify:** Load index.html. Scroll to the Services / Why Choose section. The five-star block and "Travellers keep coming back to us" claim are gone. Five advantage pills appear instead. No JS errors in the console.

---

## 3. Visual hierarchy, section rhythm, background tokens

**What to do.**
Fix the sticky nav logo (white logo on cream background), fix the broken `vs-btn style-4` class, clean up inline styles in the CTA section, and add a visual break between the two consecutive dark sections (CTA and Services).

### 3a. Sticky nav logo (index.html)

Find the sticky nav `#navbars` logo slot. The investigation (line ~investigation section A) confirmed it uses `logo-light.png`. Search index.html for `id="navbars"` and within that element find `<img src="assets/img/logo-light.png"`. Change it to `<img src="assets/img/logo.png"` so the dark logo appears against the `--color-surface` background.

The header top-bar and hero-transparent nav logo slots keep `logo-light.png` (they appear on dark backgrounds and are correct).

### 3b. Fix `vs-btn style-4` → `style4` (index.html line 753)

Line 753: `<a class="vs-btn style-4 fade-anim" data-direction="top" href="tours.html">view packages</a>`
Change `style-4` to `style4`.

### 3c. Unify CTA button labels (index.html)

The header CTA reads "Book / Enquire" and the sticky nav reads "plan my trip". Change the sticky nav CTA at the `#navbars` element to read "Book / Enquire" so both CTAs match. (The sticky nav CTA uses class `vs-btn style10`.)

### 3d. Move inline styles in the CTA section to jambo.css (index.html lines 674, 678, 692, 700–710, 723)

These five inline styles exist in the `#cta` section:
1. Line 674: `style="color: var(--color-accent);"` on the subtitle span
2. Line 678: `style="color: rgba(255,255,255,0.8);"` on the intro paragraph
3. Line 692: `style="font-family: var(--font-heading); font-weight: var(--fw-heading);"` on the h4
4. Lines 700, 709, 718: `style="opacity:.8; font-size:var(--text-small);"` on each step description span
5. Line 723: `style="color: rgba(255,255,255,0.6); font-size: var(--text-small);"` on the click-to-call paragraph

Remove all five inline style attributes. Add these CSS rules to jambo.css:
```css
/* CTA section (#cta) typography utilities */
#cta .sec-subtitle { color: var(--color-accent); }
#cta .cta-intro     { color: rgba(255,255,255,0.80); }
#cta .cta-how-title {
  font-family: var(--font-heading);
  font-weight: var(--fw-heading);
}
#cta .jts-cta-step__text span {
  opacity: 0.80;
  font-size: var(--text-small);
  display: block;
}
#cta .cta-call-line {
  color: rgba(255,255,255,0.60);
  font-size: var(--text-small);
}
#cta .cta-call-line a { color: var(--theme-color); }
```

Add `class="cta-intro"` to the `<p>` on line 678, `class="cta-how-title"` to the `<h4>` on line 692, and `class="cta-call-line"` to the `<p>` on line 723.

### 3e. Visual break between consecutive dark sections

The CTA section (`--color-bg-dark`: `#1A2E1E`) and the Services section (`bg-second-theme-color`: `#3a2712`) are adjacent dark sections with no transition. Add a 4px top border to the Services section using the accent color:

In jambo.css, add:
```css
.vs-services-style1.bg-second-theme-color {
  border-top: 4px solid var(--color-accent);
}
```

**Files:** `index.html` (multiple lines as noted), `assets/css/jambo.css`

**Verify:** Load index.html. Sticky nav shows dark logo readable on cream background. The "view packages" button in Services has correct forest-green fill. CTA section has no inline style attributes. Services section has a thin accent top border.

---

## 4. Package cards — image ratio, dual CTAs, card height

**What to do.**
Increase card image height from 240px to 300px for a more premium card at desktop. The `package-slide` template in render.js is off-limits, so apply the height change via jambo.css only. Add an "Enquire" CTA alongside "View Details" via a CSS/JS approach since render.js cannot be changed.

### 4a. Card image height (jambo.css)

Find the existing rule `.tour-package-box .tour-package-thumb img { height: 240px; }` in jambo.css and change to `height: 300px`. At 768px and below, set it to `220px`:
```css
.tour-package-box .tour-package-thumb img { height: 300px; object-fit: cover; }
@media (max-width: 991.98px) {
  .tour-package-box .tour-package-thumb img { height: 220px; }
}
```

### 4b. Dual CTAs on package cards (main.js)

Since render.js is off-limits, inject the second CTA after the packages Swiper is populated. The `package-slide` template emits one `<a>` with class `vs-btn style4` linking to `p.url` (destination-details.html?package={{id}}). That existing anchor is the "View Details" CTA.

Add this block to main.js, after the `tourPackageSlider` Swiper init block (after the closing `}` of the `if (tourPackageSlider && …)` guard):

```js
// Inject "Enquire" CTA button into each package card after render.js populates the Swiper
(function injectPackageEnquireCta() {
  function inject() {
    var cards = document.querySelectorAll('.tour-package-box .package-action-wrap');
    if (!cards.length) {
      var wrapper = document.querySelector('.tour-package-slider .swiper-wrapper');
      if (!wrapper || !wrapper.children.length) {
        // Render not complete yet — wait
        setTimeout(inject, 150);
        return;
      }
    }
    document.querySelectorAll('.tour-package-box').forEach(function(box) {
      if (box.querySelector('.jts-pkg-enquire')) return; // already injected
      var existingCta = box.querySelector('.vs-btn');
      if (!existingCta) return;
      // Rename existing CTA to "View Details" if it still reads default
      if (existingCta.textContent.trim().toLowerCase() === 'enquire now') {
        existingCta.innerHTML = '<span>View Details</span>';
      }
      var href = existingCta.getAttribute('href') || '';
      var pkgId = '';
      var match = href.match(/package=([^&]+)/);
      if (match) pkgId = match[1];
      var enquireHref = pkgId ? 'contact.html?package=' + pkgId : 'contact.html';
      var enquireBtn = document.createElement('a');
      enquireBtn.href = enquireHref;
      enquireBtn.className = 'vs-btn vs-btn--outline jts-pkg-enquire mt-2';
      enquireBtn.innerHTML = '<span>Enquire</span>';
      existingCta.parentNode.insertBefore(enquireBtn, existingCta.nextSibling);
    });
  }
  setTimeout(inject, 400);
}());
```

Add CSS for the outline button in jambo.css:
```css
.tour-package-box .jts-pkg-enquire {
  display: block;
  width: 100%;
  text-align: center;
  margin-top: var(--space-sm);
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  background: transparent;
}
.tour-package-box .jts-pkg-enquire:hover {
  background: var(--color-primary);
  color: #fff;
}
```

### 4c. Card hover effect (jambo.css)

Add a subtle lift and shadow on package card hover:
```css
.tour-package-box {
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}
.tour-package-box:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}
```

**Files:** `assets/css/jambo.css`, `assets/js/main.js`

**Verify:** Load index.html. Package card images are taller. Each card shows a "View Details" button and an "Enquire" outline button below it. Hovering a card shows a slight lift. No console errors.

---

## 5. Destination cards — gradient overlay, hover zoom, Explore link

**What to do.**
The `destination-tile` template renders `.destination-box` cards. The investigation confirmed the per-slide `.destination-box-2` rules (with `height: 342px`, scrim gradient, hover zoom) only apply to `.destination-box-2`, not `.destination-box`. Apply equivalent rules to `.destination-box` in jambo.css.

Add to jambo.css:
```css
/* Destination card — apply premium treatment to destination-box (homepage tiles) */
.destination-box .destination-thumb {
  overflow: hidden;
  border-radius: var(--radius-md);
}
.destination-box .destination-thumb img {
  height: 342px;
  width: 100%;
  object-fit: cover;
  transition: transform 0.55s var(--easing-default);
}
.destination-box:hover .destination-thumb img {
  transform: scale(1.07);
}
/* Bottom gradient scrim for destination name legibility */
.destination-box .destination-thumb {
  position: relative;
}
.destination-box .destination-thumb::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 55%;
  background: linear-gradient(
    to top,
    rgba(26,46,30,0.72) 0%,
    rgba(26,46,30,0.0) 100%
  );
  pointer-events: none;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
}
/* Explore link — make it visually prominent */
.destination-box .destination-content a.icon-btn,
.destination-box .destination-content .vs-btn {
  font-weight: var(--fw-nav);
  color: var(--color-accent);
  text-decoration: none;
  transition: color var(--transition-fast);
}
.destination-box .destination-content a.icon-btn:hover,
.destination-box .destination-content .vs-btn:hover {
  color: var(--theme-color);
}
@media (max-width: 991.98px) {
  .destination-box .destination-thumb img { height: 260px; }
}
@media (max-width: 575.98px) {
  .destination-box .destination-thumb img { height: 220px; }
}
```

**Files:** `assets/css/jambo.css`

**Verify:** Load index.html. Destination cards show images at 342px height with a scrim gradient at the bottom. Hovering a card zooms the image slightly. The Explore link is in accent color.

---

## 6. Activities section — editorial layout (5-card grid)

**What to do.**
The activities section uses `data-jts-col="col-md-6 col-lg-4"` which renders 5 cards in a 3-column grid (3 + 2). The last row has 2 centered cards in a 3-column grid, which looks unbalanced. Fix via CSS to make the last card span the remaining space on the second row.

The grid container is `div.row.gy-4.jts-stagger` on index.html line 576, with render.js wrapping each card in `col-md-6 col-lg-4`. Since render.js is off-limits, use the CSS nth-child approach:

```css
/* Activities: 5-card grid — promote the 5th card to a wider column */
#activities .row.jts-stagger > div:nth-child(4),
#activities .row.jts-stagger > div:nth-child(5) {
  flex: 0 0 50%;
  max-width: 50%;
}
@media (min-width: 992px) {
  #activities .row.jts-stagger > div:nth-child(4),
  #activities .row.jts-stagger > div:nth-child(5) {
    flex: 0 0 33.3333%;
    max-width: 33.3333%;
  }
}
@media (max-width: 767.98px) {
  #activities .row.jts-stagger > div:nth-child(4),
  #activities .row.jts-stagger > div:nth-child(5) {
    flex: 0 0 100%;
    max-width: 100%;
  }
}
```

Also add card hover consistent with package cards:
```css
.activities-box {
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.activities-box:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}
```

**Files:** `assets/css/jambo.css`

**Verify:** Load index.html. Activities section shows 5 cards without an awkward single-card last row at mobile and 3+2 layout at desktop.

---

## 7. Gallery — grid composition, captions, Magnific Popup

**What to do.**
Fix the two content-mismatched gallery captions and update the HTML `title` attributes that Magnific Popup uses as lightbox captions.

### 7a. Caption and image changes (index.html lines 594–660)

The gallery is hardcoded (5 images). Make these two changes:

**Image 3 (line 623–632):** Currently `horse-riding.jpg` with caption "on the road" and title "On the road".
- Change caption to: "on the trail" (more accurate for horse riding; keeps the editorial style)
- Change `alt` to: `"Horse riding at the Kenyan coast"`
- Change lightbox `title` attribute to: `"On the trail — Jambo Trail Safaris"`

**Image 4 (line 634–644):** Currently `tour-buses.jpg` with caption "adrenaline".
- Change caption from "adrenaline" to "on safari"
- Change lightbox `title` from "Adrenaline — Jambo Trail Safaris" to "On safari — Jambo Trail Safaris"
- Change `alt` to: `"Our safari fleet"`

No image swaps in the gallery — `camel-caravan.jpg` or `rhino-scenery-tree-tsavo-west-national-park.jpg` are used for the hero slides (item 1); reusing them in the gallery would create new repetition. The existing 5 gallery images are distinct from each other.

### 7b. Magnific Popup config (main.js line 1084)

The `.destination-gallery` block at main.js line 1084 is already correctly configured (`delegate: "a"`, `type: "image"`, `gallery.enabled: true`, `titleSrc` function reading `title` attribute). No changes needed to the config — the caption fix in 7a flows through automatically via the updated `title` attributes.

**Files:** `index.html` (lines 623–644), `assets/js/main.js` (no change needed)

**Verify:** Load index.html. Gallery shows "on the trail" and "on safari" captions. Opening the lightbox shows the corrected caption text.

---

## 8. Why Choose / Trust section — keep verified, remove unverified

This is covered by item 2 (remove the star-rating block) and no additional changes are needed to the Awards section. The three award tiles (Licensed Tour Operator, Kenyan Driver-Guides, Clear Pricing in KSh) and the five advantages row are verified and stay unchanged.

The `.google-reviewed` widget at index.html line 912 is factually correct (displays "Nairobi / 24/7 Safari support on WhatsApp") and stays unchanged — it does not display any review data or false rating.

No additional changes to this section.

---

## 9. Booking CTA — visual refinement, step icons, contact details

**What to do.**
The 3-step booking flow (Tell us your dates / Get a written quote / Pay a deposit) is structurally complete. Improve visual presentation of the steps and confirm contact details are correctly wired.

### 9a. Step visual enhancement (jambo.css)

The steps use `.jts-cta-step` and `.jts-cta-step__icon`. Add visual polish:

```css
.jts-cta-step {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
  padding: var(--space-md) 0;
  border-bottom: 1px solid rgba(255,255,255,0.12);
}
.jts-cta-step:last-of-type { border-bottom: none; }
.jts-cta-step__icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-circle);
  background: rgba(255,255,255,0.10);
  border: 1px solid rgba(255,255,255,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent);
  font-size: 1.1rem;
}
.jts-cta-step__text strong {
  color: #fff;
  font-size: 1rem;
  display: block;
  margin-bottom: var(--space-xs);
}
```

### 9b. Verified contact values (index.html lines 683–686, 725)

All three contact values are already verified correct in data.js:
- WhatsApp: `https://wa.me/254711163396` ✅ (line 684 — keep as-is)
- Phone href: `tel:+254711163396` ✅ (line 725 — keep as-is)
- Phone display: `+254 711 163 396` ✅ (line 725 — keep as-is)
- Email is not displayed in this section (only in footer — keep as-is)

No changes needed to the contact values.

**Files:** `assets/css/jambo.css`

**Verify:** Load index.html. The 3 steps in the CTA section have visible icon circles, separator lines, and correct spacing. WhatsApp and phone links work.

---

## 10. Navigation — logo fix, transparent-on-hero behavior, mobile CTA labels

This is covered in item 3a (sticky nav logo) and item 3c (CTA label unification). The existing transparent-on-hero behavior works via `jts-nav-transparent` class on the header element, and the sticky nav appears via the GSAP ScrollTrigger at `top+=300` (main.js line 05 Data Navbar Stick block). No additional JS changes are needed for this logic.

**Additional nav fix:** The mobile drawer (`.vs-menu-wrapper`) uses `logo.png` (confirmed in investigation section A). Keep it as-is — the dark logo is correct for the light sidebar background.

**Files:** `index.html` (sticky nav logo — same change as item 3a)

**Verify:** Load index.html at ≥992px. As you scroll down, the sticky nav appears with the dark logo readable on the cream background. At <992px, the mobile CTA bar shows "WhatsApp" and "Enquire".

---

## 11. Footer — social links marked pending, contact details

**What to do.**
The footer social links point to bare domain roots (`https://www.facebook.com/`, `https://x.com/`, etc.) — not real company profile URLs. Add a visual `data-pending` indicator and an `aria-label` to each. No real URLs exist in data.js; do not fabricate them.

### 11a. Social links in footer (index.html lines 1102–1108)

Add `data-pending="social"` attribute and `title` to each social link to signal they are placeholders:
```html
<li><a href="https://www.facebook.com/" data-pending="social" title="Facebook — link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a></li>
<li><a href="https://x.com/" data-pending="social" title="X / Twitter — link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-x-twitter"></i></a></li>
<li><a href="https://www.instagram.com/" data-pending="social" title="Instagram — link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i></a></li>
<li><a href="https://www.youtube.com/" data-pending="social" title="YouTube — link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-youtube"></i></a></li>
```

Also apply the same `data-pending="social"` to the top-bar social links in the header (search for `https://x.com/`, `https://www.facebook.com/`, `https://www.linkedin.com/` in the header top bar).

### 11b. Verified contact details in footer CTA band (index.html lines 1063–1075)

All contact details use `data-jts-text` and `data-jts-href` attributes that render from data.js at runtime. The verified values:
- Address: `site.addressLine` → "Applewood, Ngong Road, Nairobi, Kenya" ✅
- Email: `site.email` → "info@jambotrailsafaris.com" ✅
- Phone: `site.phone` → "+254 711 163 396" ✅

No changes needed to these fields.

**Files:** `index.html` (lines 1102–1108, header top-bar social links)

**Verify:** Load index.html. All footer social links have `data-pending="social"` attribute and tooltip titles. Footer contact band shows the correct Applewood/Ngong Road address and +254 711 163 396 number.

---

## 12. Full consistency audit — token and class fixes

**What to do.**
Apply all remaining consistency changes identified in the investigation, section by section.

### 12a. `#activities` section — replace hardcoded background inline style with CSS class

Line 562: `<section id="activities" class="space" style="background-color: var(--color-cream);">`
Change to: `<section id="activities" class="space bg-cream">`

Add `.bg-cream { background-color: var(--color-cream); }` to jambo.css if it does not already exist. (It was planned in Phase 2; verify with a grep before adding to avoid a duplicate.)

### 12b. Services section image repetition — replace `guides.jpg` on the Game Drives tile

Line 815: The Game Drives tile (`vs-services-box-style1` on the right column) uses `wildebeest-migration.jpg`. With wildebeest-migration now on hero slide 2, replace this tile's image with `rhino-scenery-tree-tsavo-west-national-park.jpg` if that is not already on a hero slide (it is on slide 3). Use `camel-caravan.jpg` instead — it is currently unused and appropriate for a "Game Drives" tile showing open-country wildlife.

Change line 815:
```html
<img src="assets/img/jts/camel-caravan.jpg" alt="Game drives in Northern Kenya" class="w-100">
```

The "Support 24/7" tile (line 760, `guides.jpg`) and "Local Guides" tile (line 841, `guides.jpg`) both use the same image. Replace one of them. Change the "Support 24/7" tile to `dining-table.jpg` (available, unused, conveys a hospitality/consultation tone):
```html
<!-- Support 24/7 tile, line 760 -->
<img src="assets/img/jts/dining-table.jpg" alt="Safari planning and support" class="w-100" loading="lazy">
```

### 12c. Section heading tag audit

All section `<h2>` and `<h5>` headings use correct tags and the investigation found no heading hierarchy violations. The only issue was `<h4>` for "How it works" in the CTA section — this is correct (sub-heading below an H2 on the same section). No tag changes required.

### 12d. Background token sequence

Current sequence after fixes: forest-green-tint (destinations) → white (packages) → cream (activities) → no-bg gallery → dark-forest CTA → `border-top` break → espresso Services → off-white Awards → white Blog.

Add a subtle bottom padding increase between the gallery and the CTA section to prevent the visual jump from no-background to dark:
```css
#gallery.vs-destination-gallery-style1 { margin-bottom: 0; }
#cta.space { padding-top: var(--space-3xl); }
```

### 12e. `.google-reviewed` widget rename in CSS comments only

The class name `.google-reviewed` in jambo.css is misleading (it displays "Nairobi / 24/7", not a Google review). Do not rename the class (it comes from style.css and changing it would break existing rules). Add a CSS comment above the `.google-reviewed` rules in jambo.css:
```css
/* .google-reviewed: re-purposed as a "Nairobi HQ / 24/7 Support" badge — no Google review data */
```

**Files:** `index.html` (line 562, lines 760, 815), `assets/css/jambo.css`

**Verify:** Load index.html. Activities section has no inline background style attribute. Services section has three distinct images across its four tiles (no two tiles share an image). `.bg-cream` class renders the cream background correctly.

---

## 13. Responsive — breakpoint fixes

**What to do.**
Add breakpoint-specific overrides in jambo.css to fix the specific issues identified.

```css
/* ===================== RESPONSIVE FIXES — Phase 3.1 ===================== */

/* 1920px: hero content column is too narrow at max-width — widen text column */
@media (min-width: 1800px) {
  .hero-layout1 .col-xxl-7 { flex: 0 0 60%; max-width: 60%; }
  .jts-hero-slide__content { padding-bottom: var(--space-2xl); }
}

/* 1440px: package Swiper cards — ensure 3 cards fit without overflow */
@media (min-width: 1200px) and (max-width: 1439px) {
  .tour-package-box .tour-package-thumb img { height: 260px; }
}

/* 768px: gallery grid — stack gallery tiles to avoid 50/50 split feeling cramped */
@media (max-width: 767.98px) {
  #gallery .col-lg-6 { flex: 0 0 100%; max-width: 100%; }
  #gallery .col-sm-6 { flex: 0 0 50%; max-width: 50%; }
  #gallery .destination-gallery-box { min-height: 200px; }
}

/* 390px / 375px: hero text sizing */
@media (max-width: 430px) {
  .jts-hero-slide__content h1.sec-title {
    font-size: clamp(1.6rem, 7vw, 2.2rem);
    line-height: 1.25;
  }
  .jts-hero-slide__content .sec-subtitle {
    font-size: 0.7rem;
  }
  /* Quick search form stacks cleanly on 375px */
  .hero-layout1 .search-box form .form-group {
    flex: 0 0 100%;
    max-width: 100%;
  }
}

/* 390px: footer CTA band — stack contact items vertically */
@media (max-width: 430px) {
  .footer-cta .cta-contact-items { flex-direction: column; gap: var(--space-md); }
  .footer-cta .contact-item { flex-direction: column; align-items: flex-start; }
}

/* General: prevent horizontal overflow at all sizes */
.hero-layout1,
#destinations,
#packages,
#activities,
#gallery {
  overflow-x: hidden;
}
```

**Files:** `assets/css/jambo.css`

**Verify:** Open index.html in browser DevTools. At 375px and 390px, hero headline is readable and does not overflow. At 768px, gallery tiles do not create a single very-narrow column. At 1920px, hero content column is not confined to a narrow central band.

---

## 14. Performance — lazy loading on below-fold images

**What to do.**
Add `loading="lazy"` to every `<img>` tag below the fold. The hero images (all three `.jts-hero-slide__bg` elements are CSS background-image, not `<img>` tags — no action needed there). The `booking-avatar.png` in the hero is an `<img>` but it is above the fold.

Add `loading="lazy"` to these `<img>` tags in index.html (all are below the fold):

| Line | Image | Section |
|------|-------|---------|
| 598 | `group-friends.jpg` | Gallery |
| 612 | `group-departure.jpg` | Gallery |
| 624 | `horse-riding.jpg` | Gallery |
| 636 | `tour-buses.jpg` | Gallery |
| 648 | `pool-friends.jpg` | Gallery |
| 760 | `dining-table.jpg` (after item 12c change) | Services |
| 785 | `tour-buses.jpg` | Services |
| 815 | `camel-caravan.jpg` (after item 12b change) | Services |
| 841 | `guides.jpg` | Services |
| 898–900 | `awards-icon-1.png`, `awards-icon-2.png` | Awards |
| 914 | `based-in-kenya.png` | Awards |

For images rendered by render.js (destination cards, package cards, activity cards, blog cards) — render.js is off-limits. Those `<img>` elements are created by the template functions in render.js; lazy-loading them requires adding `loading="lazy"` inside the template strings. Since render.js cannot be modified, add a one-time JS enhancement in main.js instead:

```js
// Add loading="lazy" to all below-fold render.js images after render completes
(function lazyLoadRenderedImages() {
  function applyLazy() {
    var sections = ['#destinations', '#packages', '#activities', '#blog'];
    sections.forEach(function(sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      el.querySelectorAll('img:not([loading])').forEach(function(img) {
        img.setAttribute('loading', 'lazy');
      });
    });
  }
  // Run after render.js has had time to populate the DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(applyLazy, 300); });
  } else {
    setTimeout(applyLazy, 300);
  }
}());
```

**Files:** `index.html` (lines listed above), `assets/js/main.js`

**Verify:** Load index.html. Open DevTools → Network → Img filter. Scroll down slowly. Gallery images, Services images, and Awards icons do not load until they enter the viewport. Render.js images (destination cards, package cards) also have `loading="lazy"` applied.

---

## Digest

### index.html

| Block | Lines | Change | Covered by |
|---|---|---|---|
| Hero Swiper slides | 373–379 | Restructure to 3 self-contained slides with per-slide `jts-hero-slide__bg` + `jts-hero-slide__content`; images: `hero-layout1-bg.jpg`, `wildebeest-migration.jpg`, `rhino-scenery-tree-tsavo-west-national-park.jpg` | Item 1a |
| Hero content wrapper | 380–464 | Move Quick Search form outside Swiper; remove decorative icon from inside slide; add hero prev/next arrow buttons | Item 1a |
| Hero Swiper init script | 1299–1311 | Replace with updated config: `pauseOnMouseEnter`, navigation arrows, `prefers-reduced-motion` guard | Item 1b |
| Activities section open tag | 562 | Remove inline `style="background-color: var(--color-cream);"`, add class `bg-cream` | Item 12a |
| Gallery caption "adrenaline" | 638 | Change to "on safari"; update `title` on `<a>` | Item 7a |
| Gallery caption "on the road" | 626 | Change to "on the trail"; update `alt` and `title` | Item 7a |
| Gallery images | 598–656 | Add `loading="lazy"` to all 5 gallery `<img>` tags | Item 14 |
| CTA subtitle span | 674 | Remove `style="color: var(--color-accent);"` | Item 3d |
| CTA intro paragraph | 678 | Remove inline style, add class `cta-intro` | Item 3d |
| CTA h4 "How it works" | 692 | Remove inline style, add class `cta-how-title` | Item 3d |
| CTA step description spans | 700, 709, 718 | Remove inline `style="opacity:.8;…"` from each | Item 3d |
| CTA click-to-call paragraph | 723 | Remove inline style, add class `cta-call-line` | Item 3d |
| Services "vs-btn style-4" | 753 | Change `style-4` to `style4` | Item 3b |
| Services Support 24/7 image | 760 | Change `guides.jpg` to `dining-table.jpg`, add `loading="lazy"` | Items 12b, 14 |
| Services Game Drives image | 815 | Change `wildebeest-migration.jpg` to `camel-caravan.jpg`, add `loading="lazy"` | Items 12b, 14 |
| Services Local Guides image | 841 | Add `loading="lazy"` | Item 14 |
| Services Tour Buses image | 785 | Add `loading="lazy"` | Item 14 |
| Traveller feedback block | 863–888 | Remove entire block; replace with `jts-trust-statement` hardcoded pills | Item 2 |
| Awards icon images | 898–900, 914 | Add `loading="lazy"` | Item 14 |
| Sticky nav logo | `#navbars` logo slot | Change `logo-light.png` to `logo.png` | Item 3a |
| Sticky nav CTA label | `#navbars` CTA `<a>` | Change "plan my trip" to "Book / Enquire" | Item 3c |
| Footer social links | 1102–1108 | Add `data-pending="social"` and `title` to each | Item 11a |
| Header top-bar social links | (search `https://x.com/`, etc.) | Add `data-pending="social"` | Item 11a |

### assets/css/jambo.css

| Block | Change | Covered by |
|---|---|---|
| Hero section block | Add `.jts-hero-slide`, `.jts-hero-slide__bg`, `.jts-hero-slide__bg::after`, `.jts-hero-slide__content`, `.jts-hero-prev`/`.jts-hero-next` rules | Item 1c |
| Services section | Add `border-top: 4px solid var(--color-accent)` to `.vs-services-style1.bg-second-theme-color` | Item 3e |
| CTA section | Add `#cta .sec-subtitle`, `.cta-intro`, `.cta-how-title`, `.jts-cta-step__text span`, `.cta-call-line` rules | Item 3d |
| CTA step icons | Add `.jts-cta-step`, `.jts-cta-step__icon`, `.jts-cta-step__text strong` rules | Item 9a |
| Package cards | Change `.tour-package-box .tour-package-thumb img` height 240px → 300px; add hover lift/shadow; add `.jts-pkg-enquire` button styles | Items 4a, 4c |
| Destination cards | Add `.destination-box .destination-thumb img` height/zoom/scrim rules | Item 5 |
| Activities layout | Add nth-child rules for 5-card grid; add `.activities-box` hover | Item 6 |
| Gallery break | Add `#cta.space { padding-top: var(--space-3xl); }` | Item 12d |
| Utility | Add `.bg-cream` rule if not already present; add `.jts-trust-pill` rules | Items 12a, 2 |
| Responsive fixes | Add `@media` blocks for 1800px+, 1200–1439px, 768px, 390/375px | Item 13 |
| Comment | Add misleading-classname comment above `.google-reviewed` | Item 12e |

### assets/js/main.js

| Block | Change | Covered by |
|---|---|---|
| After `tourPackageSlider` Swiper init | Add `injectPackageEnquireCta()` IIFE | Item 4b |
| After existing init blocks | Add `lazyLoadRenderedImages()` IIFE | Item 14 |

**Build command:** No build step — static files; open index.html directly in browser.

**Verification commands:**
- Open `index.html` in a browser (Chrome or Edge recommended).
- Use DevTools → Console: confirm zero JS errors on load.
- Use DevTools → Network → Img: confirm below-fold images load lazily.
- Use DevTools → Toggle device toolbar at 375px, 390px, 768px, 1440px, 1920px for each responsive check.
- Manually advance hero slides with arrow clicks and check per-slide headlines.
- Enable OS "Reduce motion" and confirm Swiper stops animating.
- Scroll to Services section and confirm no stars/rating claim visible.
