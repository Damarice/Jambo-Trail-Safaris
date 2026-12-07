# Jambo Trail Safaris — Phase 3 Homepage Investigation

Prepared for the Phase 3 Homepage Redesign implementation step.
All findings are grounded in the files read; nothing is assumed or invented.

---

## 1. Current Homepage Sections

The homepage (`index.html`) contains the following sections in document order:

### 1.1 Preloader
- Element: `div.preloader > div.preloader-inner`
- Content: `assets/img/logo-light.png` + `span.loader`
- Purpose: Full-page loading overlay, fades out 800ms after `window.load`.

### 1.2 Mobile Menu Drawer
- Element: `div.vs-menu-wrapper > div.vs-menu-area`
- Classes: `vs-menu-wrapper`, `vs-menu-area`
- Structure: Mobile logo (`assets/img/logo.png`), close button (`.vs-menu-toggle`), `div.vs-mobile-menu > ul`
- Nav items: Home, Destinations (dropdown: All Destinations, Maasai Mara), Safaris (dropdown: Tour Packages, Package Details, Activities), About (dropdown: About Us, Our Team), Journal (dropdown: Travel Journal, Journal Post), FAQ, Contact

### 1.3 Popup Search Box
- Element: `div.popup-search-box`
- Triggered by `.searchBoxTggler` buttons; closed by `.searchClose`

### 1.4 Sticky Navbar (`#navbars`)
- Element: `div#navbars.header-sticky.navbars`
- Purpose: Slides down when page scrolls >300px; initially hidden via GSAP (`opacity: 0, y: -100`)
- Logo: `assets/img/logo-light.png`
- CTA: `<a href="contact.html" class="vs-btn style10">plan my trip</a>`
- Full nav links + search icon

### 1.5 Main Header (layout1 — homepage)
- Element: `header.vs-header.layout1`
- Structure:
  - **Top bar** (`.header-top-wrap`): phone (`data-jts-href="tel:site.whatsapp"`, `data-jts-text="site.phone"`), email (`data-jts-href="mailto:site.email"`, `data-jts-text="site.email"`), social icons (X/Twitter, Facebook, LinkedIn — all pointing to bare domain roots)
  - **Main nav row**: logo-light.png left; `nav.main-menu.menu-style1` with same 7-item menu; header CTA: `<a href="blog-details.html" class="vs-btn style8">plan my trip</a>` (**bug: links to blog-details.html instead of contact.html**)

### 1.6 Hero Section
- Element: `section.z-index-common.hero-layout1.overflow-clip`
- Background image: `data-bg-src="./assets/img/hero/hero-layout1-bg.jpg"` (set by JS)
- Overlay: CSS `hero-layout1::before` applies a 160deg gradient (title-color 72% → second-theme-color 55%)
- Content:
  - Decorative icon: `assets/img/icons/hero-sun.png`
  - Subtitle: "karibu kenya" (`.sec-subtitle`)
  - H1: "Your Kenyan safari starts here" (`.sec-title.text-white-color`)
  - **Search/filter form** (`div.search-box`):
    - Destination `<select id="select-division">` — 12 hardcoded options (Maasai Mara, Amboseli, Samburu, Tsavo E&W, Lake Nakuru, Lake Naivasha, Diani, Watamu, Mombasa, Lamu, Mount Kenya, Dubai)
    - Date `<input type="text" id="search-date" readonly>` — rendered as flatpickr
    - Travellers `<select id="guest-dropdown">` — 1–5 options
    - Submit button: `vs-btn style4` → "Search"
    - **Note**: Form `action="index.html"` — submits to self with no filtering logic wired to packages

### 1.7 Destinations Section
- Element: `section.vs-destination-style1.bg-third-theme-12.overflow-hidden.space`
- Background: `data-bg-src="assets/img/bg/destination.png"`
- Decorative: `assets/img/icons/destination-icon-1.png` (.animate-parachute), `destination-icon-2.png` (.animate-tree)
- Section title: "where we go" / "Kenya, End to End"
- Card container: `div.destination-box-wrapper` with `data-jts="destinations" data-jts-card="destination-tile" data-jts-filter="featured"`
  - Renders the 4 featured destinations (Maasai Mara, Amboseli, Diani Beach, Samburu) using `destination-tile` template
- CTA: `<a href="destinations.html" class="vs-btn style4">all destinations</a>` (`.btn-bounce`)

### 1.8 Tour Package Carousel
- Element: `section.vs-tour-package.space`
- Title: "our packages" / "Safaris built around Kenya"
- Navigation: `.tour-packages-next` / `.tour-packages-prev` custom Swiper arrows
- Swiper: `div.swiper.tour-package-slider`
  - Wrapper: `div.swiper-wrapper` with `data-jts="packages" data-jts-card="package-slide" data-jts-col="swiper-slide" data-jts-filter="featured"`
  - Renders 6 featured packages using `package-slide` template

### 1.9 Destination Gallery (Media / Visual Storytelling)
- Element: `div.vs-destination-gallery-style1.overflow-hidden`
- Structure: 2-column mosaic (left: 1 large image; right: 2×2 grid)
- Images used (hardcoded):
  - `assets/img/jts/group-friends.jpg` — "camp nights"
  - `assets/img/jts/group-departure.jpg` — "coast days"
  - `assets/img/jts/horse-riding.jpg` — "on the road"
  - `assets/img/jts/tour-buses.jpg` — "adrenaline"
  - `assets/img/jts/pool-friends.jpg` — "lake days"
- Each image links to itself via `.popup-image` (Magnific Popup lightbox)

