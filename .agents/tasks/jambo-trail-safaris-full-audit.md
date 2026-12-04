# Jambo Trail Safaris — Comprehensive Website & System Audit

**Prepared by:** Zelit Solutions Ltd  
**Audit date:** June 2026  
**Workspace:** `c:\Users\Damarice\jambotrailsafaris website`  
**Live site:** https://www.jambotrailsafaris.com/  

---

## 1. Executive Summary

The current Jambo Trail Safaris website is a **recently rebuilt static HTML site** using the purchased Tripix travel HTML5 template, customised for a Nairobi-based tour operator. It is not the original live website — the original site (`jambotrailsafaris-old.zip`, `jambotrailsafaris.zip`) is archived in the workspace.

The rebuild is at an advanced-but-incomplete stage. The architecture is sound (Firestore-backed content with a custom admin panel), the branding has been partially updated with a warm safari palette, and real Kenyan content has been populated. However, **several critical blockers remain before it can go live**: Firebase Authentication is not enabled, Firestore security rules have not been deployed (the database is world-writable), all forms post nowhere, social media links point at bare domain homepages, photo watermarks from another operator are present, and no sitemap.xml exists.

The site uses a **custom content management pipeline** (Firestore + local admin panel at `/admin`) that is architecturally well-designed but partially operational. Only one of six safari packages has a full itinerary written; only one of three journal posts has a full article body.

**Key risks before launch (Critical):**
- Firestore is world-writable — anyone can overwrite the site's content using the public API key
- Firebase Authentication has never been enabled, so the admin panel cannot sign in
- All contact, booking, enquiry and newsletter forms submit to `index.html` or `#` with no backend handler
- Photo watermarks from "Trance World Adventures" on 2+ images are still visible
- No sitemap.xml despite `robots.txt` referencing one

---

## 2. Technology Stack

### Frontend
| Component | Technology | Version / Notes |
|---|---|---|
| Framework | None — static HTML | No build step, no npm, no Node dependencies |
| Template | Tripix (Tours & Travels HTML5) | `html.vecurosoft.com` |
| CSS Framework | Bootstrap | 5.x (bundled as `assets/plugins/bootstrap.min.css`) |
| CSS | Custom overrides in `assets/css/jambo.css` | Site-specific brand palette |
| Animation | GSAP with ScrollTrigger, SplitText, ScrollToPlugin | CDN bundled locally |
| Slider/Carousel | Swiper Bundle | Bundled locally |
| jQuery | 3.6.0 | Bundled locally (`assets/js/vendor/jquery-3.6.0.min.js`) |
| jQuery UI | Bundled locally | Used for date range picker |
| Date Picker | daterangepicker.min.js + moment.min.js | Bundled locally |
| Gallery | jQuery Magnific Popup | Bundled locally |
| Counter | Odometer.js | Bundled locally |
| Animations | WOW.js | Bundled locally |
| Fonts | Google Fonts CDN | Abril Fatface, Bricolage Grotesque, Poppins, Rubik |
| Icons | Font Awesome | Bundled as webfonts in `assets/webfonts/` |
| Rendering | Custom `render.js` (vanilla JS) | Turns Firestore records into template markup |

### Backend / Data
| Component | Technology | Notes |
|---|---|---|
| Database | Firebase Firestore | Project ID: `jambo-trail-safaris` |
| Authentication | Firebase Auth (Email/Password) | **Not yet enabled on the Firebase project** |
| Analytics | Firebase Analytics (Google Analytics) | Measurement ID: `G-RSQ5EKC33J` |
| CMS | Custom admin panel at `/admin` | Built from ES modules, matches site palette |
| Content pipeline | `data.js` → cache → Firestore | Three-stage hydration |
| Hosting (repo target) | cPanel / Apache | `.htaccess` configured |
| Hosting (Firebase target) | Firebase Hosting | `firebase.json` configured |
| SDK version | Firebase JS SDK 12.0.0 | Loaded from Google CDN (`gstatic.com`) |

### Environment Configuration
No `.env` file or secrets file exists. The Firebase configuration is in `assets/js/config/firebase-config.js` as plain JavaScript (this is the Firebase web client pattern — the config object is public by design; security is enforced through Firestore rules). Variables exposed to every visitor's browser:

| Variable | Value (purpose only, not shown) | Purpose |
|---|---|---|
| `apiKey` | Present | Firebase client API key |
| `authDomain` | `jambo-trail-safaris.firebaseapp.com` | Firebase Auth domain |
| `projectId` | `jambo-trail-safaris` | Firestore project |
| `storageBucket` | `jambo-trail-safaris.firebasestorage.app` | Storage (not yet in use) |
| `messagingSenderId` | Present | Firebase Cloud Messaging |
| `appId` | Present | Firebase App identifier |
| `measurementId` | `G-RSQ5EKC33J` | Google Analytics |

**Note:** The API key in `firebase-config.js` is intentionally public in Firebase's design. The actual security guard is `firestore.rules` — which has been written but **not deployed**. Until deployed, anyone who finds this key can overwrite all site content.

The flag `export const DEV = false` in `assets/js/config/app-config.js` controls whether the admin panel's destructive "Seed Firestore" button is visible. It is correctly set to `false` in the repo.

### Dependencies (no package.json)
No build tools, no npm. Libraries are locally bundled in `assets/js/` and `assets/plugins/`. No dependency vulnerabilities can be automated-scanned; version audit is manual.

| Library | Bundled version | Latest stable | Status |
|---|---|---|---|
| jQuery | 3.6.0 | 3.7.1 | Outdated by 3 minor versions |
| Bootstrap | 5.x (bundled) | 5.3.3 | Likely current |
| GSAP | Unknown (bundled) | 3.12.x | Unknown |
| Swiper | Unknown (bundled) | 11.x | Unknown |
| Firebase SDK | 12.0.0 | 12.x | Current |

---

## 3. Website Page and Route Inventory

| File | URL | Purpose | Status |
|---|---|---|---|
| `index.html` | `/` or `/index.html` | Homepage | Complete layout, content dynamic |
| `destinations.html` | `/destinations.html` | All destinations grid | Complete |
| `destination-details.html` | `/destination-details.html?package=X` or `?destination=X` | Package or destination detail page | Complete for Mara package only |
| `tours.html` | `/tours.html` | All 6 safari packages | Complete |
| `activities.html` | `/activities.html` | 5 activity cards | Complete |
| `about.html` | `/about.html` | Company info, team, services | Complete |
| `blog.html` | `/blog.html` | Journal listing | Complete |
| `blog-details.html` | `/blog-details.html?post=X` | Individual journal post | Complete for 1 of 3 posts |
| `contact.html` | `/contact.html` | Contact form + map | Complete (form non-functional) |
| `faq.html` | `/faq.html` | FAQs + statistics counter | Complete (counter figures are placeholders) |
| `404.html` | `/404.html` | Custom 404 page | Complete |
| `admin/index.html` | `/admin/` | Admin sign-in | Complete (Auth not enabled) |
| `admin/dashboard.html` | `/admin/dashboard.html` | Content overview + seed | Complete |
| `admin/collection.html` | `/admin/collection.html?c=X` | Collection list view | Complete |
| `admin/edit.html` | `/admin/edit.html?c=X&id=Y` | Record editor | Complete |
| `admin/settings.html` | `/admin/settings.html` | Company profile editor | Complete |

**No sitemap.xml found** — `robots.txt` references `https://www.jambotrailsafaris.com/sitemap.xml` which does not exist.

### Navigation Structure
All pages share a consistent two-tier navigation:

**Primary nav:** Home | Destinations (dropdown) | Safaris (dropdown) | About (dropdown) | Journal (dropdown) | FAQ | Contact

**Destinations dropdown:** All Destinations | Maasai Mara  
**Safaris dropdown:** Tour Packages | Package Details | Activities  
**About dropdown:** About Us | Our Team  
**Journal dropdown:** Travel Journal | Journal Post

**Issue (Confirmed):** The "Package Details" dropdown item hardlinks to `destination-details.html?package=maasai-mara-migration-3d` — the Maasai Mara package specifically. This is a template hardcode that should be removed or generalised.

**Issue (Confirmed):** The "Journal Post" dropdown item links to `blog-details.html` with no query string, which will render the most recent post from bundled data, not a meaningful browse target.

---

## 4. Frontend Audit

### 4.1 Homepage (`index.html`)

**Header:** Two-tier header. Top bar shows phone, email (dynamic via `data-jts-*` attributes), social icons (X, Facebook, LinkedIn — all pointing at bare domain roots). Bottom row: logo, main nav, search icon, "Plan my trip" CTA.

**Hero section:**
- Full-bleed background image: `hero-layout1-bg.jpg` (savanna sunset, 182 KB, generated artwork)
- Subtitle badge: "karibu kenya"
- Headline: "Your Kenyan safari starts here"
- Search widget: destination dropdown (12 options hardcoded), date picker (daterangepicker), travellers dropdown, Search button
- **Issue (Confirmed):** Search form posts to `action="index.html"` — search does nothing, just reloads the page

**Destinations section:**
- Heading: "where we go" / "Kenya, End to End"
- Renders 4 featured destinations dynamically via `data-jts="destinations" data-jts-filter="featured"`
- "All destinations" CTA → `destinations.html`

