# Jambo Trail Safaris — Animation Investigation Report

---

## 1. GSAP / ScrollTrigger initialisation code in main.js

All GSAP code lives inside the `(function($){ "use strict"; … })(jQuery);` IIFE at the top of main.js, except the Odometer init and mouse-move helper, which sit **outside** that IIFE at the bottom of the file.

### 1-A. Register plugins (line 1 of IIFE)
```js
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
```

### 1-B. Button bounce (`.btn-trigger` / `.btn-bounce`)
```js
if ($(".btn-trigger").length > 0) {
  gsap.set(".btn-bounce", { y: -100, opacity: 0 });
  var mybtn = gsap.utils.toArray(".btn-bounce");
  mybtn.forEach((btn) => {
    var $this = $(btn);
    gsap.to(btn, {
      scrollTrigger: {
        trigger: $this.closest(".btn-trigger"),
        start: "top center",
        markers: false,
      },
      duration: 1,
      ease: "bounce.out",
      y: 0,
      opacity: 1,
    });
  });
}
```

### 1-C. `.fade_bottom` fade-up
```js
if ($(".fade_bottom").length > 0) {
  gsap.set(".fade_bottom", { y: 100, opacity: 0 });
  const fadeArray = gsap.utils.toArray(".fade_bottom");
  fadeArray.forEach((item, i) => {
    let fadeTl = gsap.timeline({
      scrollTrigger: { trigger: item, start: "top center+=400" },
    });
    fadeTl.to(item, { y: 0, opacity: 1, ease: "power2.out", duration: 1.5, stagger: { each: 0.2 } });
  });
}
```

### 1-D. `.fade_left` / `.fade_right` directional fades
```js
// fade_left
gsap.set(".fade_left", { x: -100, opacity: 0 });
fadeTl.to(item, { x: 0, opacity: 1, ease: "power2.out", duration: 2.5 });

// fade_right
gsap.set(".fade_right", { x: 100, opacity: 0 });
fadeTl.to(item, { x: 0, opacity: 1, ease: "power2.out", duration: 2.5 });
// Both: scrollTrigger start: "top center+=100"
```

### 1-E. `.title-anim` — SplitText line rotation
```js
let splitTitleLines = gsap.utils.toArray(".title-anim");
splitTitleLines.forEach((splitTextLine) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: splitTextLine, start: "top 90%", end: "bottom 60%",
      scrub: false, markers: false, toggleActions: "play none none none",
    },
  });
  const itemSplitted = new SplitText(splitTextLine, { type: "words, lines" });
  gsap.set(splitTextLine, { perspective: 400 });
  itemSplitted.split({ type: "lines" });
  tl.from(itemSplitted.lines, {
    duration: 1, delay: 0.3, opacity: 0, rotationX: -80,
    force3D: true, transformOrigin: "top center -50", stagger: 0.1,
  });
});
```

### 1-F. `.char-animation` — SplitText char scatter
```js
if ($(".char-animation").length > 0) {
  const itemSplitted = new SplitText(splitTextLine, { type: "chars, words" });
  gsap.set(splitTextLine, { perspective: 300 });
  tl.from(itemSplitted.chars, {
    duration: 1, delay: 0.5, x: 100, autoAlpha: 0, stagger: 0.05,
  });
  // scrollTrigger: start "top 90%", end "bottom 60%", toggleActions "play none none none"
}
```

### 1-G. `.move-anim` — SplitText line rotation (identical shape to .title-anim)
```js
let text_animation = gsap.utils.toArray(".move-anim");
// scrollTrigger: start "top 85%", toggleActions "play none none none"
// SplitText type: "lines", perspective: 400
// tl.from: duration 1, opacity 0, rotationX -80, force3D true, stagger 0.1
// delay read from data-delay attribute (default 0.1)
```

### 1-H. `.fade-anim` — data-attribute driven fade
```js
let fadeArray_items = document.querySelectorAll(".fade-anim");
// Reads: data-offset (default 50), data-duration (default 1.15),
//        data-direction (default "bottom"), data-on-scroll (default 1),
//        data-delay (default 0.15), data-ease (default "power2.out")
// scrollTrigger: start "top 85%" (when data-on-scroll == 1)
// gsap.from(item, animation_settings)
```

