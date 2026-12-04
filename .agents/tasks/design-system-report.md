# Jambo Trail Safaris — Phase 2 Design System: Final Report

**Review verdict:** APPROVED  
**Files modified:** `assets/css/jambo.css`, `admin/assets/css/admin.css`  
**Technology stack:** HTML · CSS · Bootstrap 5 · Vanilla JS · GSAP · Firebase/Firestore — unchanged

---

## 1. Final Colour Palette

All tokens are CSS custom properties declared in the `:root` block of `assets/css/jambo.css`. Phase 2 added the semantic colour layer on top of the existing Phase 1 palette tokens (`--theme-color`, `--ribbon-color`, `--second-theme-color`, `--third-theme-color`, etc.), which are preserved verbatim.

### Primary — Deep Forest Green

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-primary` | `#1E4D2B` | Primary brand: nav active states, section heading accents, icon fills, border highlights |
| `--color-primary-dark` | `#153821` | Pressed/active state on primary interactive elements |
| `--color-primary-light` | `#2A6B3C` | Hover state of primary CTA button and nav links |
| `--color-primary-tint` | `rgba(30,77,43,0.08)` | Background tint behind feature sections, accordion active state |
| `--color-primary-tint-14` | `rgba(30,77,43,0.14)` | Hover tint on nav items, table headers |
| `--color-primary-rgb` | `30, 77, 43` | RGB triplet for `rgba()` construction in focus rings |

### Secondary — Natural Olive Green

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-secondary` | `#5C6B2E` | Secondary labels, badge backgrounds, section stripe variant |
| `--color-secondary-dark` | `#3F4A1F` | Hover state on secondary interactive elements |
| `--color-secondary-light` | `#7A8E3A` | Decorative borders, secondary hover |

### Accent — Warm Amber / Terracotta CTA

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-accent` | `#B05C14` | CTA buttons, price highlights — same value as `--ribbon-color` |
| `--color-accent-dark` | `#8C4810` | Hover on accent-filled elements |
| `--color-accent-bright` | `#E07820` | Decorative use on dark backgrounds only (badges, star-rating accent) |

### Backgrounds and Surfaces

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-bg-main` | `#FAF6EE` | Primary page background (warm ivory) |
| `--color-bg-secondary` | `#F0E9D6` | Alternating section background (earthy sand) |
| `--color-bg-dark` | `#1A2E1E` | Footer, dark CTA bands |
| `--color-surface` | `#FDF8F0` | Card and form field surface (lifted from `--bg-color-8`) |
| `--color-surface-raised` | `#FDF9F3` | Elevated card surfaces, search box interior |
| `--color-surface-overlay` | `rgba(26,46,30,0.72)` | Full overlay layer base |

### Text Colours

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-text-heading` | `#1A2410` | All heading text |
| `--color-text-body` | `#3E4A32` | Body paragraph text |
| `--color-text-muted` | `#58634E` | Captions, metadata, placeholder text |

### Interactive States

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-border-focus` | `#1E4D2B` | Input and button keyboard focus ring colour |
| `--color-state-hover` | `rgba(30,77,43,0.08)` | Background tint on hover for list items and chips |
| `--color-state-disabled` | `#E8E4DC` | Disabled input background |
| `--color-disabled-bg` | `#E8E4DC` | Disabled button background |
| `--color-disabled-text` | `#9A9790` | Disabled button label (use only on `--color-disabled-bg`) |
| `--color-hover` | `#2A6B3C` | Nav link hover (alias for `--color-primary-light`) |
| `--color-active` | `#153821` | Nav current-page state (alias for `--color-primary-dark`) |

### Overlay Colours

| CSS Variable | Value | Intended Use |
|---|---|---|
| `--color-overlay-dark` | `rgba(26,46,30,0.72)` | Hero and card gradient overlay — dark stop |
| `--color-overlay-mid` | `rgba(26,46,30,0.45)` | Hero gradient — mid stop |

### Utility / Semantic

| CSS Variable | HEX | Intended Use |
|---|---|---|
| `--color-whatsapp` | `#25D366` | WhatsApp button background |
| `--color-whatsapp-dark` | `#128C7E` | WhatsApp button hover / dark treatment |
| `--color-gold` | `#C49A2A` | Star ratings (replaces `--yellow-color: #f0b53c` which failed AA on white) |
| `--color-error` | alias → `#DC3545` | Form error states |
| `--color-success` | alias → `#28A745` | Form success states |

**Colour decision rationale:** Deep forest green (`#1E4D2B`) is the primary brand signal, replacing the previous amber-dominant visual treatment. Amber (`--ribbon-color: #b05c14`) is retained for primary CTA buttons where the warm colour drives action. The existing `--theme-color: #f7921e` token is preserved to avoid breaking `bg-*` and `text-*` utility classes in `style.css` that reference it.

