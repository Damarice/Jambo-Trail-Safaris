# Round 2 Fix Report — Jambo Trail Safaris Header & Hero

Generated after applying all four fixes from the round2 instruction set.

---

## Fix 1: Nav items in lowercase

**File:** `assets/css/jambo.css`

| Change | Location |
|---|---|
| Changed `text-transform: uppercase` → `text-transform: none` on existing `.main-menu a` typography rule | Typography block, approx. line 420 |
| Added override block for all nav contexts with `!important` to beat `style.css` | Appended in Round 2 block, approx. line 3760 |

**Block added:**
```css
.main-menu a,
.main-menu ul li a,
.vs-mobile-menu a,
.vs-mobile-menu li a,
.jts-nav a {
  text-transform: none !important;
  letter-spacing: normal;
}
```

**`index.html`:** No inline `text-transform` styles were found on nav anchors or list items — no changes needed there.

---

## Fix 2: Hero slides — paragraph and buttons removed, headline only

**File:** `index.html`

Three slides were edited. Within each `.jts-hero-slide__content` the `<p>` tag and the `<div class="d-flex ...">` button container were removed. The subtitle `<span>` and `<h1>` were preserved.

| Slide | Approx. line | What was removed |
|---|---|---|
| Slide 1 (karibu kenya) | ~295 | `<p>Unforgettable Trails…</p>` + Explore Safaris / Enquire Now buttons |
| Slide 2 (maasai mara) | ~308 | `<p>One and a half million…</p>` + Explore the Mara / Plan This Trip buttons |
| Slide 3 (tsavo west) | ~321 | `<p>Rhino, leopard…</p>` + See All Safaris / Enquire Now buttons |

Background images, JS-wired data attributes, slide wrappers, and the slideshow container were untouched.

---

## Fix 3: Floating contact button cluster (right side)

**File:** `index.html` — HTML added just before `</body>`, approx. line 1320.

```html
<div class="jts-fab-cluster">
  <a href="https://wa.me/254711163396" class="jts-fab jts-fab--whatsapp" …>
  <a href="tel:+254711163396" class="jts-fab jts-fab--call" …>
  <a href="mailto:info@jambotrailsafaris.com" class="jts-fab jts-fab--email" …>
  <a href="mailto:info@jambotrailsafaris.com" class="jts-fab jts-fab--agent" …>
    <img src="assets/img/team/wendy-abuya.jpeg" …>
    <span class="jts-fab__online-dot"></span>
  </a>
</div>
```

Team photo used: `wendy-abuya.jpeg` (confirmed present in `assets/img/team/`).

**File:** `assets/css/jambo.css` — Full CSS block appended in Round 2 section, approx. line 3775.

Styles cover: fixed positioning right 1.5rem / bottom 6rem, circular 48px buttons, WhatsApp green, ivory/green call and email buttons, agent photo button with online dot, hover scale, responsive adjustments at ≤768px.

---

## Fix 4: Top contact bar colour balance

**File:** `assets/css/jambo.css` — Rules appended after the floating cluster block, approx. line 3840.

| Property | Value |
|---|---|
| Background | `#1E4D2B` (forest green, `!important` to override any style.css competition) |
| Text colour | `#FAF6EE` (ivory white) |
| Font size | `0.8rem` |
| Font weight | `400` |
| Phone/email icon colour | `#f7921e` (accent orange) |
| Social icons | `#fff` default, `#f7921e` on hover |
| Border / shadow | Removed (none / none) |
| Height control | Via `padding: 8px 0` — no fixed height, respects content |

Existing `.jts-top-bar` rule in Phase 4 was left in place; the round2 rules append with `!important` where needed to win the cascade over any style.css rules.

---

*All changes are in `index.html` and `assets/css/jambo.css`. `style.css` was read-only and was not modified.*