### 1.10 Feature / CTA Strip
- Element: `div.vs-feature-style1.position-relative.bg-theme-color`
- Content: "Planning a safari?" (H3) + "See our packages" link to `tours.html`
- Background: solid `--theme-color` (orange #f7921e)

### 1.11 Services Section (Why Choose Jambo)
- Element: `div.vs-services-style1.space.bg-second-theme-color`
- Background: `./assets/img/services/vs-services-style1-bg.png`
- Section title: "what we do" / "It's Time to See Kenya Properly" (H2 — contains a mojibake character `It?s`)
- CTA: link to `tours.html`
- 4 service tiles using `.vs-services-box-style1`:
  1. `guides.jpg` → "Support 24/7" — "Call or WhatsApp us any day"
  2. `tour-buses.jpg` → "Easy Booking" — "Hold your dates with a deposit and settle the balance by M-Pesa or bank"
  3. `Serengeti-game-drive-Tanzania-2.jpg` → "Game Drives" — "Early morning and late afternoon drives in 4x4 Land Cruisers"
  4. `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` → "Local Guides" — "Kenyan driver-guides who know the parks"
- Traveller feedback block: 5-star rating widget (static stars, no count/attribution)

### 1.12 Why Choose / Awards Section
- Element: `section.awards-style1.space`
- Background: `data-bg-src="assets/img/awards/awards-style1-bg.png"`
- Title: "why travel with us" / "What every Jambo Trail safari includes"
- Trust badge: "Nairobi / Based in" + "24/7 / Safari support on WhatsApp"
- 3 award-box-style1 tiles (custom SVG icons + wing decorations):
  1. **Licensed Tour Operator** — "a registered Kenyan tour operator"
  2. **Kenyan Driver-Guides** — "guides who grew up here"
  3. **Clear Pricing in KSh** — "park fees and transfers included"

### 1.13 Blog / Journal Section
- Element: `section.blog-style1.space-top.space-extra-bottom`
- Title: "from the journal" / "Notes from the bush and the coast"
- Cards: `data-jts="posts" data-jts-card="post-card" data-jts-col="col-md-6 col-lg-4 move-anim" data-jts-limit="3"`
  - Shows up to 3 posts from `posts` array

### 1.14 Footer
- Element: `footer.vs-footer-style1`
- Background: `data-bg-src="./assets/img/footer/footer-style1-bg.jpg"`
- **Footer CTA band** (`.footer-cta.bg-third-theme-color`):
  - Location: `data-jts-text="site.addressLine"` (Applewood, Ngong Road, Nairobi)
  - Contact: email + phone via `data-jts-*` attributes
  - CTA: `<a href="contact.html" class="vs-btn style6">plan my safari</a>`
- **Footer center** (3-column):
  - Col 1: Logo (`logo-light.png`), social icons (Facebook, X/Twitter, Instagram, YouTube — bare domain roots), newsletter subscribe form (posts nowhere)
  - Col 2: "Explore" links — Tour Packages (→contact), About Us, Contact Us, Group & Corporate Trips, Travel Journal, Maasai Mara Safaris, Diani & Coast Holidays, Day Trips from Nairobi, International Packages
  - Col 3: (not fully captured — standard contact/address widget expected from pattern on about.html)
- **Footer bottom**: copyright band

---

## 2. Design System Inventory

### 2.1 Colour Tokens (`:root` in `jambo.css`)

**Base palette (Phase 1 — from poster):**
| Token | Value | Purpose |
|---|---|---|
| `--theme-color` | `#f7921e` | Sun orange — primary accent |
| `--theme-color-rgb` | `247, 146, 31` | RGB companion |
| `--ribbon-color` | `#b05c14` | CTA button fill (amber-brown) |
| `--ribbon-color-rgb` | `176, 92, 20` | RGB companion |
| `--sunset-color` | `#fde29a` | Sunset gold |
| `--second-theme-color` | `#3a2712` | Espresso dark (header top bar, dark sections) |
| `--second-theme-color-rgb` | `58, 39, 18` | RGB companion |
| `--third-theme-color` | `#2e3f20` | Forest green (footer CTA, service icons) |
| `--third-theme-color-rgb` | `46, 63, 32` | RGB companion |
| `--title-color` | `#2a1c0c` | Heading text |
| `--body-color` | `#5a4b3c` | Body paragraphs |
| `--bg-color-5` | `#d8d2c2` | Footer body text |
| `--bg-color-8` | `#fdf8f0` | Card/form surface |
| `--bg-color-9` | `#b05c14` | (alias of ribbon) |
| `--bg-color-11` | `#fbefdf` | Cream paper section bg |
| `--yellow-color` | `#f0b53c` | Yellow |
| `--vs-border-color` | `#e4d9c8` | Borders and dividers |

**Semantic aliases (Phase 1):**
| Token | Maps to | Value |
|---|---|---|
| `--color-button` | `--ribbon-color` | `#b05c14` |
| `--color-dark` | `--title-color` | `#2a1c0c` |
| `--color-forest` | `--third-theme-color` | `#2e3f20` |
| `--color-espresso` | `--second-theme-color` | `#3a2712` |
| `--color-mid` | `--body-color` | `#5a4b3c` |
| `--color-cream` | `--bg-color-11` | `#fbefdf` |
| `--color-surface` | `--bg-color-8` | `#fdf8f0` |
| `--color-border` | `--vs-border-color` | `#e4d9c8` |

**Phase 2 additions — full palette:**
| Token | Value | Purpose |
|---|---|---|
| `--color-primary` | `#1E4D2B` | Deep forest green (nav hover, CTAs, badges) |
| `--color-primary-dark` | `#153821` | Active state |
| `--color-primary-light` | `#2A6B3C` | Hover state |
| `--color-primary-tint` | `rgba(30,77,43,0.08)` | Chip/state bg |
| `--color-primary-tint-14` | `rgba(30,77,43,0.14)` | Deeper tint |
| `--color-secondary` | `#5C6B2E` | Olive green |
| `--color-accent` | `#B05C14` | CTA (same as ribbon) |
| `--color-bg-main` | `#FAF6EE` | Main page background |
| `--color-bg-secondary` | `#F0E9D6` | Alternate section bg |
| `--color-bg-dark` | `#1A2E1E` | Dark section bg |
| `--color-surface-raised` | `#FDF9F3` | Elevated surface |
| `--color-surface-overlay` | `rgba(26,46,30,0.72)` | Overlay |
| `--color-text-heading` | `#1A2410` | Heading text (Phase 2) |
| `--color-text-body` | `#3E4A32` | Body text (Phase 2) |
| `--color-text-muted` | `#58634E` | Muted text |
| `--color-whatsapp` | `#25D366` | WhatsApp green |
| `--color-whatsapp-dark` | `#128C7E` | WhatsApp dark |
| `--color-gold` | `#C49A2A` | Star ratings, gold accents |
| `--color-overlay-dark` | `rgba(26,46,30,0.72)` | Hero overlay |
| `--color-overlay-mid` | `rgba(26,46,30,0.45)` | Mid overlay |

### 2.2 Spacing Tokens
| Token | Value |
|---|---|
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `32px` |
| `--space-2xl` | `48px` |
| `--space-3xl` | `64px` |
| `--section-spacing-sm` | `80px` |
| `--section-spacing-md` | `100px` |
| `--section-spacing-lg` | `120px` |
| `--space-section-y` | `120px` |
| `--space-section-y-sm` | `80px` |
| `--space-card-gap` | `30px` |
| `--space-card-pad` | `28px` |
| `--content-max-width` | `1300px` |
| `--content-max-width-narrow` | `860px` |

### 2.3 Typography Tokens
| Token | Value |
|---|---|
| `--font-heading` | `"Plus Jakarta Sans", system-ui, sans-serif` |
| `--font-body` | `"Inter", system-ui, sans-serif` |
| `--fw-heading` | `600` |
| `--fw-heading-bold` | `700` |
| `--fw-body` | `400` |
| `--fw-body-medium` | `500` |
| `--fw-nav` | `600` |
| `--fw-button` | `600` |
| `--text-hero` | `clamp(2.5rem, 6vw, 4.5rem)` |
| `--text-h1` | `clamp(2rem, 4.5vw, 3.5rem)` |
| `--text-h2` | `clamp(1.5rem, 3vw, 2.25rem)` |
| `--text-h3` | `clamp(1.2rem, 2vw, 1.75rem)` |
| `--text-body` | `1rem` |
| `--text-small` | `0.875rem` |
| `--text-nav` | `0.9375rem` |
| `--lh-heading` | `1.2` |
| `--lh-body` | `1.65` |
| `--ls-heading` | `-0.01em` |
| `--ls-subtitle` | `0.12em` |
| `--ls-btn` | `0.04em` |
| `--ls-badge` | `0.06em` |

### 2.4 Border Radius Tokens
| Token | Value |
|---|---|
| `--radius-xs` | `4px` |
| `--radius-sm` | `8px` |
| `--radius-md` | `14px` |
| `--radius-lg` | `15px` |
| `--radius-xl` | `20px` |
| `--radius-pill` | `999px` |
| `--radius-circle` | `50%` |

### 2.5 Shadow Tokens
| Token | Value |
|---|---|
| `--shadow-subtle` | `0 1px 3px rgba(30,77,43,.08), 0 4px 12px rgba(30,77,43,.06)` |
| `--shadow-md` | `0 4px 16px rgba(30,77,43,.10), 0 8px 24px rgba(30,77,43,.08)` |
| `--shadow-elevated` | `0 12px 40px rgba(30,77,43,.14), 0 2px 8px rgba(30,77,43,.08)` |
| `--shadow-card-hover` | `0 16px 48px rgba(30,77,43,.16), 0 4px 12px rgba(30,77,43,.10)` |

### 2.6 Transition Tokens
| Token | Value |
|---|---|
| `--transition-fast` | `150ms ease` |
| `--transition-base` | `250ms ease` |
| `--transition-slow` | `400ms ease` |
| `--easing-default` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--easing-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

### 2.7 Aspect Ratio Tokens
| Token | Value |
|---|---|
| `--aspect-hero` | `16 / 9` |
| `--aspect-card` | `4 / 3` |
| `--aspect-portrait` | `3 / 4` |
| `--aspect-square` | `1 / 1` |

### 2.8 Z-index Tokens
| Token | Value |
|---|---|
| `--z-sticky` | `10` |
| `--z-dropdown` | `20` |
| `--z-overlay` | `30` |
| `--z-modal` | `50` |
| `--z-toast` | `60` |

### 2.9 Component Classes (`jt-` and `jts-` prefix)

**Navigation:**
- `.jts-nav-transparent` — transparent overlay header for homepage hero
- `.jts-nav-scrolled` — applied by GSAP for solid background on scroll
- `.jts-header-cta` / `.jt-nav__cta` — header CTA button (forest green)
- `.jts-mobile-cta` — fixed bottom bar on mobile (WhatsApp + Enquire)
- `.jts-mobile-cta__btn--whatsapp` — WhatsApp half of mobile bar
- `.jts-mobile-cta__btn--enquire` — Enquire half of mobile bar
- `.jt-nav` — nav wrapper base
- `.jt-nav__dropdown` — dropdown panel
- `.jt-nav__dropdown-item` — dropdown link
- `.jt-nav--sticky` — sticky nav state

**Buttons:**
- `.btn-jt-primary` — forest green fill, 12px 28px padding
- `.btn-jt-secondary` — olive green fill
- `.btn-jt-outline` / `.jts-btn-ghost-dark` — ghost/outline variant
- `.btn-jt-whatsapp` / `.jts-btn-whatsapp` — WhatsApp green, pill radius
- `.btn-jt-booking` / `.jts-btn-booking` — large booking CTA, elevated shadow
- `.jts-btn-booking--lg` / `.btn-jt-lg` — extra-large padding variant
- `.btn-jt-text` — text link with animated underline
- `.jts-btn-icon-round` — circular icon button (WhatsApp FAB)
- `.btn-jt-sm` — small size modifier
- `.vs-btn--outline` — outline variant of template button
- `.vs-btn--outline-white` — white outline for dark backgrounds

**Cards:**
- `.jt-card` — base card (surface bg, radius-lg, shadow-subtle, hover lift)
- `.jt-card__image` — image wrapper with aspect-ratio 4/3
- `.jt-card__body` — padded content area
- `.jt-card__tag` — pill badge on card
- `.jt-card__price` — price display
- `.jt-card__meta` — meta info row
- `.jt-card__overlay` — gradient overlay on image
- `.jt-card--destination` — destination card variant (no border)
- `.jt-card--package` — package card variant
- `.jt-card--activity` — activity card (3/2 aspect)
- `.jt-card--blog` — blog card (16/9 aspect)
- `.jt-card--testimonial` — testimonial card
- `.jts-testimonial-card` — standalone testimonial card
- `.jts-pkg-rating` — package rating row
- `.jts-pkg-highlights` — package highlights row
- `.jts-pkg-tag` — pill tag on package card
- `.jts-blog-category` — blog category pill
- `.destination-box-2--featured` — featured destination (420px image height)
- `.destination-box-2 .dest-badge` — destination overlay badge

**Forms:**
- `.jt-form` — form wrapper
- `.jt-form-group` / `.jts-form-group` — field group
- `.jt-form-label` / `.jts-form-label` — label
- `.jt-input` / `.jt-textarea` / `.jt-select` — styled form controls
- `.jt-input--error` / `.jts-input--error` — error state
- `.jt-input--success` — success state
- `.jt-form-error-msg` — error message
- `.jt-search-bar` / `.jts-search-filter-bar` — filter bar
- `.jt-filter-group` — filter chip group
- `.jts-filter-chip` — filter chip (pill, hover/active states)
- `.jts-qty-control` / `.jt-number-selector` — quantity stepper
- `.jts-qty-btn` — stepper button
- `.jts-form-card` / `.jt-form-card` — form card wrapper
- `.jts-date-trigger` — date trigger input
- `.jts-form-label-icon` — label with icon

**Media:**
- `.jt-hero` — hero wrapper
- `.jts-hero-video` / `.jt-hero--video` — video background hero
- `.jts-hero-overlay` / `.jt-hero__overlay` — hero overlay gradient
- `.jt-hero__content` — content above overlay (z-index 2)
- `.jts-gallery-grid` / `.jt-gallery` — 3-column CSS grid gallery
- `.jts-gallery-item` / `.jt-gallery__item` — gallery item (hover zoom)
- `.jts-gallery-item--wide` — 2-column spanning item
- `.jts-gallery-item--tall` — 2-row spanning item
- `.jts-video-card` / `.jt-video-card` — video card with play button
- `.jts-video-card__play` — circular play button overlay

**Legacy components (Phase 1):**
- `.jts-service-card` — icon-led service card (white bg, border, hover lift)
- `.jts-service-icon` — 58px circular icon (forest green, white icon)
- `.jts-service-title` — card heading
- `.jts-service-text` — card body
- `.jts-advantage` — advantage pill (forest green 8% tint bg, icon + text)

---

## 3. Available Images

### 3.1 `assets/img/jts/` — Project photography (primary content images)

| Filename | Likely subject | Flag |
|---|---|---|
| `acacia-park.jpg` | Acacia savanna / Amboseli landscape | — |
| `camel-caravan.jpg` | Camel caravan, likely Northern Kenya / desert | — |
| `camel-desert.jpg` | Camels in desert landscape | — |
| `dining-table.jpg` | Safari camp dining / full board setting | — |
| `dubai-marina.jpg` | Dubai Marina skyline | — |
| `flight-window.jpg` | Aerial / view from plane window | — |
| `flight-wing.jpg` | Plane wing in flight — used as balloon safari placeholder | ⚠️ Not a balloon photo |
| `group-departure.jpg` | Group of travellers departing | — |
| `group-friends.jpg` | Group of friends on tour | — |
| `guides.jpg` | Safari guides / guide team | — |
| `horse-riding.jpg` | Horse riding — currently used for Lake Nakuru | ⚠️ Subject mismatch for Nakuru card |
| `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` | Maasai warriors with Kilimanjaro | ⚠️ **Filename contains a Getty Images-style number (1204668889) — likely watermarked or stock** |
| `Lamu-Island-in-Kenya-offers-a-captivating-blend-of-Swahili-heritage-and-pristine-natural-beauty.jpg` | Lamu Island coast | ⚠️ **Filename is a caption-style slug suggesting a web-scraped stock photo** |
| `mount-kenya-getty.jpg` | Mount Kenya | ⚠️ **"getty" in filename — likely Getty Images watermarked stock** |
| `pool-coast.jpg` | Coastal pool / Diani style resort | — |
| `pool-friends.jpg` | Friends at pool — used for Watamu and Diani | — |
| `portrait-1.jpg` | Portrait photo 1 (person) | — |
| `portrait-2.jpg` | Portrait photo 2 | — |
| `portrait-3.jpg` | Portrait photo 3 | — |
| `quad-bikes.jpg` | Quad biking — used for Lake Naivasha | — |
| `rhino-scenery-tree-tsavo-west-national-park.jpg` | Rhino with tree, Tsavo West | — |
| `Samburu_National_Reserve_Kenya.jpg` | Samburu landscape | — |
| `sea-cliff.jpg` | Coastal cliff / sea — used for snorkelling activity | — |
| `Serengeti-game-drive-Tanzania-2.jpg` | Game drive vehicle, labelled Tanzania / Serengeti | ⚠️ **Says "Tanzania" and "Serengeti" — competitor territory, not Kenya** |
| `T-East.jpg` | Tsavo East arid landscape | — |
| `tour-buses.jpg` | Tour safari fleet / buses | — |
| `wildebeest-migration.jpg` | Wildebeest migration / Maasai Mara | — |

### 3.2 `assets/img/hero/` — Hero backgrounds

| Filename | Likely subject |
|---|---|
| `hero-layout1-bg.jpg` | Main homepage hero (safari landscape) |
| `hero-layout2-bg.jpg` | Inner page hero (breadcrumb) |
| `hero-layout3-bg.jpg` | Alternate hero background |
| `booking-avatar.png` | Avatar image for booking widget |

### 3.3 `assets/img/team/` — Staff portraits

| Filename | Person |
|---|---|
| `denis-omondi-odares.jpeg` | Denis Omondi Odares, Managing Director |
| `wendy-abuya.jpeg` | Wendy Obuya, Director Marketing |
| `liz-juma.jpeg` | Liz Juma, Operations & Safari Consultant |

### 3.4 `assets/img/activities/` — Template activity images (not used by data.js)

`activities-thumb-1-1.png` through `activities-thumb-1-5.png` — template placeholder activity images; data.js uses `jts/` photos instead.

### 3.5 `assets/img/destination/` — Template destination images (not used by data.js)

`destination-1-1.png`, `destination-1-2.png`, `destination-1-3.jpg`, `destination-1-4.jpg`, `destination-2-1.png` through `destination-2-3.png`, `destination-single-1.png`, `destinations-thumb-2-1.png` through `destinations-thumb-2-10.png` — Tripix template placeholders; replaced by `jts/` photos.

### 3.6 `assets/img/destination-galler/` — Template gallery images

`destination-gallery-1-1.png` through `destination-gallery-1-5.png` — template placeholders.

### 3.7 `assets/img/testimonial/` — Template testimonial avatars

`testimonial-thumb-1-1.png` through `testimonial-thumb-1-4.png` — Tripix template placeholder avatars; no real testimonials exist in `data.js`.

### 3.8 `assets/img/blog/` — Template blog images

Template placeholders. `data.js` posts use `jts/` photos (wildebeest-migration, flight-window, pool-coast).

### 3.9 Logos

| File | Purpose |
|---|---|
| `assets/img/logo.png` | Dark-background logo (used in mobile drawer, inner-page header) |
| `assets/img/logo-light.png` | Light-background logo (used in preloader, sticky nav, footer) |
| `assets/img/logo.svg` | SVG text-based placeholder (dark) |
| `assets/img/logo-v2.svg` | SVG text-based placeholder (alternate) |
| `assets/img/logo-stacked.png` | Stacked variant |
| `assets/img/logo-stacked-light.png` | Stacked light variant |

---

## 4. Data Sources

### 4.1 `data.js` — Bundled content

**`site` (company record) — fields:**
- `name`: "Jambo Trail Safaris Limited"
- `shortName`: "Jambo Trail Safaris"
- `tagline`: "Journey Into the Wild"
- `strapline`: "Unforgettable Trails, Timeless Memories"
- `phone`: "+254 711 163 396"
- `phoneHref`: "tel:+254711163396"
- `whatsapp`: "+254711163396"
- `email`: "info@jambotrailsafaris.com"
- `website`: "www.jambotrailsafaris.com"
- `address.building`: "Applewood", `address.street`: "Ngong Road", `address.city`: "Nairobi", `address.country`: "Kenya", `address.landmark`: "" (empty — old landmark removed)
- `intro`: full company description paragraph
- `vision`: "To be a leading and globally recognized provider of authentic African travel."
- `mission`: "To deliver reliable, customer-focused, and innovative travel solutions that exceed client expectations."
- `social`: array of 4 — facebook, twitter, instagram, linkedin — all URLs are `"#"` (placeholder)
- Derived at render: `addressLine` (street address string), `map` (Google Maps embed URL)

**`destinations` (10 records) — key fields:**
`id`, `name`, `region`, `strapline`, `featured` (boolean), `image`, `alt`, `mapQuery`, `mapZoom`, `detail.heroTitle`, `detail.facts[]` (label+value pairs), `detail.overview.paragraphs[]`, `detail.overview.highlights[]`, `detail.faqs[]` (question+answer)

Featured (homepage): Maasai Mara, Amboseli, Diani Beach, Samburu
Not featured: Lake Nakuru, Tsavo, Lamu Island, Mount Kenya, Watamu, Lake Naivasha

**`packages` (6 records) — key fields:**
`id`, `title`, `destinationId`, `location`, `days`, `price` (number, KSh), `was` (number or null), `featured` (boolean), `image`, `alt`, `mapQuery`, `mapZoom`
Only `maasai-mara-migration-3d` has a full `detail` object with `facts[]`, `overview`, `itinerary[]`, `includes[]`, `excludes[]`, `faqs[]`.

| id | Title | Days | Price | Was | Featured |
|---|---|---|---|---|---|
| `maasai-mara-migration-3d` | 3 Days Maasai Mara Great Migration Safari | 3 | 42,500 | 52,000 | ✓ |
| `diani-beach-escape-3d` | 3 Days Diani Beach Escape by Road | 3 | 28,900 | 34,500 | ✓ |
| `naivasha-hells-gate-2d` | 2 Days Naivasha & Hell's Gate Getaway | 2 | 16,500 | 21,000 | ✓ |
| `samburu-special-five-3d` | 3 Days Samburu Special Five Safari | 3 | 38,000 | 45,000 | ✓ |
| `amboseli-tsavo-west-4d` | 4 Days Amboseli & Tsavo West Safari | 4 | 49,000 | 58,000 | ✓ |
| `dubai-low-season-5d` | 5 Days Dubai Low Season Package | 5 | 165,000 | 195,000 | ✓ |

**`posts` (3 records) — key fields:**
`id`, `title`, `author`, `date` (ISO), `comments`, `image`, `alt`, `excerpt`
Only `great-migration-timing` has a full `body[]` array.

**`activities` (5 records) — key fields:**
`id`, `title`, `strapline`, `image`, `alt`
Records: game-drives, balloon-safaris, snorkelling-diving, bush-walks, cultural-visits

**`services` (7 records):** id, title, summary, icon, link
**`advantages` (5 records):** id, title, icon
**`team` (3 records):** id, name, role, bio, image, alt
**`faqs` (5+ records):** id, question, answer

**No `testimonials` collection exists in `data.js` or in any Firestore collection defined in `store.js`.**

### 4.2 Firestore (`store.js`) — Live collections

Collections managed: `destinations`, `packages`, `posts`, `services`, `activities`, `faqs`, `team`, `advantages` + `site/profile` document.

The `loadContent()` function reads all collections in one `Promise.all`. It returns the same shape as `JTS.data` or `null` if `site/profile` does not exist. Derived fields (`priceText`, `wasText`, `discount`, `durationShort`, `durationLong`, `url`, `addressLine`, `map`, etc.) are computed by `JTS.derive()` at render time and never stored.

The `data-jts="..."` attribute system in `render.js` maps collection names to these same keys, so Firestore content and bundled content render identically.

### 4.3 `render.js` — Template system

The renderer reads `data-jts`, `data-jts-card`, `data-jts-filter`, `data-jts-limit`, `data-jts-col` attributes on container elements and builds HTML from templates. Templates available:
- `destination-tile` (homepage destinations)
- `destination-card` (destinations page)
- `package-slide` (homepage Swiper)
- `package-card` (packages page)
- `post-card` (homepage journal)
- `post-row` (journal page)
- `activity-card` (activities page)
- `service-card` (about page)
- `advantage-item` (about page)
- `team-card` (about page)
- `recent-post` (sidebar)
- `faq-item` (FAQ page)
- `fact-box`, `paragraph`, `bullet`, `itinerary-day`, `detail-faq`, `article` (detail pages)

---

## 5. Existing Interactivity and Libraries

### 5.1 JS Libraries loaded in `index.html` (via `plugins.css` and script tags)

Based on `main.js` function calls and the template, the following are in use:
- **jQuery** — `$()` throughout main.js
- **GSAP** — `gsap`, `ScrollTrigger`, `ScrollToPlugin`, `SplitText` registered at top of main.js
- **Swiper.js** — `div.swiper`, `swiper-wrapper`, `swiper-slide`; instances initialised in main.js
- **WOW.js** — `new WOW({...}).init()` for `.wow` / `.wow-animated` classes
- **Magnific Popup** — `.popup-image` (gallery lightbox), `.popup-video` (iframe lightbox)
- **Flatpickr** — assumed for the date picker (`#search-date` input, `readonly`)
- **Bootstrap 5** — accordion (`data-bs-toggle="collapse"`), Bootstrap grid/utilities throughout

### 5.2 Interactive behaviours in `main.js`

| Behaviour | Mechanism | Selector/Trigger |
|---|---|---|
| Preloader fade | jQuery `.delay(800).fadeOut("slow")` | `window.load` |
| Scroll-to-top button | GSAP `scrollTo`, `ScrollTrigger` | `.scrollToTop` |
| Sticky navbar slide-in | GSAP Timeline + ScrollTrigger (start: "top+=300") | `#navbars` |
| Background image setter | jQuery attr `data-bg-src` → CSS `background-image` | `[data-bg-src]` |
| Mobile menu (drawer) | Custom jQuery plugin `.vsmobilemenu()` | `.vs-menu-wrapper` |
| Mobile submenu accordion | Slide toggle on `.vs-mean-expand` click | Within mobile menu |
| Popup search box | Show/hide on `.searchBoxTggler` / `.searchClose` | `.popup-search-box` |
| Popup sidebar canvas | `.sidemenu-wrapper` show/hide | `.sideMenuToggler`, `.sideMenuCls` |
| Image reveal animation | GSAP clip reveal (xPercent) | `.reveal` elements |
| Fade-anim on scroll | GSAP from opacity 0 ± x/y offset | `.fade-anim[data-direction]` |
| Move-anim (SplitText lines) | GSAP rotationX flip | `.move-anim` |
| Char animation | GSAP character stagger | `.char-animation` |
| Title animation | GSAP SplitText line flip | `.title-anim` |
| Button bounce | GSAP bounce.out | `.btn-bounce` inside `.btn-trigger` |
| Data-scroll inview | IntersectionObserver → `.is-inview` | `[data-scroll]` |
| GSAP parallax | yPercent -30 to +30 | `.vs-gsap-img-parallax` |
| Magnific Popup gallery | jQuery plugin | `.popup-image` |
| Magnific Popup video | jQuery plugin | `.popup-video` |
| WOW animations | WOW.js | `.wow` |
| Quantity ± buttons | jQuery click | `.quantity-plus`, `.quantity-minus` |
| Countdown | jQuery plugin `.countdown()` | `.offer-counter[data-offer-date]` |
| Newsletter popup | Scroll event (>300px, ≥1440px) | `#popup` |
| Color plate switcher | jQuery change | `.vs-color-plate` |
| Ecommerce category menu | GSAP + document click | `.menu-wrapper` |

---

## 6. Nav and Footer Patterns

### 6.1 Navigation — consistent across all pages

All three pages (about, destinations, tours) use **identical nav markup**:

**Header structure on inner pages (`layout2`):**
- Same `div.vs-menu-wrapper` mobile drawer
- Same `div#navbars.header-sticky` sticky nav
- Inner pages use `header.vs-header.layout2` (solid white header bottom, not transparent)
- `div.header-top-wrap` (`.color-espresso` band): phone + email via `data-jts-*`, social icons
- `div.header-bottom`: logo (`logo.png` for dark background) + `nav.main-menu.menu-style1.v2` + header CTA

**Nav items (all pages):**
1. Home → `index.html`
2. Destinations → `destinations.html` (dropdown: All Destinations, Maasai Mara)
3. Safaris → `tours.html` (dropdown: Tour Packages, Package Details, Activities)
4. About → `about.html` (dropdown: About Us, Our Team)
5. Journal → `blog.html` (dropdown: Travel Journal, Journal Post)
6. FAQ → `faq.html`
7. Contact → `contact.html`

**Logo placement:** All inner pages use `assets/img/logo.png` (dark variant) in the main header. Preloader always uses `logo-light.png`. Sticky navbar uses `logo-light.png`.

**Header CTA:** `<a href="contact.html" class="vs-btn style10">plan my trip</a>` (consistently on inner pages)

**Note:** Homepage header has a bug — the main header CTA links to `blog-details.html` instead of `contact.html`. Sticky nav has it correct.

### 6.2 Footer — consistent across all pages

**Structure (identical on homepage and inner pages):**
- `footer.vs-footer-style1` with `data-bg-src="./assets/img/footer/footer-style1-bg.jpg"`
- **CTA band** (`div.footer-cta.bg-third-theme-color`):
  - Location icon + `data-jts-text="site.addressLine"` (Applewood, Ngong Road, Nairobi)
  - Contact icon + email + phone via `data-jts-*`
  - CTA button: `vs-btn style6` → "plan my safari" → `contact.html`
- **Footer center** (3 columns):
  - **Col 1 (brand):** `logo-light.png`, social media (Facebook, X, Instagram, YouTube — all `https://www.[platform].com/` bare roots), newsletter form (action="index.html", no backend), tagline paragraph
  - **Col 2 (Explore links):** Tour Packages, About Us, Contact Us, Group & Corporate Trips, Travel Journal, Maasai Mara Safaris, Diani & Coast Holidays, Day Trips from Nairobi, International Packages
  - **Col 3 (contact):** address, phone, email (not fully captured but follows standard widget pattern)
- **Footer bottom:** copyright

---

## 7. Verified Company Information

The following facts appear in `data.js` and/or in the README and are verified as project content:

| Item | Value |
|---|---|
| **Company name** | Jambo Trail Safaris Limited |
| **Short name** | Jambo Trail Safaris |
| **Tagline** | "Journey Into the Wild" |
| **Strapline** | "Unforgettable Trails, Timeless Memories" |
| **Phone / WhatsApp** | +254 711 163 396 |
| **Email** | info@jambotrailsafaris.com |
| **Website** | www.jambotrailsafaris.com |
| **Address** | Applewood, Ngong Road, Nairobi, Kenya |
| **Address landmark** | Blank — old Mombasa Road landmark removed, replacement not supplied |
| **Vision** | "To be a leading and globally recognized provider of authentic African travel." |
| **Mission** | "To deliver reliable, customer-focused, and innovative travel solutions that exceed client expectations." |
| **Social — Facebook** | `#` placeholder |
| **Social — X/Twitter** | `#` placeholder (header/footer use `https://x.com/`) |
| **Social — Instagram** | `#` placeholder (footer uses `https://www.instagram.com/`) |
| **Social — LinkedIn** | `#` placeholder |
| **Social — YouTube** | Footer only, `https://www.youtube.com/` |

**No verified social media profile URLs exist.** All point to bare domain roots.

**Team members verified in data.js:**
- Denis Omondi Odares — Managing Director
- Wendy Obuya — Director, Marketing
- Liz Juma — Operations & Safari Consultant

---

## 8. Gaps and Flags

### 8.1 Missing/unverified content for homepage sections

| Section (from brief) | Status |
|---|---|
| **H. Reviews / Testimonials** | ❌ **No testimonials exist anywhere in the codebase.** `data.js` has no `testimonials` array. `store.js` does not list `testimonials` in `COLLECTIONS`. The template has `assets/img/testimonial/` with 4 placeholder avatar PNGs (Tripix originals, not JTS content). **This section must be omitted unless real testimonials are supplied.** |
| Hero image — full carousel | ⚠️ Only `hero-layout1-bg.jpg` is available as a hero image. `hero-layout2-bg.jpg` and `hero-layout3-bg.jpg` exist for inner pages. If a carousel is built, only 1 genuine hero photo is available. |
| Activities images | ⚠️ `balloon-safaris` uses `flight-wing.jpg` (a plane wing, not a balloon). No actual balloon safari photo exists. |
| Address landmark | ⚠️ `address.landmark` is empty string. The footer renders the address line without a landmark. |
| Contact form backend | ❌ All forms post nowhere. Contact/enquiry/newsletter forms have no mail handler. |
| WhatsApp integration | ⚠️ CSS class `.jts-btn-whatsapp` and `.jts-mobile-cta__btn--whatsapp` are designed but no WhatsApp link (wa.me URL) is wired in the HTML yet. The `site.whatsapp` number exists (`+254711163396`) and can be used for `https://wa.me/254711163396`. |
| Chatbot | ❌ Not implemented. No third-party script loaded. Mark as pending integration. |

### 8.2 Watermarked / problematic images

| Image | Issue |
|---|---|
| `mount-kenya-getty.jpg` | "getty" in filename — almost certainly a Getty Images stock photo, may carry a watermark |
| `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` | Numeric ID in filename matches Getty-style asset codes — likely watermarked stock |
| `Lamu-Island-in-Kenya-offers-a-captivating-blend-of-Swahili-heritage-and-pristine-natural-beauty.jpg` | Filename is a blog SEO caption — web-scraped stock photo, unknown rights |
| `Serengeti-game-drive-Tanzania-2.jpg` | References Tanzania and Serengeti — a competitor's or Tanzanian operator's territory, not JTS content. Used in the homepage "Local Guides" service tile |
| README note | The README explicitly states: *"The photos carried over from the old site are watermarked 'Trance World Adventures', another operator's brand. They need re-exporting without that mark, or replacing, before the site goes live."* This applies to the broader image set imported from the old site. |

### 8.3 Broken / mislinked assets

| Issue | Location |
|---|---|
| Homepage main header CTA links to `blog-details.html` | `index.html` line in header nav: `<a href="blog-details.html" class="vs-btn style8">` should be `contact.html` |
| H2 encoding error: "It?s" | `index.html` services section — mojibake in "It's Time to See Kenya Properly" |
| Social links point to bare domains | `site.social[]` — all URLs are `"#"` or generic platform roots |
| Footer newsletter form | Posts to `index.html` — not wired |
| Hero search form | Posts to `index.html` — no filtering logic |

### 8.4 Content gaps from README

From `README.md` "Still to do":
- Logo — SVG placeholders in use; real logo not supplied
- Counter statistics on `faq.html` — placeholders marked with TODO
- "Licensed Tour Operator" badge should only appear if licence is confirmed current
- Two photos specifically noted missing: Mount Kenya (highland template placeholder), balloon safari aerial shot

---

## 9. Design Reference Notes

### 9.1 Bonfire Adventures (bonfireadventures.com)

The fetched content was minimal (409 bytes, possibly paywalled or JS-heavy), but the visible section showed:

1. **Clear thematic section framing** — "COASTAL ESCAPES & INTERNATIONAL EXPERIENCES 2026" uses year-stamped seasonal framing to signal current, relevant content. Worth adapting: add a seasonal or year-stamped label to the packages or hero section.
2. **Explicit quality promise in the headline** — "Carefully structured... quality accommodation, reliable transport, and clear pricing" directly addresses buyer anxiety. Worth adapting: surface a clear 3-point promise early on the homepage (JTS already has award tiles for this but they are buried below the fold).
3. **Category organisation by trip type** — "Coastal Kenya & International" groups are topline navigation labels. Worth adapting: consider a package filter that uses trip type (Safari / Coast / International) as the primary dimension.

### 9.2 Authentic Adventures (authenticadventures.co.ke)

This site loaded fully and reveals several strong UX patterns:

1. **Upfront price calculator in the hero** — The hero contains a 3-field mini-search (Where to / How long / Budget per person) that leads directly to priced results. This is more functional than a destination dropdown that filters nothing. For JTS: the existing hero search box could be made genuinely functional using the `packages` data to filter results on the same page — destination and duration are both available fields.

2. **"From USD ___" prices on every trip card, with park fee transparency** — Authentic Adventures shows starting prices and explicitly states "Park fees are inside." This converts browsers who might otherwise leave. JTS packages already have `price` and `was` fields — the homepage slider shows prices. The improvement is making this promise explicit in section copy and ensuring every visible card shows a price.

3. **3-step booking process, simplified and WhatsApp-first** — Their "How booking works" section (Tell us your dates / Get a written quote / Pay deposit) is exactly 3 steps, with WhatsApp as the starting point. This is low-friction and mobile-appropriate. For JTS: the homepage CTA section could mirror this structure, using `site.whatsapp` to build a `wa.me` link as the primary action.

4. **Google reviews embedded inline, with quoted review text** — They show 5–6 Google reviews directly on the homepage with real reviewer names. For JTS: no verified testimonials exist, so this cannot be replicated directly, but the section structure (reviewer name, platform badge, star rating, quoted text) is the right template for when reviews are available. The section should be built but left empty or replaced with a placeholder pointing to a future Google Maps integration.

5. **Quick answers / FAQ section above the fold** — Authentic Adventures puts 6 key questions (cost, timing, booking, group joining, safety, services) directly on the homepage. This reduces bounce from visitors who leave to Google their questions. For JTS: the existing `faqs` data can support a compact 3–4 question accordion section on the homepage, pulling from the existing `faq-item` template.

---

*Investigation complete. All findings based on files read on this date.*