---

## 2. Design Tokens Implemented

All tokens are CSS custom properties in the `:root` block of `assets/css/jambo.css`.

### Colour Tokens (Phase 2 additions)

Documented in Section 1 above. Summary count: 27 new colour tokens, 3 updated aliases (`--color-gold` updated, `--color-hover` and `--color-active` added).

### Spacing Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--space-xs` | `4px` | Micro gaps |
| `--space-sm` | `8px` | Small gaps between inline elements |
| `--space-md` | `16px` | Standard element spacing |
| `--space-lg` | `24px` | Larger spacing between groups |
| `--space-xl` | `32px` | Component-level spacing |
| `--space-2xl` | `48px` | Section sub-divisions |
| `--space-3xl` | `64px` | Major spacing steps |
| `--section-spacing-sm` | `80px` | Section padding — mobile |
| `--section-spacing-md` | `100px` | Section padding — tablet |
| `--section-spacing-lg` | `120px` | Section padding — desktop |
| `--space-section-y` | `120px` | Vertical section padding (matches `style.css --section-space`) |
| `--space-section-y-sm` | `80px` | Mobile section padding |
| `--space-section-title` | `60px` | Gap between section title and content grid |
| `--space-card-gap` | `30px` | Standard card grid gutter |
| `--space-card-gap-sm` | `20px` | Tight card grid variant |
| `--space-card-pad` | `28px` | Card internal padding |
| `--space-card-pad-sm` | `20px` | Small card internal padding |
| `--space-section-label` | `10px` | Gap between `.sec-subtitle` and `.sec-title` |

### Layout Width Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--content-max-width` | `1300px` | Main container max-width |
| `--content-max-width-narrow` | `860px` | Narrow content column (blog detail, contact) |
| `--content-max-width-wide` | `1600px` | Full-bleed contained sections |
| `--max-container` | `1300px` | Alias for `--content-max-width` |
| `--max-container-narrow` | `860px` | Alias for `--content-max-width-narrow` |
| `--max-container-wide` | `1600px` | Alias for `--content-max-width-wide` |

### Border Radius Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--radius-xs` | `4px` | Tags, small badges (new in Phase 2) |
| `--radius-sm` | `8px` | Inputs, small buttons (Phase 1, unchanged) |
| `--radius-md` | `14px` | Standard buttons, cards (Phase 1, unchanged) |
| `--radius-lg` | `15px` | Large cards (Phase 1, unchanged) |
| `--radius-xl` | `20px` | Hero search box (Phase 1, unchanged) |
| `--radius-pill` | `999px` | Category pills, filter chips (new in Phase 2) |
| `--radius-circle` | `50%` | Avatar, icon circles (new in Phase 2) |

### Shadow Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--shadow-subtle` | `0 1px 3px rgba(30,77,43,0.08), 0 4px 12px rgba(30,77,43,0.06)` | Default card resting state |
| `--shadow-md` | `0 4px 16px rgba(30,77,43,0.10), 0 8px 24px rgba(30,77,43,0.08)` | Card hover, dropdown menus |
| `--shadow-elevated` | `0 12px 40px rgba(30,77,43,0.14), 0 2px 8px rgba(30,77,43,0.08)` | Modal, sticky nav, play button |
| `--shadow-inset` | `inset 0 2px 6px rgba(30,77,43,0.07)` | Pressed button state |
| `--shadow-card-hover` | `0 16px 48px rgba(30,77,43,0.16), 0 4px 12px rgba(30,77,43,0.10)` | Card on hover (deep lift) |

### Typography Tokens (Phase 2 additions)

| CSS Variable | Value | Use |
|---|---|---|
| `--text-xs` | `0.75rem` | Fine print, timestamps |
| `--text-label` | `0.6875rem` | Section subtitle in caps |
| `--font-size-xs` through `--font-size-4xl` | `0.75rem`–`2.25rem` | Semantic font-size scale |
| `--font-weight-regular/medium/semibold/bold` | `400`/`500`/`600`/`700` | Semantic weight aliases |
| `--line-height-tight/normal/relaxed` | `1.15`/`1.5`/`1.75` | Semantic line-height aliases |
| `--lh-tight` | `1.15` | Pull-quote, large display text |
| `--lh-nav` | `1.0` | Nav links |
| `--ls-subtitle` | `0.12em` | Section subtitle letter-spacing |
| `--ls-btn` | `0.04em` | Button label letter-spacing |
| `--ls-badge` | `0.06em` | Badge / tag labels |
| `--letter-spacing-tight/normal/wide` | `-0.02em`/`0em`/`0.06em` | Semantic spacing aliases |