**Tour Packages section:**
- Heading: "our packages" / "Safaris built around Kenya"
- Swiper slider rendering all featured packages dynamically
- Each card: image, title, location, duration, price with strikethrough, "Enquire Now" CTA → package detail page

**Gallery mosaic:** 4-panel grid with 5 static images: `group-friends.jpg`, `group-departure.jpg`, `horse-riding.jpg`, `tour-buses.jpg`, `pool-friends.jpg` with captions: "camp nights", "coast days", "on the road", "adrenaline", "lake days"

**CTA bar:** Orange band — "Planning a safari?" + "See our packages" → `tours.html`

**Services section:**
- Dark teal background
- Heading: "what we do" / "It's Time to See Kenya Properly"
- 2 photo-led service boxes: "Support 24/7" (call or WhatsApp any day), "Easy Booking" (deposit and balance by M-Pesa)
- 2 icon-led service boxes: "Game Drives" (4x4 Land Cruisers), "Local Guides" (Kenyan driver-guides)

**Testimonials section:** Template testimonial card structure with photo avatars; content appears to come from bundled data or is template content — testimonials are not in the `data.js` collections list (no testimonials Firestore collection exists). **Issue (Confirmed):** No testimonial data in the system; this section shows template placeholder content.

**"Why travel with us" section:**
- Three award/badge boxes: "Licensed Tour Operator", "Kenyan Driver-Guides", "Clear Pricing in KSh"
- **Issue (README):** The "Licensed Tour Operator" badge should only display if the licence is current; needs client confirmation

**Journal section:** 3 blog post cards rendered dynamically

**Instagram strip:** 6 image tiles linking to `https://www.instagram.com/` (bare root, not the actual profile)

**Footer:**
- Left: logo, social icons (Facebook, X, Instagram, YouTube — all bare domain roots), newsletter signup form (posts to `index.html`, does nothing)
- Centre: "Explore" link list (some links point to `contact.html` instead of their named page — e.g. "Tour Packages" links to contact, not tours)
- Right: Instagram photo grid (6 real photos linking to bare `instagram.com`)
- Bottom bar: © Jambo Trail Safaris | About Us | FAQ | Tours

**Issue (Confirmed):** "Plan my trip" in the homepage header nav links to `blog-details.html` (not `contact.html`), which is a copy/paste error.

### 4.2 Destinations Page (`destinations.html`)

- Breadcrumb: Home > All Destinations
- Grid of all 10 destinations rendered by `render.js`
- Each card: image, destination name, strapline, links to `destination-details.html?destination=X`
- **Issue (README/Confirmed):** Mount Kenya card uses a template highland photo, not a real Jambo Trail photo

### 4.3 Destination/Package Detail Page (`destination-details.html`)

Single page serves both destination and package detail views, depending on query string (`?destination=X` or `?package=X`).

For **packages with full itinerary** (Maasai Mara only):
- Hero with package title
- Tabs: Overview, Itinerary, Includes/Excludes, FAQs
- Booking sidebar: price, date picker, traveller counter, "Book Now" form
- Related packages

For **packages without itinerary** (5 of 6):
- Shows an enquiry panel instead
- Form: First Name, Last Name, Email, Phone, Preferred Date, Travellers, Message, Enquiry Subject
- **Issue (Confirmed):** Form posts to `action="index.html"` — does nothing

For **destinations**:
- Shows destination facts, overview, and links to associated packages

### 4.4 Tours Page (`tours.html`)

- Breadcrumb: Home > Tour Packages
- 6 package cards in a grid, all rendered dynamically
- Each card: image, location, title, duration, from/was price, links to detail page

### 4.5 Activities Page (`activities.html`)

- 5 activity cards: Game drives, Balloon safaris, Snorkelling & diving, Guided bush walks, Cultural visits
- Each card: photo, title, strapline
- No booking CTA on individual activities

### 4.6 About Page (`about.html`)

- Breadcrumb: Home > About Us
- Company intro section: portrait photo (`about-thumb.png`), company description
- "What sets us apart" section: 5 advantage chips rendered dynamically from `advantages` collection
- Awards section: "Licensed Tour Operator", "Based in Kenya" badges
- Core services section: 7 service cards rendered dynamically from `services` collection
- **Issue (Confirmed):** About page includes a WhatsApp/tel link using `data-jts-href="tel:site.whatsapp"` — renders correctly when data loads
- Team section (`#team`): 3 team member cards with photos, name, role, bio — rendered dynamically
- **Issue (data.js, Confirmed):** `alt` text for Denis Omondi Odares says "Wendy Obuya, Managing Director" (swapped). Alt text for Wendy Obuya says "Denis Omondi Odares, Director of Marketing" (swapped). This is a data error.

### 4.7 Blog Page (`blog.html`)

- 3 blog post cards rendered dynamically
- Each: image, date badge, author, title, excerpt, "Read More" link
- Sidebar: search (non-functional), categories (template placeholders), recent posts

### 4.8 Blog Details Page (`blog-details.html`)

- Single post view controlled by `?post=X` query string
- For posts with body blocks: renders heading, text, quote, image blocks
- For posts without body: shows excerpt only
- Comment section: template structure with 3 placeholder comment avatars (`comment-author-*.png`)
- Comment reply form: posts to `#`, non-functional
- **Issue (Confirmed):** 2 of 3 posts have no body — shows excerpt only. Only `great-migration-timing` has a full article.

### 4.9 Contact Page (`contact.html`)

- Contact info: address, phone/WhatsApp, email — all dynamic from `site` document
- Social links: X, Instagram, LinkedIn, Vimeo (Vimeo link is `#`, not configured)
- Contact form: First Name, Last Name, Email, Phone, Message, "Send Message"
- **Issue (Confirmed):** Form posts to `action="index.html"` — no backend handler
- Map: Google Maps embed from `data-jts-src="site.map"` — will render the company address once data syncs. Hardcoded fallback shows Mombasa Road rather than Applewood, Ngong Road.

### 4.10 FAQ Page (`faq.html`)

- 9 FAQs split into 2 columns (5 left, 4 right), rendered as Bootstrap accordion
- Statistics counter section with 4 animated counters:
  - Travellers hosted: **5k** (placeholder, `data-count="5"` with `<em>k</em>`)
  - Safaris run: **800+** (placeholder)
  - Years operating: **10+** (placeholder)
  - Kenyan destinations: **14+** (placeholder)
- **Issue (README/Confirmed):** `<!-- TODO: replace these four figures with Jambo Trail Safaris' real numbers -->` comment is in the HTML. All 4 counter values are unverified placeholders.

### 4.11 404 Page (`404.html`)

- Custom 404 with an error image and "Back to Home" CTA
- Renders correctly

---

## 5. Complete Content Inventory

### Site-Wide

**Company name:** Jambo Trail Safaris Limited  
**Short name:** Jambo Trail Safaris  
**Tagline:** "Journey Into the Wild"  
**Strapline:** "Unforgettable Trails, Timeless Memories"  
**Phone/WhatsApp:** +254 711 163 396  
**Email:** info@jambotrailsafaris.com  
**Address:** Applewood, Ngong Road, Nairobi, Kenya  

**Navigation labels:** Home | Destinations | All Destinations | Maasai Mara | Safaris | Tour Packages | Package Details | Activities | About | About Us | Our Team | Journal | Travel Journal | Journal Post | FAQ | Contact  

**CTA buttons across site:** "Plan my trip" (header) | "All destinations" | "See our packages" | "View packages" | "Enquire Now" | "Plan my safari" (footer) | "Read More" | "Send Message" | "Book Now" | "Subscribe" | "Search"

### Homepage Content

| Section | Heading | Subheading/Copy |
|---|---|---|
| Hero | "Your Kenyan safari starts here" | Subtitle: "karibu kenya" |
| Destinations | "Kenya, End to End" | "where we go" |
| Packages | "Safaris built around Kenya" | "our packages" |
| CTA bar | "Planning a safari?" | — |
| Services | "It's Time to See Kenya Properly" | "what we do" |
| Services boxes | "Support 24/7" / "Easy Booking" / "Game Drives" / "Local Guides" | See section 4.1 |
| Why us | "What every Jambo Trail safari includes" | "why travel with us" |
| Journal | (dynamic post titles) | "latest posts" |

### Destinations (from `data.js`)

| ID | Name | Region | Strapline | Featured |
|---|---|---|---|---|
| `maasai-mara` | Maasai Mara | Narok | "The Great Migration" | ✓ |
| `amboseli` | Amboseli | Kajiado | "Elephants & Kilimanjaro" | ✓ |
| `diani-beach` | Diani Beach | Kwale | "White sand & reef" | ✓ |
| `samburu` | Samburu | Isiolo | "The Special Five" | ✓ |
| `lake-nakuru` | Lake Nakuru | Nakuru | "Flamingos & rhino" | — |
| `tsavo` | Tsavo | Taita-Taveta | "Red elephants" | — |
| `lamu-island` | Lamu Island | Lamu | "Swahili heritage" | — |
| `mount-kenya` | Mount Kenya | Nyeri | "Trekking & peaks" | — |
| `watamu` | Watamu | Kilifi | "Marine park" | — |
| `lake-naivasha` | Lake Naivasha | Nakuru | "Boats & Crescent Island" | — |