### 1-I. Back To Top button (`#navbars`)
```js
const btt = document.querySelector(".scrollToTop");
gsap.set(btt, { autoAlpha: 0, y: 50 });
gsap.to(btt, {
  autoAlpha: 1, y: 0,
  scrollTrigger: { trigger: "body", start: "top -20%", end: "top -20%", toggleActions: "play none reverse none" },
});
```

### 1-J. Sticky `#navbars` scroll-in animation
```js
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#navbars",
    start: "top+=300",
    end: "+=1",
    toggleActions: "play none none none",
    scrub: 1,
    duration: 0.2,
  },
});
gsap.set("#navbars", { opacity: 0, visibility: "hidden", y: -100 });
tl.to("#navbars", { opacity: 1, visibility: "visible", y: 0, duration: 0.2, ease: "power2.out" });
```

### 1-K. `.reveal` image wipe animation
```js
if ($(".reveal").length) {
  let tl = gsap.timeline({ scrollTrigger: { trigger: container, toggleActions: "play none none none" } });
  tl.set(container, { autoAlpha: 1 });
  tl.from(container, 1.5, { xPercent: -100, ease: Power2.out });
  tl.from(image, 1.5, { xPercent: 100, scale: 1.3, delay: -1.5, ease: Power2.out });
}
```

### 1-L. `.vs-gsap-img-parallax` image parallax
```js
gsap.utils.toArray(".vs-gsap-img-parallax").forEach(function (container) {
  let tl = gsap.timeline({ scrollTrigger: { trigger: container, scrub: 0.5 } });
  tl.from(image, { yPercent: -30, ease: "none" }).to(image, { yPercent: 30, ease: "none" });
});
```

### 1-M. `.it-scroll-element` scroll animation (outside IIFE — `initializeScrollAnimations()`)
```js
gsap.from(element, {
  scrollTrigger: {
    trigger: element, toggleActions: "play none none none",
    start: "top bottom", end: "bottom top", scrub: 0.5, markers: false,
  },
  y: yMovement,  // from data-it-scroll-y (default 250)
  duration: speed, // from data-it-scroll-speed (default 0.8)
  ease: "power2.out",
});
```

### 1-N. `.it-parallax-background` parallax (outside IIFE — `initParallaxEffect()`)
```js
gsap.to(element, {
  scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true },
  y: (i, target) => -(target.offsetHeight * parallaxSpeed), // data-it-parallax-speed default 0.3
  ease: "none",
});
```

### 1-O. `.bg-position` background parallax (outside IIFE)
```js
gsap.to(".bg-position", { backgroundPosition: "50% 100%", ease: "none",
  scrollTrigger: { trigger: ".bg-position", start: "top bottom", end: "bottom top", scrub: true } });
// + overlay color change if .bg-position .overlay exists
```

### 1-P. `.move-item` mouse-move animation (outside IIFE — `setupMouseMoveAnimation()`)
```js
gsap.set(moveItems, { x: 0, y: 0 });
// on mousemove: gsap.to(item, { x: moveX, y: moveY, duration: 0.3, ease: "power2.out" })
// on mouseleave: gsap.to(item, { x: 0, y: 0, duration: 0.5, ease: "power2.out" })
```

### 1-Q. GSAP dropdown menu (eCommerce category — `.menu-wrapper`)
```js
const tl = gsap.timeline({ paused: true, reversed: true });
tl.to(menuList, { opacity: 1, visibility: "visible", y: "0%", duration: 0.5, ease: "power2.out" })
  .to(menuItems, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.1 }, "<");
// toggle on .menu-toggle click
```

### 1-R. Preloader + hero animate class (window load)
```js
$(window).on("load", function () {
  $(".preloader").delay(800).fadeOut("slow");
  $(".vs-hero").addClass("animate-elements");
});
```

### 1-S. `[data-scroll]` IntersectionObserver (adds/removes `.is-inview`)
```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-inview");
    else entry.target.classList.remove("is-inview");
  });
}, { threshold: 0.1 });
elements.forEach((element) => observer.observe(element));
```

---