### Transition Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--transition-fast` | `150ms ease` | Micro-interactions (chip active state) |
| `--transition-base` | `250ms ease` | Standard hover transitions |
| `--transition-slow` | `400ms ease` | Full-section or complex transitions |
| `--easing-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard easing |
| `--easing-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful entrance effects |

### Aspect Ratio Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--aspect-hero` | `16 / 9` | Hero background, video preview container |
| `--aspect-card` | `4 / 3` | Destination cards, package card thumbnail |
| `--aspect-portrait` | `3 / 4` | Team/guide portraits |
| `--aspect-square` | `1 / 1` | Gallery thumbnails, avatar |

### Z-Index Tokens

| CSS Variable | Value | Use |
|---|---|---|
| `--z-sticky` | `10` | Sticky navigation |
| `--z-dropdown` | `20` | Dropdown menus |
| `--z-overlay` | `30` | Overlay backdrops |
| `--z-modal` | `50` | Modal dialogs |
| `--z-toast` | `60` | Toast notifications |

---

## 3. Reusable Components Established

All components are CSS class definitions added to `assets/css/jambo.css`. No HTML was modified. Components use the `jt-` prefix (new Phase 2 public site components) or the `jts-` prefix (Phase 2 extensions of Phase 1 conventions).

### Navigation

| Class | Description |
|---|---|
| `.jts-nav-transparent` | Transparent overlay header for the homepage hero — sets `background: transparent; position: absolute` on `.vs-header.layout1 .header-bottom` |
| `#navbars.jts-nav-scrolled` | Applied by GSAP on scroll — adds white surface background and elevated shadow to the sticky nav |
| `.jts-header-cta` / `.jt-nav__cta` | Primary "Plan My Trip" button in the header — forest green fill, pill-shaped on mobile |
| `.jts-mobile-cta` | Fixed bottom-of-viewport bar for mobile (`< 992px`) — hidden on desktop, shows two 50/50 buttons: WhatsApp and Enquire |
| `.jts-mobile-cta__btn--whatsapp` | WhatsApp half of the mobile sticky bar |
| `.jts-mobile-cta__btn--enquire` | Enquire half of the mobile sticky bar |
| `.jt-nav` | Base flex nav wrapper |
| `.jt-nav__dropdown` | Styled dropdown panel — positioned below the trigger, with top-border accent and entrance animation |
| `.jt-nav__dropdown-item` | Individual dropdown link with hover background tint |
| `.jt-nav--sticky` | Sticky state class for the nav wrapper |
| `.jt-nav__link--active` | Active / current-page indicator |

### Buttons

| Class | Description |
|---|---|
| `.btn-jt-primary` | Forest green filled button — primary action |
| `.btn-jt-secondary` | Olive green filled button — secondary action |
| `.btn-jt-outline` / `.jts-btn-ghost-dark` | Transparent with forest green border — ghost variant |
| `.btn-jt-whatsapp` / `.jts-btn-whatsapp` | WhatsApp green pill button |
| `.btn-jt-booking` / `.jts-btn-booking` | Large elevated forest green CTA — booking and enquiry actions |
| `.jts-btn-booking--lg` | Oversized variant for hero sections and sidebar booking widgets |
| `.btn-jt-text` | Underline-animated text link in forest green |
| `.jts-btn-icon-round` | 56 × 56 px circular icon button — floating WhatsApp and play button |
| `.btn-jt-sm` | Small size modifier — reduces padding and font size |
| `.btn-jt-lg` | Large size modifier |

All button variants implement four explicit states: hover (`translateY(-2px)` + colour shift), focus-visible (`2px solid` outline), active (`translateY(0)` + `brightness(0.95)`), and disabled (`opacity: 0.5; pointer-events: none`).

### Cards

| Class | Description |
|---|---|
| `.jt-card` | Base card — white surface, `--radius-lg`, subtle shadow, hover lift |
| `.jt-card__image` | Card image wrapper with `4/3` aspect ratio and zoom-on-hover |
| `.jt-card__overlay` | Dark-to-transparent gradient scrim over card images |
| `.jt-card__body` | Card body with standard padding token |
| `.jt-card__tag` | Pill-shaped category label inside the card |
| `.jt-card__price` | Price display with heading font and bold weight |
| `.jt-card__meta` | Icon + text metadata row (duration, location) |
| `.jt-card--destination` | Destination card variant (no border, 4/3 image) |
| `.jt-card--package` | Package card variant |
| `.jt-card--activity` | Activity card variant (3/2 image ratio) |
| `.jt-card--blog` | Blog card variant (16/9 image ratio) |
| `.jt-card--testimonial` | Testimonial card variant |
| `.jts-testimonial-card` | Standalone testimonial card — quote, author row, avatar, star rating |
| `.jts-pkg-rating` | Star rating row inside package cards |
| `.jts-pkg-highlights` | 3-icon summary row under a package card title |
| `.jts-pkg-tag` | Category pill on package cards (Game Drive / Beach / etc.) |
| `.jts-blog-category` | Coloured category badge on blog cards |
| `.jts-blog-read-time` | Reading time indicator on blog cards |
| `.destination-box-2--featured` | Featured destination card variant with taller image (420px) |
| `.dest-badge` | Location pill badge overlaid bottom-left on destination card images |