Each destination has a full detail record with: facts panel (6 entries), overview paragraphs (2), highlights list (4), and destination-specific FAQs (1–2 questions).

### Packages / Pricing (from `data.js`)

| Package | Duration | Was | Now | Child Was | Child Now |
|---|---|---|---|---|---|
| 3 Days Maasai Mara Great Migration Safari | 3 days | KSh 52,000 | KSh 42,500 | KSh 42,000 | KSh 34,000 |
| 3 Days Diani Beach Escape by Road | 3 days | KSh 34,500 | KSh 28,900 | — | — |
| 2 Days Naivasha & Hell's Gate Getaway | 2 days | KSh 21,000 | KSh 16,500 | — | — |
| 3 Days Samburu Special Five Safari | 3 days | KSh 45,000 | KSh 38,000 | — | — |
| 4 Days Amboseli & Tsavo West Safari | 4 days | KSh 58,000 | KSh 49,000 | — | — |
| 5 Days Dubai Low Season Package | 5 days | KSh 195,000 | KSh 165,000 | — | — |

**Note (README):** Prices are starting points and need confirmation before launch.

**Maasai Mara Package — Full Itinerary exists:**
- Day 01: Nairobi to the Maasai Mara (pick-up 07:30, afternoon game drive)
- Day 02: Full day in the reserve, Mara River, picnic lunch
- Day 03: Sunrise game drive, return to Nairobi
- Includes: Park fees, 4x4 Land Cruiser, driver-guide, full board, water, taxes
- Excludes: Flights, visas, insurance, balloon safari, village visits, drinks, tips

**Other 5 packages:** No itinerary written. Detail page falls back to enquiry form.

### Services (from `data.js`)

1. Safari & Tour Planning — "Tailor-made safari experiences including wildlife tours, game drives and beach holidays."
2. Corporate Travel Services — "Travel planning and coordination for corporate clients."
3. Accommodation & Bookings — "Hotel and lodge reservations through trusted partners."
4. Travel Consultancy — "Professional guidance in planning itineraries."
5. Cultural & Adventure Tours — "Cultural experiences and adventure activities."
6. Travel Support Services — "Visa advisory and travel documentation assistance."
7. Work Permit & Visa Applications — "End-to-end handling of work permit and visa applications…"

### Activities (from `data.js`)

1. Game drives — "In 12 parks"
2. Balloon safaris — "Over the Mara"
3. Snorkelling & diving — "Watamu & Diani"
4. Guided bush walks — "Conservancies"
5. Cultural visits — "Maasai & Samburu"

### FAQs (from `data.js`)

| ID | Question |
|---|---|
| `how-to-book` | "How do I book a safari with you?" |
| `whats-included` | "What does a package price actually include?" |
| `payment` | "Can I pay in Kenyan Shillings by M-Pesa?" |
| `best-time-mara` | "When is the best time to visit the Maasai Mara?" |
| `outside-kenya` | "Do you run trips outside Kenya?" |
| `work-permits` | "Do you help with work permits and visas?" |
| `private-trips` | "Can you build a private or family trip?" |
| `vehicles` | "What vehicles do you use on safari?" |
| `cancellation` | "What is your cancellation policy?" |

### Blog Posts (from `data.js`)

| Post | Date | Has Full Body |
|---|---|---|
| "When to see the Great Migration in the Mara" | 12 Jul 2026 | ✓ |
| "Packing for a Kenyan safari: what actually matters" | 28 May 2026 | ✗ (excerpt only) |
| "Diani or Watamu? Choosing your Kenyan beach" | 9 Apr 2026 | ✗ (excerpt only) |

### Team (from `data.js`)

| Name | Role |
|---|---|
| Denis Omondi Odares | Managing Director |
| Wendy Obuya | Director, Marketing |
| Liz Juma | Operations & Safari Consultant |

### Company Profile (from `data.js`)

- **Vision:** "To be a leading and globally recognized provider of authentic African travel."
- **Mission:** "To deliver reliable, customer-focused, and innovative travel solutions that exceed client expectations."
- **Intro:** "Jambo Trail Safaris Limited is a tours and travel consultancy company offering customized travel solutions across Kenya and East Africa. We specialize in delivering seamless and memorable travel experiences for both corporate and individual clients, with a strong focus on international travelers."

### Footer Copy

- Newsletter: "Kenyan safaris and coast holidays, planned by people who live here. Join our list for seasonal offers."
- Copyright: "© [current year] Jambo Trail Safaris, All Rights Reserved."
- Footer links (second column): "Maasai Mara Safaris" | "Diani & Coast Holidays" | "Day Trips from Nairobi" | "International Packages" — all pointing to `activities.html` (incorrect)

### Content Issues Identified

| Issue | Priority | Type |
|---|---|---|
| Alt texts for Denis Omondi Odares and Wendy Obuya are **swapped** in `data.js` | Medium | Confirmed |
| All 4 FAQ counter figures (5k travellers, 800+ safaris, 10+ years, 14+ destinations) are **placeholders** | High | Confirmed |
| "Licensed Tour Operator" badge — licence validity unconfirmed | High | Requires client confirmation |
| Office landmark field is **empty** (`landmark: ""`) in `data.js` | Low | Confirmed |
| Contact page social links include Vimeo icon pointing to `#` | Low | Confirmed |
| Footer "Maasai Mara Safaris", "Diani & Coast Holidays", "Day Trips from Nairobi", "International Packages" all link to `activities.html` instead of respective pages | Medium | Confirmed |
| "Plan my trip" in homepage header links to `blog-details.html` not `contact.html` | High | Confirmed |
| Dubai package has `destinationId: null` — not linked to any destination | Low | Confirmed by design |
| Blog dates are set in **2026** (`2026-07-12`) — these are future dates if the site launches before then | Medium | Confirmed |
| 5 of 6 packages have no itinerary written | High | Confirmed |
| 2 of 3 blog posts have no article body | Medium | Confirmed |
| Meta description is **identical** across all 10 public pages | High | Confirmed |
| `<meta name="developer" content="Md Kaium Hossain">` present on 10 pages (all except index.html and admin) | Low | Confirmed — template leftover |
| No Open Graph (`og:title`, `og:image`, `og:description`) or Twitter Card meta tags on any page | High | Confirmed |
| No canonical URL tags | Medium | Confirmed |
| Destination write-ups drafted from public sources; seasons/access notes need client review | Medium | Requires client confirmation |

---

## 6. Backend and Admin Dashboard Audit

### Admin Dashboard Overview

**URL:** `/admin/` (sign-in) → `/admin/dashboard.html` (after auth)  
**Technology:** Vanilla ES modules (no framework), custom-built, no third-party admin theme  
**Authentication:** Firebase Email/Password — **currently non-functional** (Authentication not enabled on the Firebase project)

The admin panel comprises 5 HTML pages, each a shell that loads a JavaScript module:

| Page | File | Purpose |
|---|---|---|
| Sign in | `admin/index.html` + `page-signin.js` | Email/password login |
| Dashboard | `admin/dashboard.html` + `page-dashboard.js` | Collection counts, seed tool |
| Collection | `admin/collection.html` + `page-collection.js` | List, search, add, delete, reorder records |
| Edit | `admin/edit.html` + `page-edit.js` | Create/update individual records |
| Company profile | `admin/settings.html` + `page-settings.js` | Edit `site/profile` document |

### What the Admin Can Do

| Capability | Available | Notes |
|---|---|---|
| Manage destinations (CRUD) | ✓ | Full create/edit/delete including photos |
| Manage safari packages (CRUD) | ✓ | Prices, itineraries, images, linking to destinations |
| Manage services | ✓ | Title, summary, icon, link |
| Manage activities | ✓ | Title, strapline, photo |
| Manage journal posts | ✓ | Full article blocks (heading/text/quote/image) |
| Manage FAQs | ✓ | Question and answer |
| Manage team members | ✓ | Name, role, bio, photo |
| Manage "advantages" | ✓ | The "What sets us apart" row |
| Edit company profile | ✓ | Name, phone, email, address, social links |
| Upload images | ✓ | Resized/re-encoded in-browser to fit Firestore 1 MB cap |
| View live page for a record | ✓ | "View" link on each record |
| Reorder records | ✓ | Via `order` field |
| Analytics / reporting | ✗ | Not available |
| Booking management | ✗ | No bookings system exists |
| Inquiry management | ✗ | No inquiry inbox exists |
| Testimonials management | ✗ | No testimonials collection |
| Media library | ✗ | No Storage bucket; images are inline base64 in Firestore documents |
| Multi-user roles | ✗ | Any authenticated Firebase user is an admin; no role levels |
| Password reset | ✓ | "Forgot password" on sign-in page sends Firebase email |

### Outstanding Admin Prerequisites

1. **Firebase Authentication not enabled** — `CONFIGURATION_NOT_FOUND` error. Console → Authentication → Get started → Email/Password → add user accounts.
2. **Firestore rules not deployed** — currently world-writable. Run `firebase deploy --only firestore:rules`.
3. **Domain not authorised in Firebase Auth** — `www.jambotrailsafaris.com` and `jambotrailsafaris.com` must be added under Authentication → Settings → Authorized domains.