## 2. Existing ScrollTrigger usage

**Yes, ScrollTrigger is used extensively.** Every GSAP animation in main.js except the mouse-move helper and the Back-To-Top click handler uses `scrollTrigger`. Distinct trigger points used:

| Animation | start |
|---|---|
| `.btn-bounce` | `"top center"` |
| `.fade_bottom` | `"top center+=400"` |
| `.fade_left` / `.fade_right` | `"top center+=100"` |
| `.title-anim`, `.char-animation` | `"top 90%"`, end `"bottom 60%"` |
| `.move-anim` | `"top 85%"` |
| `.fade-anim` | `"top 85%"` |
| `#navbars` sticky | `"top+=300"` with scrub 1 |
| `.scrollToTop` | `"top -20%"` |
| `.reveal` | `toggleActions "play none none none"` |
| `.vs-gsap-img-parallax` | scrub 0.5 |
| `.it-scroll-element` | `"top bottom"` → `"bottom top"`, scrub 0.5 |
| `.it-parallax-background` | `"top bottom"` → `"bottom top"`, scrub true |
| `.bg-position` | `"top bottom"` → `"bottom top"`, scrub true |

**No SplitText is used directly on hero headings**; `.title-anim`, `.char-animation`, and `.move-anim` classes are used for sections, but **none of these classes appear on the `.jts-hero-slide__content h1.sec-title` elements in index.html**.

---

## 3. Nav / Header CSS rules (jambo.css)

### `.jts-nav-transparent` and `#navbars`

```css
/* Phase 2 Section 3 */
.jts-nav-transparent.vs-header.layout1 .header-bottom,
.vs-header.layout1 .header-bottom,
.vs-header.layout2 .header-bottom {
  background: #ffffff !important;
  position: relative;
}

#navbars.jts-nav-scrolled {
  background: #ffffff !important;
  box-shadow: 0 2px 16px rgba(0,0,0,0.10) !important;
}
```

```css
/* Round 3 */
.vs-header.layout1 #navbars,
.vs-header.layout2 #navbars { background: #ffffff; }
.jts-nav-transparent.vs-header.layout1 #navbars { background: transparent; }
#navbars.jts-nav-scrolled {
  background: #ffffff !important;
  box-shadow: 0 2px 16px rgba(0,0,0,0.10) !important;
}
```

### `.vs-header` / `.header-bottom`

```css
/* Phase 1 Section 3 */
.header-top-wrap { background-color: var(--color-espresso); }

/* layout2 only (interior pages) */
.vs-header.layout2 .header-bottom { background-color: var(--white-color); }
```

### `.main-menu a`

```css
/* Phase 2 Section 3 */
.main-menu a,
.main-menu ul li a {
  color: var(--title-color, #2a1c0c) !important;
}

/* Typography */
.main-menu a {
  font-family: var(--font-heading);
  font-size: var(--text-nav);         /* 0.9375rem */
  font-weight: var(--fw-nav);         /* 600 */
  letter-spacing: var(--ls-nav);      /* 0.02em */
  text-transform: none;               /* Phase 2 override */
}
```

```css
/* Round 2 — text-transform override (highest specificity) */
.main-menu a,
.main-menu ul li a,
.vs-mobile-menu a,
.vs-mobile-menu li a,
.jts-nav a {
  text-transform: none !important;
  letter-spacing: normal;
}

/* Round 3 — mobile nav caps removal */
.vs-mobile-menu ul li a,
.vs-mobile-menu a,
nav a {
  text-transform: none !important;
}
```

### Hover / active states on `.main-menu a`

```css
/* Phase 1 */
.main-menu a:hover,
.main-menu ul li.vs-active > a { color: var(--color-primary); }

.main-menu ul li a.active,
.main-menu ul li.current-menu-item > a,
.main-menu ul li.current-menu-parent > a { color: var(--color-primary); }

/* Phase 2 */
.vs-header .main-menu a:hover,
.vs-header .main-menu ul li.vs-active > a,
.main-menu ul li.current-menu-item > a {
  color: var(--color-primary, #1E4D2B) !important;
}
```