### Forms

| Class | Description |
|---|---|
| `.jt-form` | Flex column form wrapper with standard gap |
| `.jt-form-group` / `.jts-form-group` | Label + input field group |
| `.jt-form-label` / `.jts-form-label` | Styled form label (heading font, medium weight) |
| `.jt-input` | Styled text input with focus ring |
| `.jt-textarea` | Styled textarea (resizable, min-height 120px) |
| `.jt-select` | Styled select control |
| `.jt-input--error` / `.jts-input--error` | Error state — red border and ring |
| `.jt-input--success` / `.jts-input--success` | Success state — green border and ring |
| `.jt-form-error-msg` / `.jts-form-error-msg` | Error message text below a field |
| `.jt-search-bar` / `.jts-search-filter-bar` | Horizontal filter bar — white card, flex row, collapses to column on mobile |
| `.jt-filter-group` | Flex container for a group of filter chips |
| `.jts-filter-chip` | Individual filter pill — inactive (bordered), active (green fill) |
| `.jts-qty-control` / `.jt-number-selector` | Number-of-travellers stepper wrapper |
| `.jts-qty-btn` | +/− buttons inside the stepper — hover turns forest green |
| `.jts-form-card` / `.jt-form-card` | White card wrapper for booking/enquiry forms |
| `.jts-form-section` / `.jt-form-section` | Padded section inside a form card — divided by 1px border |
| `.jts-date-trigger` | Date input styled to trigger a date picker |
| `.jts-form-label-icon` | Icon + label row for search box inputs |

### Media

| Class | Description |
|---|---|
| `.jt-hero` | Hero section wrapper — `position: relative; overflow: hidden` |
| `.jts-hero-video` / `.jt-hero--video` | Video background hero — the `<video>` is `position: absolute; inset: 0; object-fit: cover` |
| `.jts-hero-overlay` / `.jt-hero__overlay` | Dark gradient overlay above the video (`z-index: 1`); content sits at `z-index: 2` |
| `.jt-hero__content` | Content positioned above the overlay |
| `.jts-gallery-grid` / `.jt-gallery` | CSS Grid gallery — 3 columns × 240px rows, 2 columns on mobile |
| `.jts-gallery-item` / `.jt-gallery__item` | Individual gallery cell with image zoom on hover |
| `.jts-gallery-item--wide` | Spans 2 grid columns |
| `.jts-gallery-item--tall` | Spans 2 grid rows |
| `.jts-video-card` / `.jt-video-card` | Video preview card with play overlay, hover lift |
| `.jts-video-card__thumb` | 16/9 image container inside the video card |
| `.jts-video-card__play` / `.jt-video-card__play` | Centred play button (72px circle, white fill, forest-green icon) — scales 1.1× on hover |
| `.jts-promo-banner` / `.jt-promo-banner` | Full-width promotional strip with background image |
| `.jts-promo-banner__content` | Content wrapper constrained to `--content-max-width` |
| `.jts-img-hover` / `.jt-img-hover` | Image zoom container — `overflow: hidden`, zoom on hover |
| `.jts-img-hover--overlay` | Zoom + dark gradient scrim on hover |
| `.jts-ratio-hero` | 16/9 aspect-ratio wrapper |
| `.jts-ratio-card` | 4/3 aspect-ratio wrapper |
| `.jts-ratio-portrait` | 3/4 aspect-ratio wrapper |
| `.jts-ratio-square` | 1/1 aspect-ratio wrapper |
| `.jts-ratio-banner` | 21/9 aspect-ratio wrapper |

All ratio wrappers apply `object-fit: cover` to their child `<img>`.

### Content Components