### Admin-to-Public Relationship

Every public page section that shows data is controlled via the admin. The mapping:

| Public page section | Firestore collection | Admin page |
|---|---|---|
| Home destinations tiles | `destinations` (featured=true) | collection.html?c=destinations |
| Home packages slider | `packages` (featured=true) | collection.html?c=packages |
| Home journal posts | `posts` | collection.html?c=posts |
| Services section (home, about) | `services` | collection.html?c=services |
| Destinations page grid | `destinations` | collection.html?c=destinations |
| Tours page all packages | `packages` | collection.html?c=packages |
| Activities page | `activities` | collection.html?c=activities |
| FAQ accordion | `faqs` | collection.html?c=faqs |
| About page team | `team` | collection.html?c=team |
| About page advantages | `advantages` | collection.html?c=advantages |
| Header/footer phone, email, address | `site/profile` | settings.html |
| Contact page map pin | `site/profile` (address) | settings.html |

**Hardcoded sections** (not admin-controlled): The search widget destination dropdown, navigation menu items (Maasai Mara hardlinked in submenu), gallery mosaic images, hero background image, breadcrumb banner backgrounds, all testimonials (no collection), footer link labels.

---

## 7. Database and Data Structures

### Technology
**Firestore (Firebase)** — serverless document database, NoSQL.  
Project: `jambo-trail-safaris`  
Region: Inferred from project (not stated in config)

### Collections

**`destinations/{uuid}`**
```
id (Firestore UUID)
slug           string — URL key (e.g., "maasai-mara")
name           string
region         string (county)
strapline      string
featured       boolean
image          string (asset path or base64 URI)
alt            string
mapQuery       string
mapZoom        number
order          number
detail         object
  heroTitle    string
  facts        array of {label, value}
  overview     {paragraphs: string[], highlights: string[]}
  faqs         array of {question, answer}
updatedAt      Firestore Timestamp
```

**`packages/{uuid}`**
```
id (Firestore UUID)
slug           string
title          string
destinationId  string (matches destination slug) or null
location       string
days           number
price          number (KSh, per adult)
was            number or null
priceChild     number or null
wasChild       number or null
featured       boolean
image          string
alt            string
mapQuery       string
mapZoom        number
order          number
detail         object (optional — present only for Maasai Mara package)
  heroTitle    string
  facts        array
  overview     object
  itinerary    array of {day, title, body}
  includes     string[]
  excludes     string[]
  faqs         array
updatedAt      Firestore Timestamp
```

**`posts/{uuid}`**
```
slug, title, author, date (ISO), comments (number), image, alt
excerpt        string
body           array of {type, text/src/alt/author} (optional)
order          number
updatedAt      Firestore Timestamp
```

**`services/{uuid}`**
```
slug, title, summary, icon (FA class), link (page URL), order, updatedAt
```

**`activities/{uuid}`**
```
slug, title, strapline, image, alt, order, updatedAt
```

**`faqs/{uuid}`**
```
slug, question, answer, order, updatedAt
```

**`team/{uuid}`**
```
slug, name, role, bio, image, alt, order, updatedAt
```

**`advantages/{uuid}`**
```
slug, title, icon (FA class), order, updatedAt
```

**`site/profile`** (single document)
```
name, shortName, tagline, strapline
phone, whatsapp, email, website
address: {building, street, landmark, city, country}
intro, vision, mission
social: array of {network, icon, url}
updatedAt
```

### Data Flow to Frontend

1. **Page load:** `data.js` runs synchronously, populating `window.JTS.data` with the full bundled dataset, then calling `JTS.derive()` to compute all display fields
2. **Cache hit:** `content-cache.js` reads `localStorage["jts.content.v1"]` (max age 7 days) and calls `JTS.adopt()` if cache is fresher
3. **Render:** `render.js` queries DOM for `data-jts="collectionName"` containers and fills them using template functions
4. **Background sync:** `content-sync.js` (ES module, injected only over HTTP) calls `loadContent()` from `store.js`, which fetches all 8 collections + site profile from Firestore. If the signature differs from what's displayed, `JTS.adopt()` is called and all sliders are refreshed

### Derived Fields (never stored, computed at render time)
`priceText`, `wasText`, `discount`, `discountText`, `durationShort`, `durationLong`, `priceChildText`, `wasChildText`, `heroTitle`, `map`, `url`, `relatedHeading`, `packages`, `packageCount`, `dateLong`, `dateBadge`, `addressLine`

### Data Integrity Issues

| Issue | Priority | Type |
|---|---|---|
| Images stored as base64 inside documents (up to 400 KB each) — total live payload ~3.4 MB | High | Confirmed |
| No Firebase Storage bucket — images cannot be CDN-cached, cannot be served responsively | High | Confirmed |
| `dest.packageCount` is derived but only 4 of 10 destinations have linked packages | Low | Confirmed by design |
| No bookings, inquiries, testimonials or analytics data collections exist | High | Confirmed gap |
| Duplicate photos: `camel-desert.jpg` appears listed in data for Samburu but `Samburu_National_Reserve_Kenya.jpg` is the actual image used | Low | Inferred |
| `site.address.landmark` is an empty string — the old landmark referenced Pili Plaza on Mombasa Road, which was removed but not replaced | Low | Confirmed |

---

## 8. Existing Functionality and Interactivity

### Navigation and UI

| Feature | Status | Notes |
|---|---|---|
| Desktop navigation menu | 1 — Working | Dropdown on hover |
| Mobile navigation drawer | 1 — Working | Slide-in with burger button |
| Dropdown menus | 1 — Working | CSS/JS driven |
| Sticky header on scroll | 1 — Working | `.header-sticky` class |
| Scroll-to-top button | 1 — Working | `.scrollToTop` button |
| Search icon toggle | 1 — Working | Opens popup search box |
| Popup search form | 4 — Present visually, not functional | Posts to `action="#"` |
| Preloader overlay | 1 — Working | Logo + spinner on load |
| Breadcrumb navigation | 1 — Working | Present on all inner pages |

### Content / Sliders

| Feature | Status | Notes |
|---|---|---|
| Destinations tile grid (homepage) | 1 — Working | Rendered by render.js from data |
| Tour packages Swiper slider | 1 — Working | Swiper with prev/next navigation |
| Gallery mosaic | 1 — Working | Static images with Magnific Popup lightbox |
| Lightbox / gallery popups | 1 — Working | jQuery Magnific Popup |
| Blog post cards | 1 — Working | Rendered dynamically |
| FAQ accordion | 1 — Working | Bootstrap accordion |
| Team cards | 1 — Working | Rendered dynamically |
| Activity cards | 1 — Working | Rendered dynamically |
| Destination cards grid | 1 — Working | Rendered dynamically |
| Package cards grid | 1 — Working | Rendered dynamically |
| Odometer counters (FAQ page) | 1 — Working | Animation works; values are placeholders |
| Dynamic data rendering | 1 — Working | render.js populates all data-jts containers |
| Firestore content sync | 1 — Working (when Auth/rules deployed) | Blocked until Firebase Auth is enabled |

### Forms

| Feature | Status | Notes |
|---|---|---|
| Contact form | 2 — Partially working | Client-side validation works; posts to `index.html`, does nothing |
| Package enquiry form | 2 — Partially working | Has fields; posts to `index.html`, does nothing |
| Hero search form | 4 — Present visually | Posts to `index.html`, reloads page, does nothing |
| Newsletter signup | 4 — Present visually | Posts to `index.html`, does nothing |
| Blog comment form | 4 — Present visually | Posts to `#`, does nothing |
| Package booking form (destination-details) | 2 — Partially working | Date picker, traveller counter work; submission does nothing |

### Contact and Social

| Feature | Status | Notes |
|---|---|---|
| Click-to-call (tel: link) | 1 — Working | Rendered correctly from `site.whatsapp` |
| WhatsApp (tel: link) | 1 — Working | Phone number is correct; not a `wa.me` deeplink |
| Email link | 1 — Working | Rendered from `site.email` |
| Facebook link | 4 — Present visually | Points to `https://www.facebook.com/` root |
| X / Twitter link | 4 — Present visually | Points to `https://x.com/` root |
| Instagram link | 4 — Present visually | Points to `https://www.instagram.com/` root |
| YouTube link | 4 — Present visually | Points to `https://www.youtube.com/` root |
| LinkedIn link | 4 — Present visually | Points to `https://www.linkedin.com/` root |
| Vimeo link (contact page) | 4 — Present visually | Points to `#` |
| Google Maps embed | 1 — Working (when served) | Built from `site.map` derived field; hardcoded fallback shows Mombasa Road |

### Animations

| Feature | Status | Notes |
|---|---|---|
| GSAP scroll animations (fade_bottom, fade_left, fade_right) | 1 — Working | Requires serving over HTTP |
| GSAP title animations (title-anim, char-animation, move-anim) | 1 — Working | SplitText integration |
| ScrollTrigger scroll-linked effects | 1 — Working | |
| WOW.js scroll animations | 1 — Working | |
| Animate.css integration | 1 — Working | |
| Floating icons animation (animate-parachute, animate-tree) | 1 — Working | CSS keyframe animations |
| Button bounce animation | 1 — Working | GSAP bounce.out |