### Phase 4 nav padding override
```css
/* Problem 1-C */
.vs-header.layout1 .menu-style1 > ul > li > a {
  padding: 28px 18px;    /* was 56px top/bottom */
}
```

---

## 4. Swiper instances and config

### Hero Swiper (inline `<script>` at bottom of `<body>`)
- **Variable name**: unnamed (created with `new Swiper('.hero-swiper', …)`)
- **Selector**: `.hero-swiper`

```js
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
  keyboard: { enabled: true },
  a11y: { prevSlideMessage: 'Previous slide', nextSlideMessage: 'Next slide' }
});
```

### Tour Package Slider (inside IIFE)
- **Variable name**: `swiper` (block-scoped `const`)
- **Selector**: `.tour-package-slider`
- **Navigation buttons**: `.tour-packages-prev` / `.tour-packages-next`

```js
const swiper = new Swiper(tourPackageSlider, {
  slidesPerView: 1,
  spaceBetween: 30,
  slidesPerGroup: 1,
  loop: true,
  speed: 1000,
  navigation: { prevEl: tourPackagePrev, nextEl: tourPackageNext },
  breakpoints: {
    1200: { slidesPerView: 3 },
    768:  { slidesPerView: 2 },
  },
  on: { init() { … }, slideNextTransitionStart() { … }, slidePrevTransitionStart() { … } },
});
```

### Partner Slider (inside IIFE)
- **Selector**: `.partner-slider`
- Autoplay commented out; breakpoints: 0→3 slides, 768→3, 1024→4, 1200→5

### Instagram Slider (inside IIFE)
- **Selector**: `.instagram-slider`
- loop, speed 4000, autoplay delay 0, slidesPerView 1→5 at 1200px

### Exclusive Gallery Slider (outside IIFE)
- **Selector**: `.exclusive-gallery-slider`
- loop, centeredSlides, speed 2000, autoplay delay 1500

### Top Place Slider (outside IIFE — `initializeTopPlaceSlider()`)
- **Selector**: `.top-place-slider`
- loop, 1→5 breakpoints

### Testimonial Thumbnail + Content Sliders (inside IIFE)
- `.testimonial-thumbnail-slider` — fade effect, watchSlidesProgress
- `.testimonial-content-slider` — pagination, thumbs sync

---

## 5. Odometer init pattern

**No Odometer library** (`odometer.min.js`) is loaded in `index.html`. The counter system uses a custom jQuery plugin that reads `data-count` attributes. It fires on **scroll event via `isInViewport`**, not on page load.

```js
// Outside the IIFE, at the bottom of main.js
function initOdometer() {
  $("[data-count]").each(function () {
    var $counterItem = $(this);
    $counterItem.isInViewport(function (status) {
      if (status === "entered") {
        $counterItem.each(function () {
          var el = this;
          el.innerHTML = el.getAttribute("data-count");
        });
      }
    });
  });
}
initOdometer();
```

**Note**: No `[data-count]` elements exist in `index.html`; the stats section is not implemented on the homepage. The Odometer init is dead code on this page.

---

## 6. WOW.js init

```js
// Section 15 of IIFE
var wow = new WOW({
  boxClass:       "wow",
  animateClass:   "wow-animated",
  offset:         0,
  mobile:         false,
  live:           true,
  scrollContainer: null,
  resetAnimation: false,
});
wow.init();
```

**Existing WOW classes on sections in index.html**: None found. No element in index.html carries a `class="wow …"` attribute. WOW.js is initialised but dormant on this page.

---

## 7. CSS animation keyframes in jambo.css

### `@keyframes jts-wa-pulse` (WhatsApp float pulse — **exists**)
```css
@keyframes jts-wa-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); }
  50%       { box-shadow: 0 0 0 12px rgba(37,211,102,0); }
}
```
Applied to `.jts-floating-whatsapp__btn` / `.jt-whatsapp-float__btn`:
```css
animation: jts-wa-pulse 2.5s ease-in-out infinite;
```
Stopped on hover (`animation: none`).

**No other `@keyframes` blocks** are defined in jambo.css. All motion effects use CSS `transition` or GSAP.

---

## 8. `.jts-fab--whatsapp` pulse keyframe