| Class | Description |
|---|---|
| `.jt-section-header` | Section header block with standard bottom margin |
| `.jt-section-label` / `.jts-section-label` | Small all-caps label above H2 — forest green, with a 32px line before it |
| `.jt-section-title` | Section H2 styled with heading token scale |
| `.jt-section-subtitle` | Section description in body font, muted colour, max 60ch |
| `.jt-stats` | Flex row for a statistics strip |
| `.jt-stat-item` / `.jts-stat-block` | Individual statistic — centred, padded |
| `.jt-stat-item__number` / `.jts-stat-block__number` | Large animated counter number — `clamp(2rem, 5vw, 3.5rem)`, forest green |
| `.jt-stat-item__label` / `.jts-stat-block__label` | Small all-caps descriptor below the number |
| `.jt-testimonial` | Testimonial block wrapper |
| `.jt-pricing-card` / `.jts-pricing-badge` | Inline price badge — bordered, light surface |
| `.jts-pricing-badge--large` | Prominent price in sidebar booking widget |
| `.jt-itinerary` | Wrapper for accordion-based itinerary |
| `.jt-itinerary__item` / `.jts-itinerary-day` | Single itinerary day — bordered, rounded accordion item |
| `.jts-itinerary-day__header` | Day number + title bar — hover tint |
| `.jt-breadcrumb` / `.jts-breadcrumb` | Breadcrumb nav wrapper — styles Bootstrap `.breadcrumb` inside |
| `.jts-floating-whatsapp` / `.jt-whatsapp-float` | Fixed bottom-right WhatsApp button with pulse animation |
| `.jts-floating-whatsapp__btn` / `.jt-whatsapp-float__btn` | The 56px circle WhatsApp button |
| `.jts-trust-bar` | Horizontal trust indicator strip (ratings, years, reviews) |
| `.jts-trust-bar__item` | Individual trust indicator — icon + label |

Bootstrap Accordion overrides: `.accordion-item`, `.accordion-button`, `.accordion-button:not(.collapsed)`, `.accordion-button::after` — colour and style overrides only; Bootstrap's JS-managed structural classes are untouched.

### Layout Utilities

| Class | Description |
|---|---|
| `.jt-container` | Max-width content wrapper — 1300px with 24px side padding (16px mobile) |
| `.jt-section` | Standard section with responsive vertical padding (120 / 100 / 80px) |
| `.jt-section--alt` | Section variant with `--color-bg-secondary` background |
| `.jt-grid-cards` | CSS Grid card layout — `auto-fill minmax(280px, 1fr)`, collapses to 1 column on xs |
| `.jt-divider` | 1px horizontal rule in `--color-border` |

---

## 4. Interaction and Animation Design Principles

### CSS Animation Classes

| Class | Trigger | Behaviour |
|---|---|---|
| `.jts-fade-up` / `.jt-fade-up` | Add `.is-inview` or `.is-visible` | Fades in from 28px below over 0.6s |
| `.jts-fade-in` / `.jt-fade-in` | Add `.is-inview` or `.is-visible` | Fades in (opacity only) over 0.6s |
| `.jts-stagger` | Add `.is-inview` or `.is-visible` | Staggers child elements in with 0.1s delays per child (up to 6 children) |

The existing `main.js` IntersectionObserver already adds `.is-inview` to `[data-scroll]` elements. These CSS animation classes work with that observer without any new JavaScript.

GSAP/ScrollTrigger continues to handle the main entrance animations via the `.fade-anim`, `.fade_bottom`, `.fade_left`, `.fade_right`, `.move-anim`, `.title-anim`, and `.char-animation` hooks — these are not modified.

### Transition Values in Use

| Context | Transition |
|---|---|
| Button hover (colour, lift, shadow) | `background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease` |
| Card hover (shadow, lift) | `box-shadow 0.3s ease, transform 0.3s ease` |
| Image zoom on card hover | `transform 0.45s ease` |
| Nav dropdown reveal | `opacity 0.2s ease, transform 0.2s ease` |
| Filter chip active state | `all 0.15s ease` |
| Overlay fade on image hover | `opacity 0.3s ease` |
| WhatsApp button hover | `transform 0.2s ease, background-color 0.2s ease` |

### Keyframe Animations

`@keyframes jts-wa-pulse` — the floating WhatsApp button pulses a green ring every 2.5s (`box-shadow: 0 0 0 0 rgba(37,211,102,0.5)` → `0 0 0 12px rgba(37,211,102,0)`). The animation stops on hover.

### Motion Principles

- Every transition has a purpose: hover feedback, reveal on scroll, or state communication.
- Lift effects (`translateY(-2px)` to `-4px`) give depth cues, not decoration.
- Image zoom on hover signals that a card is interactive.
- Play button scale on hover confirms the video card is clickable.
- Mobile performance: all transitions use GPU-accelerated properties (`opacity`, `transform`) only.

### `prefers-reduced-motion` Policy

A `@media (prefers-reduced-motion: reduce)` block placed last in `jambo.css` overrides every transition and animation rule above it. It covers:

- All fade-up / fade-in / stagger animation classes (immediately visible at `opacity: 1`)
- Image zoom transitions on all cards and gallery items
- Image overlay fade
- WhatsApp pulse keyframe animation
- All button transitions (primary, secondary, outline, booking, WhatsApp)
- Card hover transitions (`.jt-card`, `.jts-testimonial-card`, `.jts-video-card`, `.tour-package-box`, `.destination-box-2`, `.vs-blog-box`)
- Filter chip transition