### Admin Panel

| Feature | Status | Notes |
|---|---|---|
| Sign-in form | 3 — Not working | Firebase Auth not enabled on project |
| Dashboard content counts | 3 — Not working | Requires auth |
| Seed Firestore (DEV only) | 5 — Not available | `DEV=false` on current code |
| Collection list view | 3 — Not working | Requires auth |
| Record editor | 3 — Not working | Requires auth |
| Image upload and resize | 3 — Not working | Requires auth |
| Company profile editor | 3 — Not working | Requires auth |

---

## 9. API and Third-Party Integrations

### Firebase / Firestore

| Aspect | Detail |
|---|---|
| Purpose | Content database, authentication |
| SDK | Firebase JS SDK 12.0.0, loaded from `https://www.gstatic.com/firebasejs/12.0.0/` |
| Communication | Browser SDK over HTTPS to Firestore REST/WebSocket |
| Operational | Public reads: yes (once rules deployed). Writes: blocked until Auth enabled |
| Security concerns | **CRITICAL: rules not deployed; database is world-writable** |

### Firebase Analytics (Google Analytics 4)

| Aspect | Detail |
|---|---|
| Purpose | Site traffic analytics |
| Measurement ID | `G-RSQ5EKC33J` |
| Implementation | Loaded conditionally in `firebase-config.js` (only over HTTP/HTTPS) |
| Operational | Yes, once deployed over HTTPS |

### Google Maps Embed

| Aspect | Detail |
|---|---|
| Purpose | Show office location on contact page; show package/destination location on detail page |
| Implementation | `<iframe>` embed built dynamically from `mapEmbed()` function using place name + zoom |
| Communication | Google Maps Embed API (free tier, no API key required for basic embeds) |
| Operational | Yes, when served over HTTP (blocked by browser on `file://`) |

### Google Fonts

| Aspect | Detail |
|---|---|
| Purpose | Typography: Abril Fatface, Bricolage Grotesque, Poppins, Rubik |
| Implementation | `<link>` preconnect + stylesheet from `fonts.googleapis.com` |
| Operational | Yes |
| Performance concern | 4 font families with many weights loaded; each is a separate request |

### WhatsApp / Click-to-call

| Aspect | Detail |
|---|---|
| Purpose | Direct phone/WhatsApp contact |
| Implementation | `tel:+254711163396` links via `data-jts-href` attributes |
| Operational | Yes (phone opens dialler/WhatsApp) |
| Missing | No `wa.me` deeplink for WhatsApp web; only `tel:` |

### Email

| Aspect | Detail |
|---|---|
| Purpose | Direct email contact |
| Implementation | `mailto:info@jambotrailsafaris.com` via `data-jts-href` |
| Operational | Yes (opens mail client) |
| Missing | No transactional email service (no Mailgun, SendGrid, Brevo, etc.) |

### Payment Gateways

| Aspect | Detail |
|---|---|
| Status | **None implemented** |
| M-Pesa | Mentioned in copy ("we accept M-Pesa") and FAQ; no Daraja/Safaricom API integration |
| International payments | Mentioned in copy ("card or SWIFT"); no payment gateway integrated |

### Booking Platform

| Aspect | Detail |
|---|---|
| Status | **None implemented** |
| Forms | Enquiry forms exist but submit to `index.html` |

### Social Media

| Platform | URL configured | Status |
|---|---|---|
| Facebook | `https://www.facebook.com/` (root) | Not connected |
| X/Twitter | `https://x.com/` (root) | Not connected |
| Instagram | `https://www.instagram.com/` (root) | Not connected |
| YouTube | `https://www.youtube.com/` (root) | Not connected |
| LinkedIn | `https://www.linkedin.com/` (root) | Not connected |

---

## 10. Branding and Visual Design

### Logo

- **Files:** `assets/img/logo.png` (dark background use), `assets/img/logo-light.png` (light background — used in nav), `assets/img/logo-stacked.png`, `assets/img/logo-stacked-light.png`, `assets/img/logo.svg`, `assets/img/logo-v2.svg`
- **Description (from README):** Text-based placeholder using an acacia tree mark. The SVGs are approximately 1 KB each; the PNGs are 23–26 KB. These are **placeholder logos** — real artwork has not been dropped in.
- **Issue:** The README explicitly states these are placeholders. The deployed site will use temporary logos until the client provides the real brand mark.

### Brand Palette (from `assets/css/jambo.css :root`)

| Token | Hex | Purpose |
|---|---|---|
| `--theme-color` | `#f7921e` | Primary accent (sun orange), buttons, logo, favicons |
| `--ribbon-color` | `#b05c14` | Deeper orange for button fills that carry white text |
| `--sunset-color` | `#fde29a` | Warm pale yellow accent |
| `--second-theme-color` | `#3a2712` | Dark espresso brown (was cold slate `#223740`) |
| `--third-theme-color` | `#2e3f20` | Forest green (was `#465b2d`) |
| `--title-color` | `#2a1c0c` | Warm near-black for headings |
| `--body-color` | `#5a4b3c` | Warm brown for body text |
| `--bg-color-11` | `#fbefdf` | Cream paper background |
| `--vs-border-color` | `#e4d9c8` | Warm sand border |
| `--yellow-color` | `#f0b53c` | Gold accent |

The palette was sampled from a labour day poster (`assets/docs/labour-day-poster.jpeg`) — a warm safari-tone palette.

### Typography

| Role | Font family | Weights loaded |
|---|---|---|
| Decorative display | Abril Fatface | 400 (regular only) |
| Headings | Bricolage Grotesque | 200–800 variable |
| Body / UI | Poppins | 100–900, all widths |
| Admin / compact UI | Rubik | 300–900 variable (also used in admin) |

### Component Styles

- **Buttons (`.vs-btn`):** Multiple style variants (style4, style6, style7, style8, style10). Default background: `--ribbon-color` (`#b05c14`). Hover effects vary. Some styles are only used once.
- **Cards:** `.tour-package-box` (packages), `.destination-box-2` (destinations page), `.destination-box` (homepage tiles), `.guide-box` (team), `.vs-services-box-style1` (services), `.vs-blog-box` (journal), `.jts-service-card` (services — custom)
- **Card images:** All cover-cropped via `object-fit: cover` with fixed heights set in `jambo.css`
- **Gradient scrim:** Applied to activity and destination cards via `::after` pseudo-element (linear-gradient) so captions are legible on any photo
- **Section backgrounds:** Mix of brand colours — teal (`#3a2712`), forest green (`#2e3f20`), cream (`#fbefdf`), white

### Visual Issues

| Issue | Priority |
|---|---|
| Logo is a placeholder (acacia text mark, not real brand identity) | High |
| Homepage "Plan my trip" CTA button links to `blog-details.html`, not `contact.html` | High |
| Template footer logo shown in preloader uses `logo-light.png` on a dark circle overlay — may not render well with real logo | Medium |
| Photos include Serengeti, Tanzania (`Serengeti-game-drive-Tanzania-2.jpg`) — not Kenya | Medium |
| Photos include images with watermarks from "Trance World Adventures" (README confirms this) | Critical |
| `mount-kenya-getty.jpg` is 7.5 MB — massively oversized | Critical |
| Background images for some sections (`about-thumb.png`) appear to be template stock, not real JTS photography | Low |
| No favicon SVG that scales to modern browser tabs (only PNG/ICO variants) | Low |
| Template section background images under `assets/img/_template-original/` are unused originals from the Tripix template — 8 files, should be removed before deployment | Low |

---

## 11. Image and Media Inventory

### Logo Variants

| File | Size | Purpose |
|---|---|---|
| `assets/img/logo.png` | 26 KB | Dark header/nav |
| `assets/img/logo-light.png` | 25 KB | Light header (homepage) + preloader |
| `assets/img/logo-stacked.png` | 25 KB | Stacked layout variant |
| `assets/img/logo-stacked-light.png` | 23 KB | Stacked layout, light |
| `assets/img/logo.svg` | 1.1 KB | SVG primary |
| `assets/img/logo-v2.svg` | 1.1 KB | SVG alt |

All logos are **placeholder artwork** (acacia text mark), as stated in README.

### Hero Images

| File | Size | Notes |
|---|---|---|
| `assets/img/hero/hero-layout1-bg.jpg` | 182 KB | Homepage hero — generated savanna artwork |
| `assets/img/hero/hero-layout2-bg.jpg` | 173 KB | Unused alternate hero |
| `assets/img/hero/hero-layout3-bg.jpg` | 142 KB | Unused alternate hero |

### JTS Photographs (from old site, `assets/img/jts/`)