The floating action button `.jts-fab--whatsapp` in the FAB cluster (`.jts-fab-cluster`) does **not** have a pulse animation applied to it in jambo.css. It has only:

```css
.jts-fab--whatsapp {
  background: #25D366;
  color: #fff;
}
```

The pulse keyframe (`jts-wa-pulse`) is applied only to `.jts-floating-whatsapp__btn` (the separate older floating button), not to `.jts-fab--whatsapp`.

---

## 9. Exact class names on every homepage section

### Hero section
- **Outer**: `<section class="z-index-common hero-layout1 overflow-clip">`
- **Swiper**: `<div class="swiper hero-swiper">`
- **Slide**: `<div class="swiper-slide jts-hero-slide">`
- **Slide BG**: `<div class="jts-hero-slide__bg">`
- **Slide content**: `<div class="jts-hero-slide__content">`
- **Title wrapper**: `<div class="title-area text-center">`
- **Subtitle**: `<span class="sec-subtitle mb-0">`
- **H1**: `<h1 class="sec-title text-white-color">`
- **Search**: `<div class="jts-hero-search-wrap">` → `<div class="search-box">`
- **Pagination**: `<div class="hero-swiper-pagination swiper-pagination">`
- **Arrows**: `<button class="jts-hero-prev">` / `<button class="jts-hero-next">`

### Destinations section
- `<section id="destinations" class="vs-destination-style1 bg-third-theme-12 overflow-hidden space">`
- Title: `<span class="sec-subtitle fade-anim" data-direction="top">` + `<h2 class="sec-title move-anim">`
- Cards container: `<div class="destination-box-wrapper" data-jts="destinations" data-jts-card="destination-tile" data-jts-filter="featured">`
- Decorative icons: `.animate-parachute`, `.animate-tree`

### Packages section
- `<section id="packages" class="vs-tour-package space">`
- Title: `<span class="sec-subtitle fade-anim">` + `<h2 class="sec-title fade-anim">`
- Swiper: `<div class="swiper tour-package-slider">`
- Swiper wrapper: `data-jts="packages" data-jts-card="package-slide" data-jts-col="swiper-slide" data-jts-filter="featured"`
- Nav: `.tour-packages-next` / `.tour-packages-prev`

### Activities section
- `<section id="activities" class="space bg-cream">`
- Title: `<span class="sec-subtitle fade-anim">` + `<h2 class="sec-title move-anim">`
- Cards: `<div class="row gy-4 jts-stagger" data-jts="activities" data-jts-card="activity-card" data-jts-col="col-md-6 col-lg-4" data-scroll>`

### Gallery section
- `<div id="gallery" class="vs-destination-gallery-style1 overflow-hidden">`
- Items: `<div class="destination-gallery-box h-100 jts-gallery-item">`
- Overlay: `<div class="jt-card__overlay">`
- Caption: `<span class="jts-gallery-caption">`

### CTA section
- `<section id="cta" class="space">` with inline `style="background-color: var(--color-bg-dark);"`
- Steps: `.jts-cta-step` → `.jts-cta-step__icon` + `.jts-cta-step__text`
- Left col: `<div class="col-lg-6 fade-anim" data-direction="left">`
- Right col: `<div class="col-lg-6 fade-anim" data-direction="right">`

### Why Choose / Services section
- `<div class="vs-services-style1 space bg-second-theme-color">`
- Service boxes: `.vs-services-box-style1`
- Trust statement card: `.vs-services-box-style1.v2.jts-trust-statement`
- Trust pills: `.jts-trust-pills` → `.jts-trust-pill`
- Decorative: `.animate-parachute` (`.vs-services-style1-icon-1`, `.vs-services-style1-icon-2`)

### Awards / Trust section
- `<section class="awards-style1 space">`
- Award boxes: `.award-box-style1` → `.award-box-style1-wrapper`
- Advantages: `data-jts="advantages" data-jts-card="advantage-item" data-jts-col="col-md-6 col-lg-4"`
- Fade-in: each `.fade-anim` with `data-delay` and `data-direction="right"`