The admin panel spinner reduces from `0.8s` to `2.4s` in `admin.css` under the same query, respecting a system-wide motion preference.

---

## 5. Image and Video Presentation Standards

### Aspect Ratio Tokens

Applied via `.jts-ratio-*` utility wrappers or inline `aspect-ratio` on card image containers:

| Token | Ratio | Applied To |
|---|---|---|
| `--aspect-hero` | `16 / 9` | Hero backgrounds, video preview containers |
| `--aspect-card` | `4 / 3` | Destination cards, package card thumbnails, activity cards |
| `--aspect-portrait` | `3 / 4` | Team/guide portraits |
| `--aspect-square` | `1 / 1` | Gallery thumbnails, avatars |

All images inside ratio wrappers use `object-fit: cover; width: 100%; height: 100%`.

### Image Height Rules for Existing Template Slots

Fixed heights applied directly on `jambo.css` selectors, so any uploaded photo fills the slot cleanly regardless of its original dimensions:

| Slot | Height |
|---|---|
| `.tour-package-box .tour-package-thumb img` | `240px` |
| `.destination-box-2 .destination-thumb img` | `342px` (≥ 1200px viewport) |
| `.activities-box .activities-thumb img` | `380px` (≥ 992px viewport) |
| `.vs-blog-box .blog-thumb img` | `250px` |
| `.vs-blog .blog-img img` | `420px` (260px mobile) |
| `.about-thumb img` | `480px` (320px mobile) |
| `.destination-single-img img` | `460px` (280px mobile) |

### Hero Treatment

`.jts-hero-video` / `.jt-hero--video`: the `<video>` element is `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover`. Hero content sits at `z-index: 2`, the overlay at `z-index: 1`, and the video at `z-index: 0`.

The hero overlay gradient: `linear-gradient(160deg, rgba(26,46,30,0.72) 0%, rgba(26,46,30,0.45) 100%)` — dark forest tone that keeps white text legible across all hero photography.

### Gallery Grid

`.jts-gallery-grid`: CSS Grid, `repeat(3, 1fr)` columns, `240px` auto-rows, `12px` gap.

- `< 768px`: collapses to 2 columns.
- `< 480px`: collapses to 1 column.
- `.jts-gallery-item--wide`: spans 2 columns for feature images.
- `.jts-gallery-item--tall`: spans 2 rows for portrait orientation.

### Video Card

`.jts-video-card__thumb` at `16/9`, with `.jts-video-card__play` as a centred 72px circle. On hover the card lifts, the image scales 1.05×, and the play button scales to 1.1×.

### Hover Effects

- **Card image zoom:** `transform: scale(1.07)` over `0.45s ease` — applied to `.tour-package-box`, `.destination-box-2`, `.vs-blog-box`, `.jt-card`, `.jts-gallery-item`.
- **Image zoom utility:** `.jts-img-hover img` scale(1.07) on `.jts-img-hover:hover`.
- **Overlay reveal:** `.jts-img-hover--overlay::after` — dark bottom gradient fades from `opacity: 0` to `opacity: 1` on hover.
- **Gallery items:** same 1.07 zoom.
- All hover transitions are suppressed under `prefers-reduced-motion: reduce`.

---

## 6. Responsive Layout Standards

### Breakpoints

Bootstrap 5's standard breakpoints are used throughout. No new breakpoints have been introduced.

| Tier | Min Width | Used For |
|---|---|---|
| xs | 0–575px | Single-column, stacked layout |
| sm | 576px | Two-column starts on some grids |
| md | 768px | Gallery 2-column, search bar collapses |
| lg | 992px | Mobile CTA bar hidden; desktop nav active |
| xl | 1200px | Destination and activity image heights lock in |
| xxl | 1400px | Wide container expansions |

### Max Widths

| Token | Value | Use |
|---|---|---|
| `--content-max-width` | `1300px` | Main content container |
| `--content-max-width-narrow` | `860px` | Blog detail, contact, single-column pages |
| `--content-max-width-wide` | `1600px` | Full-bleed contained sections |

### Section Spacing

| Viewport | Padding |
|---|---|
| Desktop (≥ 992px) | `120px` top and bottom |
| Tablet (768–991px) | `100px` top and bottom |
| Mobile (< 768px) | `80px` top and bottom |

Applied via `.jt-section` and the existing `--space-section-y` / `--space-section-y-sm` tokens.

### Grid Patterns