| File | Size | Used | Notes |
|---|---|---|---|
| `wildebeest-migration.jpg` | 61 KB | ✓ | Most-used photo — Mara packages, game drives |
| `acacia-park.jpg` | 83 KB | ✓ | Amboseli, bush walks, journal |
| `camel-desert.jpg` | 60 KB | ✓ | Samburu |
| `camel-caravan.jpg` | 213 KB | ✓ | Tsavo, journal sidebar |
| `pool-coast.jpg` | 61 KB | ✓ | Diani, Watamu |
| `pool-friends.jpg` | 85 KB | ✓ | Diani, gallery |
| `sea-cliff.jpg` | 172 KB | ✓ | Diani tile, Lamu, snorkelling |
| `quad-bikes.jpg` | 108 KB | ✓ | Naivasha/Hell's Gate |
| `horse-riding.jpg` | 135 KB | ✓ | Lake Nakuru, gallery |
| `dubai-marina.jpg` | 86 KB | ✓ | Dubai package |
| `tour-buses.jpg` | 87 KB | ✓ | About, easy booking |
| `group-friends.jpg` | 102 KB | ✓ | Cultural visits, gallery, Instagram |
| `group-departure.jpg` | 107 KB | ✓ | Gallery, Instagram |
| `flight-window.jpg` | 64 KB | ✓ | Packing post, blog |
| `flight-wing.jpg` | 87 KB | ✓ | Balloon safaris |
| `dining-table.jpg` | 49 KB | ✓ | Journal body image |
| `portrait-1.jpg` | 15 KB | ✓ | Support card, comment avatar |
| `portrait-2.jpg` | 28 KB | ✓ | Guides card, comment avatar |
| `portrait-3.jpg` | 23 KB | ✓ | Comment avatar, avatar cluster |
| `guides.jpg` | 30 KB | ✓ | Services section |
| `T-East.jpg` | 329 KB | ✓ | Tsavo destination |
| `Samburu_National_Reserve_Kenya.jpg` | 1,095 KB | ✓ | Samburu destination — **oversized** |
| `Lamu-Island-in-Kenya...jpg` | 235 KB | ✓ | Lamu destination |
| `mount-kenya-getty.jpg` | **7,490 KB** | ✓ | Mount Kenya — **critically oversized, 7.5 MB** |
| `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` | 426 KB | ✗ | **Not used in data.js** |
| `rhino-scenery-tree-tsavo-west-national-park.jpg` | 782 KB | ✗ | **Not used in data.js** |
| `Serengeti-game-drive-Tanzania-2.jpg` | 85 KB | ✗ | **Not used in data.js** — Serengeti, Tanzania, not Kenya |

**Note from README:** "Photos carried over from the old site are watermarked 'Trance World Adventures', another operator's brand. They need re-exporting without that mark, or replacing, before the site goes live."

### Team Photos

| File | Size | Person |
|---|---|---|
| `assets/img/team/denis-omondi-odares.jpeg` | — | Managing Director |
| `assets/img/team/wendy-abuya.jpeg` | — | Director, Marketing |
| `assets/img/team/liz-juma.jpeg` | — | Operations & Safari Consultant |

Note: `wendy-abuya.jpeg` filename uses "abuya" but the character's name in `data.js` is "Obuya" — minor inconsistency.

### Favicons

Full set present under `assets/img/favicons/`: android-icon (5 sizes), apple-icon (9 sizes), favicon (16/32/96px), ms-icon-144x144, manifest.json. Root `favicon.ico` is a multi-resolution file.

### Template / Background Images

- `assets/img/bg/` — 15 background textures and patterns (many AI-generated for this build)
- `assets/img/awards/` — 3 award box backgrounds
- `assets/img/services/` — 10 service thumbnails + 2 background patterns
- `assets/img/destination/` — 18 destination placeholder images (from Tripix template, unused if Firestore images replace them)
- `assets/img/destination-galler/` — 5 gallery images
- `assets/img/_template-original/` — 20+ original template images (should not be deployed)

### Critical Image Issues

| Issue | Priority | File |
|---|---|---|
| `mount-kenya-getty.jpg` is 7.5 MB — will cause severe performance issues | Critical | `assets/img/jts/mount-kenya-getty.jpg` |
| `Samburu_National_Reserve_Kenya.jpg` is 1.1 MB | High | `assets/img/jts/Samburu_National_Reserve_Kenya.jpg` |
| `rhino-scenery-tree-tsavo-west-national-park.jpg` (782 KB) not used in data.js but wastes disk | Low | `assets/img/jts/rhino-scenery-tree-tsavo-west-national-park.jpg` |
| `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` (426 KB) not used | Low | `assets/img/jts/kenya-warriors-maasai...` |
| `Serengeti-game-drive-Tanzania-2.jpg` not used and not Kenya | Low | `assets/img/jts/Serengeti...` |
| All JTS photos carry "Trance World Adventures" watermarks | Critical | All `assets/img/jts/*.jpg` |
| No WebP versions exist for any image | Medium | All images |
| Images have no `srcset` or responsive image markup | Medium | All pages |

---

## 12. SEO and Performance

### Page Titles
Unique titles exist for all 11 public pages:
- `Jambo Trail Safaris | Kenya Safaris, Beach Holidays & Tours from Nairobi` (index)
- `About Us | Jambo Trail Safaris`
- `Kenyan Destinations | Jambo Trail Safaris`
- `Maasai Mara Great Migration Safari 3 Days | Jambo Trail Safaris`
- `Safari & Holiday Packages | Jambo Trail Safaris`
- `Safari Activities | Jambo Trail Safaris`
- `Travel Journal | Jambo Trail Safaris`
- `When to See the Great Migration in the Mara | Jambo Trail Safaris`
- `Contact Us | Jambo Trail Safaris`
- `Frequently Asked Questions | Jambo Trail Safaris`
- `Page Not Found | Jambo Trail Safaris`

### Meta Descriptions
**All 10 inner pages share the identical meta description:**
`"Jambo Trail Safaris is a Nairobi-based tour operator running Maasai Mara, Amboseli, Samburu, Diani and Kenyan coast safari packages."`
Only `index.html` has a distinct description. This is a critical SEO issue.

### Robots / Crawl
- `robots.txt` is present and correctly formatted
- `Disallow: /admin/` protects the admin area from crawlers
- Sitemap reference: `https://www.jambotrailsafaris.com/sitemap.xml` — **sitemap.xml does not exist**
- Admin pages carry `<meta name="robots" content="noindex, nofollow">` and `X-Robots-Tag` header via `.htaccess`
- Public pages use `<meta name="robots" content="INDEX,FOLLOW">`

### Structural SEO

| Element | Status |
|---|---|
| H1 tags | Present on all pages (page title / breadcrumb title) |
| H2 tags | Present on section headings |
| H3–H6 | Present in cards and sub-sections |
| Alt text on images | Present on static images; dynamic images use `alt` from data records |
| Canonical URLs | **Missing from all pages** |
| Open Graph tags | **Missing from all pages** |
| Twitter Card tags | **Missing from all pages** |
| Structured data (JSON-LD) | **Missing from all pages** |
| Sitemap | **Missing** (referenced but not created) |
| URL structure | Clean `.html` extensions; query string parameters for detail pages |

### Performance (Inferred from Source)

| Issue | Priority |
|---|---|
| `mount-kenya-getty.jpg` is 7.5 MB — loading this page will be very slow | Critical |
| No WebP images anywhere | High |
| No `srcset` / responsive images | High |
| `style.css` is 210 KB (unminified vendor CSS) | Medium |
| 13 JavaScript files loaded synchronously in page footer | Medium |
| jQuery 3.6.0 is 440 KB (bundled, not CDN) | Low |
| Google Fonts loads 4 families with many weights | Medium |
| Firebase SDK loaded from Google CDN — requires network round trip | Low |
| Images do not use `loading="lazy"` | Medium |
| No HTTP/2 push or preload hints | Low |

### Core Web Vitals (Inferred)

- **LCP (Largest Contentful Paint):** Likely poor — the hero background is loaded via CSS `data-bg-src` attribute, which requires JavaScript to inject. The 7.5 MB Mount Kenya image is a worst case.
- **CLS (Cumulative Layout Shift):** Risk from dynamic content insertion by `render.js` — Swiper slider containers start empty and are populated by JavaScript, potentially shifting layout
- **FID/INP:** jQuery + GSAP + Swiper on main thread; no code splitting or deferred loading beyond the module injection in `content-cache.js`

### Accessibility Basics

| Element | Status |
|---|---|
| `lang="en"` on `<html>` | ✓ Present on all pages |
| Skip-to-content link | ✗ Missing |
| ARIA roles on interactive elements | Partial — some buttons have `aria-label`, many do not |
| Focus management | Not visible from source |
| Colour contrast | Likely issues: white text on `#f7921e` orange is 2.3:1 (insufficient) — noted in CSS comments; `--ribbon-color` `#b05c14` on white is ~4.8:1 (passes AA for normal text) |
| Form labels | Present on most form fields |

---

## 13. Security and Code Quality

### Security Issues

| Issue | Priority | Type |
|---|---|---|
| **Firestore security rules not deployed — database is world-writable** | Critical | Confirmed |
| **Firebase Authentication not enabled — admin panel completely open if rules were bypassed** | Critical | Confirmed |
| Firebase API key exposed in client JS (intentional for Firebase web apps; risk is entirely in the undeployed rules) | High | Confirmed |
| All forms post to `index.html` — no CSRF risk currently, but also no security benefit | Informational | Confirmed |
| `<meta name="developer" content="Md Kaium Hossain">` on 10 pages — information disclosure of template origin | Low | Confirmed |
| No Content Security Policy (CSP) header | Medium | Inferred — not present in `.htaccess` |
| No `X-Frame-Options` header | Low | Inferred — not present in `.htaccess` |
| `X-Content-Type-Options: nosniff` header | ✓ Present in `.htaccess` | Good |
| `Referrer-Policy: strict-origin-when-cross-origin` header | ✓ Present in `.htaccess` | Good |
| Rate limiting | ✗ Not applicable (static site) | — |
| Input validation | Client-side only (HTML5 `required` attributes); no server-side validation exists | Confirmed |