### Blog section
- `<section class="blog-style1 space-top space-extra-bottom">`
- Title: `<span class="sec-subtitle fade-anim">` + `<h2 class="sec-title fade-anim">`
- Cards: `data-jts="posts" data-jts-card="post-card" data-jts-col="col-md-6 col-lg-4 move-anim" data-jts-limit="3"`

### Footer
- `<footer class="vs-footer-style1">`
- CTA band: `.footer-cta.bg-third-theme-color.fade-anim`
- Columns: `col-md-6 col-lg-4 col-xl-4` (about), `col-lg-5 col-xl-4` (explore), `col-md-6 col-lg-3 col-xl-3` (instagram)
- Widget titles: `<h5 class="widgets-title text-white-color text-capitalize">`
- Bottom: `.footer-bottom.bg-third-theme-color`

### `.sec-title` and `.sec-subtitle` elements
Every section heading pair uses exactly:
```html
<span class="sec-subtitle [fade-anim | move-anim]" [data-direction="…"]>label text</span>
<h2 class="sec-title [fade-anim | move-anim]">heading text</h2>
```
On hero slides:
```html
<span class="sec-subtitle mb-0">label</span>
<h1 class="sec-title text-white-color">heading</h1>
```

---

## 10. Destination, package and activity card class names (from render.js / data.js output)

Based on template patterns referenced in jambo.css and index.html:

| Card type | Outer class | Thumb class | Content class |
|---|---|---|---|
| Destination tile | `.destination-box` | `.destination-thumb` | `.destination-content` |
| Destination (style2) | `.destination-box-2` | `.destination-thumb` | `.destination-content` |
| Package slide | `.tour-package-box` | `.tour-package-thumb` | `.tour-package-content` |
| Activity | `.activities-box` | `.activities-thumb` | `.activities-content` |
| Gallery item | `.destination-gallery-box.jts-gallery-item` | (direct img) | `.jt-card__overlay` + `.jts-gallery-caption` |
| Blog post | `.vs-blog-box` | `.blog-thumb` | `.blog-content` |

---

## 11. Script tags that load GSAP libraries (index.html — bottom of `<body>`)

```html
<script src="assets/js/gsap.min.js"></script>
<script src="assets/js/ScrollTrigger.min.js"></script>
<script src="assets/js/ScrollToPlugin.min.js"></script>
<script src="assets/js/SplitText.min.js"></script>
```

**All four** are loaded locally (not from CDN). Load order:
1. `jquery-3.6.0.min.js`
2. `jquery-ui.min.js`
3. `moment.min.js`
4. `daterangepicker.min.js`
5. `swiper-bundle.min.js`
6. `bootstrap.min.js`
7. `wow.min.js`
8. `jquery.magnific-popup.min.js`
9. `imagesloaded.pkgd.min.js`
10. **`gsap.min.js`**
11. **`ScrollTrigger.min.js`**
12. **`ScrollToPlugin.min.js`**
13. **`SplitText.min.js`**
14. _(inline script: reduced-motion defaults for GSAP)_
15. `data.js` → `content-cache.js` → `render.js` → `main.js`
16. _(inline script: hero Swiper init)_

**Lenis** is **not** loaded — the comment in main.js section 01 mentions "Lenis & Gsap Basic Activation" but no `lenis.min.js` script tag exists in index.html.

---

## 12. Summary of animation gaps for the implementation plan

| What exists | What is missing for the animation task |
|---|---|
| GSAP + ScrollTrigger loaded | Hero headings have no animation class (`.title-anim`, `.char-animation`, `.move-anim`) |
| SplitText loaded | No SplitText call targets `.jts-hero-slide__content h1` |
| `.fade-anim` data-driven system exists | Hero slide content not covered by scroll-triggered fades |
| `.jts-stagger` CSS stagger on activities | Only CSS transitions; GSAP stagger not wired to it |
| `.move-anim` on sections (blog, destinations H2) | Works on scroll-reveal but no entrance delay or sequence |
| Swiper hero `effect: 'fade'` | Slide change triggers nothing beyond the crossfade |
| `jts-wa-pulse` keyframe | Only on the old floating button, not on FAB cluster |
| `.animate-parachute` / `.animate-tree` class names | No keyframe for these in jambo.css — defined in style.css or plugins.css |