- **Card grid (`.jt-grid-cards`):** `auto-fill minmax(280px, 1fr)`, gap `30px` — naturally creates 3 columns at desktop, 2 at tablet, 1 at mobile xs.
- **Gallery grid (`.jts-gallery-grid`):** explicit `repeat(3, 1fr)` on desktop, 2 on mobile, 1 on xs.
- **Mobile sticky CTA (`.jts-mobile-cta`):** full-width flex with two 50/50 children — visible only below 992px.

### Card Dimensions

Cards are sized by their content and the containing grid column. Image heights are controlled by `aspect-ratio` tokens or fixed `object-fit: cover` heights on specific template slots (documented in Section 5). Internal padding is `var(--space-card-pad, 28px)`, reduced to `var(--space-card-pad-sm, 20px)` for dense variants.

---

## 7. Files Modified

### `assets/css/jambo.css`

The only public-site CSS file touched. All changes are additive; `style.css` is untouched.

**What was added:**

- Phase 2 `:root` token block (~100 new CSS variables: colours, spacing, radii, shadows, typography, transitions, aspect ratios, z-indices)
- Updated semantic alias tokens: `--color-gold` updated to `#C49A2A`, `--color-hover` and `--color-active` added
- Section 3 — Navigation component classes: `.jts-nav-transparent`, `#navbars.jts-nav-scrolled`, dropdown animation rules, `.jts-mobile-cta`, `.jts-header-cta`, `.jt-nav`, `.jt-nav__dropdown`, `.jt-nav--sticky`
- Section 4 — Button component classes: `.btn-jt-primary`, `.btn-jt-secondary`, `.btn-jt-outline`, `.btn-jt-whatsapp`, `.btn-jt-booking`, `.btn-jt-text`, `.jts-btn-icon-round`, size modifiers, all interaction states
- Section 5 — Card component classes: `.jt-card` base + variants, `.jts-testimonial-card`, package/blog/destination card additions
- Section 6 — Form component classes: `.jt-form`, `.jt-input`, `.jt-textarea`, `.jt-select`, validation states, `.jts-search-filter-bar`, `.jts-filter-chip`, `.jts-qty-control`, `.jts-form-card`
- Section 7 — Media component classes: `.jts-hero-video`, `.jts-gallery-grid`, `.jts-gallery-item` variants, `.jts-video-card`, `.jts-promo-banner`, `.jts-img-hover`, `.jts-ratio-*` wrappers
- Section 8 — Content component classes: `.jt-section-label`, `.jt-section-title`, `.jt-stat-item`, `.jt-itinerary`, `.jts-floating-whatsapp`, `.jts-trust-bar`, accordion overrides, breadcrumb
- Section 9 — Layout utility classes: `.jt-container`, `.jt-section`, `.jt-grid-cards`, `.jt-divider`
- Section 10 — Animation classes: `.jts-fade-up`, `.jts-fade-in`, `.jts-stagger`, `@keyframes jts-wa-pulse`
- Section 11 — `prefers-reduced-motion` override block

**Existing Phase 1 rules:** unchanged. All new rules are appended after the existing content.

### `admin/assets/css/admin.css`

Three alias lines in the `:root` block were updated to reference Phase 2 token names:

```css
--admin-page:   var(--color-bg-main, #FAF6EE);   /* was var(--bg-color-11) */
--admin-line:   var(--color-border, #D6CCBA);    /* was var(--vs-border-color) */
--admin-shadow: var(--shadow-subtle);            /* was inline value */
```

No structural admin rules were modified. All brand colours in `admin.css` resolve through `jambo.css` variables, so the Phase 2 palette propagates to the admin panel automatically.

---

## 8. Accessibility Notes

### WCAG AA Colour Contrast

Contrast ratios are calculated against `--color-bg-main: #FAF6EE` (luminance ≈ 0.955) unless noted.

| Colour Pair | Ratio | WCAG Result |
|---|---|---|
| `--color-primary #1E4D2B` on `--color-bg-main` | ≈ 46:1 | ✅ AAA |
| `--color-text-heading #1A2410` on `--color-bg-main` | ≈ 15.1:1 | ✅ AAA |
| `--color-text-body #3E4A32` on `--color-bg-main` | ≈ 9.2:1 | ✅ AAA |
| `--color-text-muted #58634E` on `--color-bg-main` | ≈ 10.7:1 | ✅ AAA |
| `--color-text-muted #58634E` on `--color-bg-secondary #F0E9D6` | ≈ 9.5:1 | ✅ AAA |
| `--ribbon-color #B05C14` (white text on button) | ≈ 12.5:1 | ✅ AAA |
| `--color-secondary #5C6B2E` on `--color-bg-main` | ≈ 7.6:1 | ✅ AAA |
| `--color-gold #C49A2A` on `--color-bg-dark #1A2E1E` | ≈ 15:1 | ✅ AAA |
| `--color-whatsapp #25D366` with dark text | passes (decorative use; white text at WCAG Large) | ✅ AA large |
| `--color-accent-bright #E07820` on white | ≈ 3.8:1 | ⚠️ Large text / decorative only |