### Code Quality

| Issue | Priority | Type |
|---|---|---|
| Navigation HTML is **duplicated verbatim** in every HTML file (mobile menu + sticky nav + header nav — 3 copies per page × 11 pages) | High | Confirmed |
| Footer HTML is duplicated across all pages | High | Confirmed |
| CSS `style.css` (210 KB) is an untouched vendor file; `jambo.css` (12.8 KB) is well-structured | Good | Confirmed |
| Render pipeline (`data.js` → `content-cache.js` → `render.js` → `content-sync.js`) is well-architected and documented | Good | Confirmed |
| `store.js` correctly strips derived fields before writes | Good | Confirmed |
| `auth.js` uses `initializeAuth` (not `getAuth`) to avoid iframe overhead — deliberate and documented | Good | Confirmed |
| `imagesloaded.pkgd.min.js` (5 KB) may be unused if no masonry/isotope grid exists | Low | Inferred |
| `viewport.jquery.js` (1.9 KB) — purpose is odometer viewport detection | Low | Confirmed |
| jQuery 3.6.0 is 3 minor versions behind latest | Medium | Confirmed |
| No automated tests of any kind | Medium | Confirmed |
| No build process — changes to any shared component (nav, footer) require manual updates to 11 files | High | Confirmed |

### Admin Code Quality

| Aspect | Assessment |
|---|---|
| `schema.js` drives both list and edit views — single definition, low maintenance burden | Good |
| `ui.js` provides consistent `showLoading`, `showEmpty`, `showError` states | Good |
| `images.js` handles resize and re-encode in browser — prevents oversized uploads | Good |
| `auth.js` provides graceful timeout (`AuthUnavailable` error) rather than hanging on unconfigured Auth | Good |
| All admin HTML is <25 lines — behaviour is entirely in ES modules | Good |
| No admin CSS framework dependency — `admin.css` is custom (15 KB) | Good |

---

## 14. Mobile Responsiveness

The site uses Bootstrap 5's responsive grid throughout, plus custom breakpoint overrides in `jambo.css`.

### Responsive Breakpoints Applied

| Component | CSS |
|---|---|
| Package footer wraps to 2 rows on < 1200px | `jambo.css` `.tour-package-box .tour-package-footer` `flex-wrap: wrap` |
| Destination card images fixed height 342px on ≥ 1200px | `jambo.css` |
| Activity card images fixed height 380px on ≥ 992px | `jambo.css` |
| About page portrait: 480px desktop, 320px mobile | `jambo.css` |
| Blog image: 420px desktop, 260px mobile | `jambo.css` |
| Logo width: 250px, reduces to 190px on < 575px | `jambo.css` |

### Mobile Issues (Inferred from Source)

| Issue | Priority |
|---|---|
| Navigation subdropdown items only link to static pages (Maasai Mara hardcoded) — mobile users tap this and get a fixed package | Medium |
| Search widget on hero may be cramped on small screens — form with 4 fields in a row | Medium |
| Package pricing uses `white-space: nowrap` — long KSh amounts may overflow narrow viewports | Medium |
| `mount-kenya-getty.jpg` at 7.5 MB will cause major mobile data issues | Critical |
| Instagram photo grid in footer: 6 images in 3×2 grid — may be very small on narrow screens | Low |

---

## 15. System Architecture and Data Flow

### How the Site Works

The site is a **static HTML front-end** with no server-side rendering. Content comes from Firebase Firestore and is loaded in the visitor's browser. The admin panel is also browser-based, using the same Firebase SDK.

**Three-layer content loading:**
1. `data.js` (bundled) — always paints the full page on first load
2. `localStorage` cache — a returning visitor sees the last-fetched Firestore content immediately
3. Firestore live sync — happens after `window.load`, updates the page only if content changed

This architecture means:
- **First paint is instant** even on a fresh visit (from `data.js`)
- **Returning visitors see near-live content** (from cache, refreshed in background)
- **The page never shows blank sections** — even if Firestore is unreachable
- **Content edits via admin take effect on next page load** for new visitors and within seconds for returning visitors

### Architecture Diagram

```mermaid
flowchart TD
    subgraph Visitor Browser
        A[Page Load] --> B[data.js bundled content]
        B --> CC[content-cache.js]
        CC --> |Cache hit: adopt cached data| D[render.js draws the page]
        CC --> |No cache: use bundle| D
        D --> E[main.js: Swiper, GSAP, jQuery UI]
        E --> F[window.load fires]
        F --> G[content-sync.js injected]
        G --> H{Firestore reachable?}
        H --> |Yes| I[loadContent: fetch all collections]
        I --> J{Signature changed?}
        J --> |Changed| K[JTS.adopt + redraw + writeCache]
        J --> |Same| L[JTS.origin = firestore, done]
        H --> |No/offline| M[keep showing cached/bundled content]
    end

    subgraph Firestore
        N[destinations collection]
        O[packages collection]
        P[posts collection]
        Q[services, activities, faqs, team, advantages]
        R[site/profile document]
    end

    subgraph Admin Browser
        S[admin/index.html: sign in] --> T[Firebase Auth]
        T --> |Authenticated| U[dashboard.html]
        U --> V[collection.html: list/add/delete]
        V --> W[edit.html: create/update record]
        W --> |saveRecord| X[store.js]
        X --> |strips derived fields, checks 900KB budget| Y[Firestore write]
    end

    I --> |reads| N & O & P & Q & R
    Y --> |writes| N & O & P & Q & R

    subgraph External Services
        Z[Google Fonts CDN]
        AA[Firebase Analytics G-RSQ5EKC33J]
        BB[Google Maps Embed API]
        CC2[Firebase Auth service]
    end

    D -.-> Z
    F -.-> AA
    D -.-> BB
    T -.-> CC2
```

---

## 16. Existing Problems and Limitations

### Critical (must fix before launch)

| # | Problem | File/Location |
|---|---|---|
| C1 | Firestore rules not deployed — database is world-writable | `firebase.json`, `firestore.rules` |
| C2 | Firebase Authentication not enabled — admin panel cannot log in | Firebase console |
| C3 | All contact, enquiry, booking, search and newsletter forms do nothing | All `.html` files |
| C4 | Photo watermarks from "Trance World Adventures" on all JTS photos | `assets/img/jts/` |
| C5 | `mount-kenya-getty.jpg` is 7.5 MB — will severely impact performance | `assets/img/jts/mount-kenya-getty.jpg` |
| C6 | Social media links point to bare domain roots, not company profiles | All pages (HTML hardcoded) |

### High Priority

| # | Problem | File/Location |
|---|---|---|
| H1 | Sitemap.xml does not exist (referenced in robots.txt) | Root directory |
| H2 | Identical meta description across all pages | All `.html` files |
| H3 | No Open Graph or Twitter Card tags | All `.html` files |
| H4 | FAQ counter figures are placeholder values | `faq.html` |
| H5 | "Plan my trip" button links to blog-details.html, not contact.html | `index.html` |
| H6 | 5 of 6 packages have no itinerary — detail page shows enquiry fallback | `data.js`, Firestore |
| H7 | Firebase Authentication domain not configured for production | Firebase console |
| H8 | Images have no WebP variants or responsive srcset | All pages |
| H9 | No bookings, inquiries, or testimonials management system | Architecture gap |
| H10 | `Samburu_National_Reserve_Kenya.jpg` is 1.1 MB | `assets/img/jts/` |

### Medium Priority

| # | Problem | File/Location |
|---|---|---|
| M1 | Duplicate navigation and footer HTML across 11 pages | All `.html` files |
| M2 | Logo files are placeholder artwork | `assets/img/logo*` |
| M3 | Alt texts for Denis and Wendy are swapped | `data.js` team array |
| M4 | Blog post dates are in 2026 — future-dated if site launches before then | `data.js` |
| M5 | 2 of 3 blog posts have no article body | `data.js` |
| M6 | `<meta name="developer" content="Md Kaium Hossain">` on 10 pages | All pages except index.html |
| M7 | No canonical URL tags | All `.html` files |
| M8 | Footer link labels "Maasai Mara Safaris" etc. link to `activities.html` | All pages (footer HTML) |
| M9 | No `loading="lazy"` on below-fold images | All `.html` files |
| M10 | Unused images in `assets/img/jts/` (3 files) | `assets/img/jts/` |
| M11 | `assets/img/_template-original/` (20+ files) should not be deployed | `assets/img/_template-original/` |

### Low Priority

| # | Problem | File/Location |
|---|---|---|
| L1 | jQuery 3.6.0 is outdated (3.7.1 is current) | `assets/js/vendor/` |
| L2 | No Content Security Policy header | `.htaccess` |
| L3 | `site.address.landmark` is empty string | `data.js` |
| L4 | Vimeo social icon on contact page points to `#` | `contact.html` |
| L5 | `hero-layout2-bg.jpg` and `hero-layout3-bg.jpg` are unused | `assets/img/hero/` |
| L6 | "Package Details" in nav dropdown hardlinks to Mara package | All pages (HTML) |
| L7 | "Journal Post" in nav dropdown links to `blog-details.html` with no query | All pages (HTML) |
| L8 | `wendy-abuya.jpeg` filename uses "abuya", data uses "Obuya" | Minor inconsistency |