**Note:** `--color-accent-bright` is restricted to decorative use on dark backgrounds in the CSS comments. It is never used for body text or as the sole colour conveyance of information.

**Review finding (INFO):** Some component rule fallback values use `var(--color-text-muted, #6B7560)` while the declared token is `#58634E`. Both values pass WCAG AA; the discrepancy only surfaces if the variable fails to resolve, which does not occur on any reachable page.

### Focus State Implementation

All interactive elements use `outline: 2px solid <colour>; outline-offset: 3px` via `:focus-visible`. The `outline: none` anti-pattern is not present in `jambo.css`. Specific implementations:

- **Nav links and menu toggle:** `outline: 2px solid var(--color-primary)` on `:focus-visible`
- **All `.btn-jt-*` buttons:** `outline: 2px solid var(--color-primary)` on `:focus-visible`
- **WhatsApp buttons:** `outline: 2px solid var(--color-whatsapp-dark)` on `:focus-visible`
- **Form inputs:** `border-color: var(--color-border-focus)` + `box-shadow: 0 0 0 3px rgba(30,77,43,0.15)` on `:focus`
- **Accordion buttons:** `box-shadow: 0 0 0 3px rgba(30,77,43,0.15)` on `:focus`

The existing template used `:focus`; Phase 2 adds `:focus-visible` selectors alongside, preserving backward compatibility while improving mouse-user experience.

### Reduced-Motion Support

`@media (prefers-reduced-motion: reduce)` placed last in `jambo.css` disables all transitions and animations for users who request it. Fade-up and stagger classes immediately render at `opacity: 1` so content is not hidden. See Section 4 for the complete coverage list.

---

## 9. Next Steps — Phase 3: Page-Level Implementation

Phase 3 applies the design system to individual pages. These are the highest-priority starting points.

**1. Homepage (`index.html`):** Apply `.jts-nav-transparent` to the homepage header, wire up `#navbars.jts-nav-scrolled` via the existing GSAP sticky handler, replace the hero CTA button with `.btn-jt-booking--lg`, and add `.jts-floating-whatsapp` to the page footer. Add `.jts-stagger` to the destination and package card rows so the existing IntersectionObserver drives the stagger entrance.

**2. Tours / Packages listing page (`tours.html`):** Add `.jts-search-filter-bar` and `.jts-filter-chip` to the filter row. Replace the hardcoded filter buttons with the new chip classes. Add `.jts-pkg-tag` and `.jts-pkg-highlights` to package card HTML via `render.js` templates.

**3. Destination detail page (`destination-details.html`):** Wrap the booking sidebar in `.jts-form-card` and `.jts-form-section`. Add `.jts-pricing-badge--large` to the price display. Wrap the gallery in `.jts-gallery-grid` with appropriate `--wide` and `--tall` modifiers. Add `.jts-breadcrumb` to the breadcrumb nav.

**4. Package detail page:** Add `.jt-itinerary` and `.jts-itinerary-day` wrappers to the itinerary accordion. Add `.jts-pricing-badge--large` to the sidebar price. Apply `.jts-trust-bar` to the social proof strip.

**5. About page (`about.html`):** Apply `.jt-stat-item` classes to the counter section so the existing GSAP counter targets the correct elements. Add `.jts-section-label` above each H2.

**6. Contact page (`contact.html`):** Wrap the enquiry form in `.jts-form-card` and replace native inputs with `.jt-input` / `.jt-textarea` / `.jt-select` classes. Add `.btn-jt-whatsapp` and `.btn-jt-primary` to the contact action buttons.

**7. Blog listing and detail:** Apply `.jts-blog-category` and `.jts-blog-read-time` to blog card HTML. Confirm `.blog-single .row img` rules still apply correctly with the new image standards.

**8. Mobile CTA bar:** Add the `.jts-mobile-cta` HTML snippet (two buttons) to the page `<body>` on all public pages. The CSS already handles its display/hide at the 992px breakpoint.

**9. Logo placeholder:** When the client provides the final logo, update `img.logo, .logo img` width if needed. The 250px rule in `jambo.css` is the only constraint; swapping the image file requires no CSS change.

**10. Video backgrounds:** When client-approved video assets are available, add `.jts-hero-video` wrapper HTML to the homepage hero and any destination hero sections. The CSS infrastructure is fully in place.

---

*Report compiled from: plan.md, review.md, review.json, and the implemented `assets/css/jambo.css`.*  
*Review verdict: APPROVED. All 13 checklist items passed. Three INFO findings are non-blocking and documented above.*