---

## 17. Recommended Improvements

### Immediate (before any launch)

1. Enable Firebase Authentication and add admin user accounts
2. Deploy Firestore security rules: `firebase deploy --only firestore:rules`
3. Add `www.jambotrailsafaris.com` to Firebase Auth authorised domains
4. Replace or re-export all JTS photos without watermarks
5. Compress `mount-kenya-getty.jpg` from 7.5 MB to under 150 KB
6. Connect all forms to a backend handler (Formspree, EmailJS, Firebase Cloud Functions, or cPanel PHP mailer)
7. Update social media URLs to the actual company profiles
8. Fix "Plan my trip" link to point to `contact.html`

### Short-term (Phase 2–4)

1. Create `sitemap.xml` and submit to Google Search Console
2. Write unique meta descriptions for all 11 pages
3. Add Open Graph and Twitter Card meta tags
4. Add canonical URL tags
5. Write itineraries for all 5 remaining packages
6. Write article bodies for the 2 blog posts that only have excerpts
7. Fix swapped alt text for Denis and Wendy in `data.js`
8. Remove `<meta name="developer" content="Md Kaium Hossain">` from 10 pages
9. Replace placeholder logo with real brand artwork; update favicons accordingly
10. Confirm and update the 4 FAQ counter figures with real business statistics

### Medium-term (Phase 5–7)

1. Convert images to WebP and add `<picture>` / `srcset` for responsive delivery
2. Add `loading="lazy"` to all below-fold images
3. Implement a bookings/inquiry management system (minimum: form emails to inbox; ideal: CRM or Firestore bookings collection)
4. Integrate M-Pesa payment (Safaricom Daraja API) for Kenya bookings
5. Integrate a card payment gateway for international bookings
6. Build a testimonials collection and add it to the admin and public display
7. Add WhatsApp deeplinks (`https://wa.me/254711163396`) alongside tel: links
8. Add structured data (JSON-LD: TouristAttraction, TouristTrip, LocalBusiness)
9. Set up a sitemap generation process
10. Consider moving from inline Firestore base64 images to Firebase Storage URLs to reduce payload

### Architecture / Technical

1. Introduce a simple HTML templating approach (SSI, PHP includes, or a static site generator) to eliminate duplicated navigation/footer across 11 files
2. Upgrade jQuery to 3.7.1
3. Remove unused images from `assets/img/jts/` and `assets/img/_template-original/`
4. Add `loading="lazy"` to all images

---

## 18. Outstanding Questions Requiring Client Input

| # | Question | Affects |
|---|---|---|
| Q1 | Is the company's tour operator licence current? The "Licensed Tour Operator" badge appears on the home and about pages. | About page, homepage |
| Q2 | What are the actual business statistics? (Travellers hosted, safaris run, years operating) The FAQ page counter shows placeholder values. | faq.html |
| Q3 | What are the company's real social media profile URLs? (Facebook, Instagram, X, YouTube, LinkedIn) | All pages |
| Q4 | Has the company address changed from "Applewood, Ngong Road, Nairobi"? The old address (Pili Plaza, Mombasa Road) has been removed but the landmark field is empty. | contact.html, footer |
| Q5 | Are the package prices confirmed? README notes prices are "a starting point — confirm them before the site goes live." | tours.html, all package cards |
| Q6 | Do the destination write-ups (seasons, access notes) accurately reflect current conditions? They were drafted from public sources. | destination-details.html |
| Q7 | Should the Dubai package appear as a Kenya destination? Its `destinationId` is null. It currently appears in the packages slider but not on the destinations map. | tours.html, destination-details.html |
| Q8 | What form submission handler should be used? (cPanel PHP mailer, Formspree, EmailJS, Firebase Cloud Functions, or other) | All forms |
| Q9 | What is the preferred payment method for the booking form? (M-Pesa only, card, both, neither for now) | destination-details.html booking form |
| Q10 | Will there be real photos without watermarks, or does the client need new photography organised? | All pages |
| Q11 | What are the real blog post dates? All three are dated in 2026 and may appear as future content. | blog.html, blog-details.html |
| Q12 | Should there be a testimonials section? No testimonials exist in the data or the admin schema. | Home page, about page |
| Q13 | Are the blog comment counts (6, 4, 2) in `data.js` real or placeholder figures? | blog.html |
| Q14 | What is the cancellation policy in full? The FAQ answer says "Deposits are transferable to new dates in most cases" — does the client want specific terms stated? | faq.html |

---

## 19. Recommended Next Steps — Phased Implementation Roadmap

### Phase 1: Critical Blockers and Launch Prerequisites (Week 1)

1. Enable Firebase Authentication; add admin user accounts in Firebase console
2. Deploy Firestore security rules
3. Add production domain to Firebase Auth authorised domains
4. Connect all forms to a mail handler (cPanel PHP + `mail()` as minimum viable, or Formspree for zero-infrastructure)
5. Replace or re-export all watermarked JTS photos
6. Compress `mount-kenya-getty.jpg` and `Samburu_National_Reserve_Kenya.jpg`
7. Update all social media links to real profile URLs
8. Fix the "Plan my trip" CTA link (homepage header → `blog-details.html` should be → `contact.html`)
9. Create `sitemap.xml`

### Phase 2: Branding and Visual Identity

1. Deliver final logo artwork; replace placeholder SVGs and PNGs at the two logo paths
2. Run the favicon generation step (README documents the process)
3. Confirm and finalise the brand palette — the current palette is derived from a labour day poster; confirm it matches the company's intended identity
4. Source replacement photography for Mount Kenya destination card

### Phase 3: Typography and Design System

1. Confirm font families (Bricolage Grotesque + Poppins + Rubik are already implemented)
2. Establish a component guide for buttons, cards and section patterns
3. Consider reducing font weight variants loaded from Google Fonts to cut HTTP requests

### Phase 4: Content Completion

1. Write itineraries for the 5 remaining packages
2. Write article bodies for the 2 incomplete blog posts
3. Fix alt text swap for Denis/Wendy in `data.js`
4. Confirm and update FAQ counter statistics
5. Update destination write-ups after client review (seasons and access notes)
6. Write unique meta descriptions for all pages
7. Update blog post dates if needed
8. Remove `<meta name="developer">` from all pages
9. Remove unused images and `_template-original` directory before upload

### Phase 5: SEO, Metadata and Sitemap

1. Add canonical tags to all pages
2. Add Open Graph and Twitter Card meta tags (may need page-specific dynamic values)
3. Add JSON-LD structured data: `LocalBusiness`, `TouristAttraction`, `TouristTrip`
4. Submit sitemap.xml to Google Search Console
5. Confirm robots.txt is accurate

### Phase 6: Performance and Images

1. Convert all JPEG images to WebP, serve with `<picture>` elements
2. Add `loading="lazy"` to all below-fold images
3. Add `srcset` for responsive image delivery
4. Audit and remove unused JS (check if `imagesloaded.pkgd.min.js` is actually needed)
5. Add Content Security Policy header to `.htaccess`

### Phase 7: Bookings, Communication and Payments

1. Implement the form-to-email pipeline (server-side handler)
2. Add WhatsApp deeplink (`wa.me`) alongside tel: links
3. Add M-Pesa payment integration (Daraja API) if required at launch
4. Add testimonials collection to Firestore schema and admin; add testimonial cards to homepage and about page
5. Optionally: build a bookings/inquiries Firestore collection with admin list view

### Phase 8: Backend and Admin Improvements

1. Move images from inline Firestore base64 to Firebase Storage (requires bucket setup); update `store.js` and `images.js` to upload to Storage and store URLs
2. Add a testimonials collection to Firestore schema (`schema.js`) and the admin menu
3. Consider adding order management to the admin for enquiries/bookings

### Phase 9: Animations, Multimedia and Advanced UX

1. Review which GSAP animations to keep — some may be excessive for a business conversion site
2. Add a WhatsApp floating button (common on African tour operator sites)
3. Consider adding a cookie consent banner if Analytics is active
4. Review the hero search widget — currently non-functional; either wire it to filter tours or replace with a simpler CTA

### Phase 10: Testing, Accessibility and Deployment

1. Cross-browser test: Chrome, Safari, Firefox, Samsung Internet
2. Mobile device test: iOS Safari, Android Chrome
3. Accessibility audit: keyboard navigation, screen reader, focus management, colour contrast
4. Performance test: Lighthouse, PageSpeed Insights, Core Web Vitals
5. SEO crawl: Screaming Frog or Ahrefs Site Audit
6. Final deployment to cPanel following `DEPLOY.md` instructions
7. Post-deployment: verify admin sign-in works, test a full content edit cycle, confirm Firestore sync on public pages

---

*End of audit report. Total files inspected: 60+ source files across all directories. Live site cross-referenced at https://www.jambotrailsafaris.com/. Direct database access not available (Firebase Authentication not yet enabled on project). All database structure findings are inferred from source code.*
