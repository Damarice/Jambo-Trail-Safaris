/* ==========================================================================
   Jambo Trail Safaris - content renderer
   ==========================================================================

   Turns the records in data.js into the template's markup. Loaded after
   data.js and *before* main.js, and it renders the moment it runs, so every
   card exists in the DOM before Swiper, GSAP and the Bootstrap accordion
   initialise against it. Moving this script after main.js will silently
   break the sliders.

   Two things are driven from the HTML:

   Lists - a container declares what to fill itself with:

       <div class="row g-4"
            data-jts="packages"          collection in JTS.data
            data-jts-card="package-card" template name, see TEMPLATES below
            data-jts-col="col-md-6 col-xl-4"   optional wrapper per item
            data-jts-filter="featured"   optional, keeps truthy field only
            data-jts-limit="6"           optional
            data-jts-slice="0,5"></div>  optional [start, end)

   Values - any element can pull a single field:

       <span data-jts-text="site.phone"></span>
       <a data-jts-text="site.email" data-jts-href="mailto:site.email"></a>

   A container whose collection is empty is left exactly as authored, so a
   page still shows its hand-written fallback if the data ever fails to load.
   ========================================================================== */

(function (window, document) {
  "use strict";

  var JTS = window.JTS || (window.JTS = {});

  if (!JTS.data) {
    if (window.console) {
      window.console.error("[JTS] data.js must load before render.js");
    }
    return;
  }

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Resolve "site.address.city" against JTS.data. */
  function value(path) {
    var parts = String(path).split(".");
    var node = JTS.data;
    for (var i = 0; i < parts.length && node != null; i++) {
      node = node[parts[i]];
    }
    return node;
  }

  /* The clock in the package footer, lifted from the template markup. */
  var CLOCK_SVG =
    '<svg width="16" height="16" viewbox="0 0 16 16" fill="none" ' +
    'xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M8 0C3.58888 0 0 3.58888 0 8C0 12.4111 3.58888 16 8 16C12.4111 ' +
    '16 16 12.4111 16 8C16 3.58888 12.4111 0 8 0ZM8 15C4.14013 15 1 11.8599 ' +
    '1 8C1 4.14013 4.14013 1 8 1C11.8599 1 15 4.14013 15 8C15 11.8599 ' +
    '11.8599 15 8 15Z" fill="currentColor"></path>' +
    '<path d="M8.5 3H7.5V8.20702L10.6465 11.3535L11.3535 10.6465L8.5 ' +
    '7.79295V3Z" fill="currentColor"></path></svg>';

  var SHARE_LINKS =
    '<ul class="custom-ul share-list">' +
    '<li><a href="#" class="facebook"><i class="fa fa-brands fa-facebook"></i></a></li>' +
    '<li><a href="#" class="twitter"><i class="fa fa-brands fa-twitter"></i></a></li>' +
    '<li><a href="#" class="googlePlus"><i class="fa fa-brands fa-google-plus"></i></a></li>' +
    '<li><a href="#" class="instagram"><i class="fa fa-brands fa-instagram"></i></a></li>' +
    '</ul>';

  /* ------------------------------------------------------------------
     Templates
     Each returns the markup for one record. `i` is the index within the
     rendered list, which a couple of templates need (the first home-page
     destination is the active one, the first FAQ in an accordion is open).
     ------------------------------------------------------------------ */

  var TEMPLATES = {

    /* Home page destination tile. */
    "destination-tile": function (d, i) {
      return '' +
        '<div class="destination-box' + (i === 0 ? " active" : "") + '">' +
          '<div class="destination-thumb">' +
            '<img src="' + esc(d.image) + '" alt="' + esc(d.alt) + '" class="w-100">' +
          '</div>' +
          '<div class="destination-content">' +
            '<div class="info">' +
              '<h4 class="text-white text-capitalize">' +
                '<a href="' + esc(d.url) + '">' + esc(d.name) + '</a>' +
              '</h4>' +
              '<span class="text-theme-color d-block">' + esc(d.strapline) + '</span>' +
            '</div>' +
            '<a href="' + esc(d.url) + '" class="icon bg-theme-color text-white-color" ' +
              'aria-label="' + esc(d.name) + '">' +
              '<i class="fa-solid fa-location-dot"></i>' +
            '</a>' +
          '</div>' +
        '</div>';
    },

    /* Destinations page card — full-bleed image with overlay price badge */
    "destination-card": function (d) {
      var priceNum = d.fromPriceKes ? Number(d.fromPriceKes) : 0;
      var priceStr = priceNum ? 'From KSh\u00a0' + priceNum.toLocaleString() : '';
      var url = d.url || ('destination-details.html?destination=' + d.id);
      return '' +
        '<a class="jts-dest-card" href="' + esc(url) + '">' +
          '<div class="jts-dest-card__img-wrap">' +
            '<img src="' + esc(d.image) + '" alt="' + esc(d.alt) + '" loading="lazy">' +
            (priceStr ? '<span class="jts-dest-card__price-badge">' + esc(priceStr) + '</span>' : '') +
            (d.durationText ? '<span class="jts-dest-card__dur-badge"><i class="fa-regular fa-clock"></i>&nbsp;' + esc(d.durationText) + '</span>' : '') +
          '</div>' +
          '<div class="jts-dest-card__body">' +
            '<h3 class="jts-dest-card__name">' + esc(d.name) + '</h3>' +
            '<p class="jts-dest-card__strapline">' + esc(d.strapline) + '</p>' +
            '<span class="jts-dest-card__cta">View packages <i class="fa-solid fa-arrow-right"></i></span>' +
          '</div>' +
        '</a>';
    },

    /* Modern destination card with pricing details - matches premium redesign */
    /* Last updated: 2024-12-07 - Price display fix v3 */
    "destination-card-modern": function (d) {
      // Extract price - check multiple possible fields
      var priceNum = 0;
      if (d.fromPriceKes && !isNaN(Number(d.fromPriceKes))) {
        priceNum = Number(d.fromPriceKes);
      }
      
      console.log('Destination:', d.name, '| fromPriceKes:', d.fromPriceKes, '| priceNum:', priceNum);
      
      var priceKes = '';
      var priceUsd = '';
      if (priceNum && priceNum > 0) {
        priceKes = 'KSh ' + priceNum.toLocaleString();
        priceUsd = 'USD ' + Math.round(priceNum / 130).toLocaleString();
      }
      
      var url = d.url || ('destination-details.html?destination=' + d.id);
      
      var priceHtml = '';
      if (priceKes && priceUsd) {
        priceHtml = '<div style="background: #f8f6f0; padding: 16px; border-radius: 8px; margin-bottom: 16px;">' +
          '<div style="margin-bottom: 8px;">' +
            '<span style="display: block; color: #5a4b3c; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;">Starting from</span>' +
            '<span class="jts-price-kes" style="display: block; color: #2d5016; font-size: 1.75rem; font-weight: 700; line-height: 1.2;">' + esc(priceKes) + '</span>' +
          '</div>' +
          '<div class="jts-price-usd-container">' +
            '<span style="display: block; color: #5a4b3c; font-size: 0.75rem;">Approximately</span>' +
            '<span class="jts-price-usd" style="display: block; color: #d4af37; font-size: 1.25rem; font-weight: 600;">' + esc(priceUsd) + '</span>' +
          '</div>' +
        '</div>';
      } else {
        priceHtml = '<div style="background: #f8f6f0; padding: 16px; border-radius: 8px; margin-bottom: 16px;">' +
          '<span style="color: #5a4b3c;">Price on request</span>' +
        '</div>';
      }
      
      return '' +
        '<div class="jts-dest-card-premium" style="display: flex; flex-direction: column; height: 100%; border-radius: 12px; overflow: hidden; transition: all 0.3s; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">' +
          '<div class="jts-dest-card-premium__img" style="position: relative; overflow: hidden;">' +
            '<img src="' + esc(d.image) + '" alt="' + esc(d.name) + '" style="width: 100%; height: 280px; object-fit: cover;">' +
          '</div>' +
          '<div class="jts-dest-card-premium__content" style="padding: 24px; background: white; flex: 1; display: flex; flex-direction: column;">' +
            '<h3 style="color: #2d5016; font-size: 1.5rem; font-weight: 700; margin: 0 0 8px 0;">' + esc(d.name) + '</h3>' +
            '<p style="color: #5a4b3c; margin: 0 0 16px 0; font-size: 0.95rem;">' + esc(d.strapline) + '</p>' +
            '<div style="margin-bottom: auto;">' +
              (d.durationText ? '<p style="color: #5a4b3c; font-size: 0.875rem; margin-bottom: 16px;"><i class="far fa-clock"></i> ' + esc(d.durationText) + '</p>' : '') +
              priceHtml +
            '</div>' +
            '<a href="' + esc(url) + '" style="display: block; text-align: center; padding: 14px 24px; background: #2d5016; color: white; border-radius: 50px; text-decoration: none; font-weight: 600; transition: all 0.3s;" onmouseover="this.style.background=\'#d4af37\'; this.style.color=\'#2d5016\';" onmouseout="this.style.background=\'#2d5016\'; this.style.color=\'white\';">Explore Destination</a>' +
          '</div>' +
        '</div>';
    },

    /* Destinations compare table row. */
    "destination-row": function (d) {
      var priceNum = d.fromPriceKes ? Number(d.fromPriceKes) : 0;
      var priceStr = priceNum ? 'KSh\u00a0' + priceNum.toLocaleString() : '\u2014';
      var url = d.url || ('destination-details.html?destination=' + d.id);
      return '' +
        '<tr class="jts-compare-row">' +
          '<td><a href="' + esc(url) + '">' + esc(d.name) + '</a></td>' +
          '<td>' + esc(d.durationText || '\u2014') + '</td>' +
          '<td class="jts-compare-price">' + esc(priceStr) + '</td>' +
        '</tr>';
    },

    /* Home page package slide. */
    "package-slide": function (p) {
      return '' +
        '<div class="tour-package-box bg-white-color">' +
          '<div class="tour-package-thumb">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" class="w-100">' +
          '</div>' +
          '<div class="tour-package-content">' +
            '<h5 class="title line-clamp-2">' +
              '<a href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
            '</h5>' +
            '<div class="pricing-container">' +
              '<div class="package-info">' +
                '<span class="package-location">' +
                  '<i class="fa-sharp fa-thin fa-location-dot"></i>' + esc(p.location) +
                '</span>' +
                '<span class="package-time">' +
                  '<i class="fa-sharp fa-thin fa-clock"></i>' + esc(p.durationLong) +
                '</span>' +
              '</div>' +
              '<div class="price-info">' +
                (p.discount
                  ? '<span class="price-off text-white-color ff-poppins">' +
                      esc(p.discount) + '% off</span>'
                  : "") +
                '<div class="price">' +
                  '<h6 class="fs-24 ff-rubik">' + esc(p.priceText) + '</h6>' +
                  (p.wasText
                    ? '<del class="fs-sm ff-rubik">' + esc(p.wasText) + '</del>'
                    : "") +
                '</div>' +
              '</div>' +
            '</div>' +
            '<a href="' + esc(p.url) + '" class="vs-btn style7 w-100">Enquire Now</a>' +
          '</div>' +
        '</div>';
    },

    /* Packages page card. */
    "package-card": function (p) {
      return '' +
        '<div class="tour-package-box style-3 bg-white-color">' +
          '<div class="tour-package-thumb">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" class="w-100">' +
          '</div>' +
          '<div class="tour-package-content">' +
            '<div class="location">' +
              '<i class="fa-sharp fa-light fa-location-dot"></i>' +
              '<span>' + esc(p.location) + '</span>' +
            '</div>' +
            '<h5 class="title line-clamp-2">' +
              '<a href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
            '</h5>' +
            '<div class="tour-package-footer">' +
              '<div class="tour-duration">' + CLOCK_SVG +
                '<span>' + esc(p.durationShort) + '</span>' +
              '</div>' +
              '<div class="pricing-info fw-medium">From ' +
                (p.wasText
                  ? '<del class="text-theme-color fw-semibold">' + esc(p.wasText) + '</del>'
                  : "") +
                '<h5 class="new-price">' + esc(p.priceText) + '</h5>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    },

    /* Premium package card for packages.html - modern design matching destinations */
    "package-card-premium": function (p) {
      var priceNum = p.price ? Number(p.price) : 0;
      var priceFormatted = priceNum ? 'KSh ' + priceNum.toLocaleString() : '';
      var daysText = p.days ? p.days + ' Days' : '';
      var url = p.url || ('safari.html?package=' + p.id);
      var discount = p.was && p.price ? Math.round((1 - p.price / p.was) * 100) : 0;
      
      return '' +
        '<div class="jts-dest-card">' +
          '<div class="jts-dest-card__img">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" class="w-100">' +
            '<div class="jts-dest-card__overlay"></div>' +
            (discount > 0 ? '<span class="jts-dest-card__discount-badge">' + discount + '% OFF</span>' : '') +
          '</div>' +
          '<div class="jts-dest-card__content">' +
            '<div class="jts-dest-card__header">' +
              '<h3 class="jts-dest-card__title">' + esc(p.title) + '</h3>' +
              '<p class="jts-dest-card__strapline"><i class="fa-solid fa-location-dot"></i> ' + esc(p.location) + '</p>' +
            '</div>' +
            (priceFormatted ? 
              '<div class="jts-dest-card__price">' +
                '<span class="jts-dest-card__price-label">From</span>' +
                '<span class="jts-dest-card__price-amount">' + esc(priceFormatted) + '</span>' +
                '<span class="jts-dest-card__price-unit">per person</span>' +
              '</div>' : '') +
            (daysText ? 
              '<p class="jts-dest-card__duration"><i class="far fa-clock"></i> ' + esc(daysText) + '</p>' : '') +
            '<a href="' + esc(url) + '" class="jts-dest-card__btn">View Package</a>' +
          '</div>' +
        '</div>';
    },

    /* Home page journal card. */
    "post-card": function (p) {
      return '' +
        '<div class="vs-blog-box style1">' +
          '<figure class="blog-thumb">' +
            '<a href="' + esc(p.url) + '">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" class="w-100">' +
            '</a>' +
          '</figure>' +
          '<div class="blog-content">' +
            '<div class="blog-meta">' +
              '<ul class="custom-ul">' +
                '<li><a href="' + esc(p.url) + '">' +
                  '<i class="fa-sharp fa-solid fa-circle-user"></i>by ' + esc(p.author) +
                '</a></li>' +
                /* Comments are switched off for now, so the card no longer
                   advertises a count that leads nowhere. The counts stay in
                   data.js for when the section comes back. */
                '<li class="date">' + esc(p.dateBadge) + '</li>' +
              '</ul>' +
            '</div>' +
            '<h5 class="blog-title line-clamp-2">' +
              '<a href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
            '</h5>' +
            '<div class="blog-footer">' +
              '<a href="' + esc(p.url) + '" class="vs-btn style4">' +
                '<span>Read More</span>' +
                '<i class="fa-duotone fa-regular fa-arrow-right"></i>' +
              '</a>' +
              '<ul class="custom-ul blog-share">' +
                '<li><i class="fa-solid fa-share-nodes"></i>' + SHARE_LINKS + '</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</div>';
    },

    /* Journal page row. */
    "post-row": function (p) {
      return '' +
        '<div class="vs-blog vs-blog-box3">' +
          '<div class="blog-img">' +
            '<a href="' + esc(p.url) + '">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '">' +
            '</a>' +
          '</div>' +
          '<div class="blog-content">' +
            '<div class="blog-meta">' +
              '<span class="blog-author">Written by:' +
                '<a href="blog.html">' + esc(p.author) + '</a>' +
              '</span>' +
              '<span class="blog-date">' +
                '<i class="fa-regular fa-calendar-days"></i>' + esc(p.dateLong) +
              '</span>' +
            '</div>' +
            '<h3 class="blog-title">' +
              '<a href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
            '</h3>' +
            '<p class="blog-text">' + esc(p.excerpt) + '</p>' +
            '<div class="blog-footer">' +
              '<a class="blog-link" href="' + esc(p.url) + '">read more ' +
                '<i class="fa-sharp fa-regular fa-angles-right"></i>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</div>';
    },

    /* Activities page card. */
    "activity-card": function (a) {
      return '' +
        '<div class="activities-box">' +
          '<figure class="activities-thumb">' +
            '<img src="' + esc(a.image) + '" alt="' + esc(a.alt) + '" class="w-100">' +
          '</figure>' +
          '<div class="activities-content">' +
            '<h5 class="title"><a href="activities.html">' + esc(a.title) + '</a></h5>' +
            '<span class="info">' + esc(a.strapline) + '</span>' +
          '</div>' +
        '</div>';
    },

    /* Core business card. */
    "service-card": function (s) {
      return '' +
        '<div class="jts-service-card h-100">' +
          '<span class="jts-service-icon"><i class="' + esc(s.icon) + '"></i></span>' +
          '<h5 class="jts-service-title">' +
            '<a href="' + esc(s.link) + '">' + esc(s.title) + '</a>' +
          '</h5>' +
          '<p class="jts-service-text">' + esc(s.summary) + '</p>' +
        '</div>';
    },

    /* Competitive advantage. */
    "advantage-item": function (a) {
      return '' +
        '<div class="jts-advantage">' +
          '<i class="' + esc(a.icon) + '"></i>' +
          '<span>' + esc(a.title) + '</span>' +
        '</div>';
    },

    /* Leadership and team. */
    "team-card": function (m) {
      return '' +
        '<div class="guide-box">' +
          '<figure class="guide-thumb mb-0">' +
            '<img src="' + esc(m.image) + '" alt="' + esc(m.alt) + '" class="w-100">' +
          '</figure>' +
          '<div class="guide-content text-center">' +
            '<h5 class="guide-name mb-1">' + esc(m.name) + '</h5>' +
            '<span class="guide-designation text-theme-color d-block">' +
              esc(m.role) +
            '</span>' +
            '<p class="fs-16 mb-0 mt-2">' + esc(m.bio) + '</p>' +
          '</div>' +
        '</div>';
    },

    /* Sidebar recent post. */
    "recent-post": function (p) {
      return '' +
        '<div class="recent-post">' +
          '<div class="media-img">' +
            '<a href="' + esc(p.url) + '">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '">' +
            '</a>' +
          '</div>' +
          '<div class="media-body">' +
            '<div class="recent-post-meta">' +
              '<a href="blog.html">' +
                '<i class="fa-solid fa-calendar"></i>' + esc(p.dateLong) +
              '</a>' +
            '</div>' +
            '<h6 class="post-title">' +
              '<a class="text-inherit" href="' + esc(p.url) + '">' +
                esc(p.title) +
              '</a>' +
            '</h6>' +
          '</div>' +
        '</div>';
    },

    /* FAQ accordion item. The parent id comes from the container. */
    "faq-item": function (f, i, container) {
      var parent = container.id || "accordionFaq";
      var target = "faq-" + esc(f.id);
      var open = i === 0 && container.getAttribute("data-jts-open") === "true";
      return '' +
        '<div class="accordion-item">' +
          '<h6 class="accordion-header">' +
            '<button class="accordion-button' + (open ? "" : " collapsed") + '" ' +
              'type="button" data-bs-toggle="collapse" ' +
              'data-bs-target="#' + target + '" ' +
              'aria-expanded="' + (open ? "true" : "false") + '" ' +
              'aria-controls="' + target + '">' + esc(f.question) +
            '</button>' +
          '</h6>' +
          '<div id="' + target + '" ' +
            'class="accordion-collapse collapse' + (open ? " show" : "") + '" ' +
            'data-bs-parent="#' + esc(parent) + '">' +
            '<div class="accordion-body">' + esc(f.answer) + '</div>' +
          '</div>' +
        '</div>';
    }
  };

  /* ------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------ */

  function selection(container) {
    var list = JTS.data[container.getAttribute("data-jts")] || [];
    var filter = container.getAttribute("data-jts-filter");
    var slice = container.getAttribute("data-jts-slice");
    var limit = container.getAttribute("data-jts-limit");

    /* data-jts-related ties a list to whatever record the page is showing:
       on a destination page it becomes the trips that visit that place, on a
       package page the other trips, never the one already on screen. */
    if (container.hasAttribute("data-jts-related") && JTS.record) {
      var current = JTS.record;
      list = (current.packages && current.packages.length)
        ? current.packages
        : list.filter(function (item) { return item.id !== current.id; });
    }

    if (filter) {
      list = list.filter(function (item) { return !!item[filter]; });
    }
    if (slice) {
      var bounds = slice.split(",");
      list = list.slice(parseInt(bounds[0], 10), parseInt(bounds[1], 10));
    }
    if (limit) {
      list = list.slice(0, parseInt(limit, 10));
    }
    return list;
  }

  function renderLists(root) {
    var containers = root.querySelectorAll("[data-jts]");

    Array.prototype.forEach.call(containers, function (container) {
      var name = container.getAttribute("data-jts-card");
      var template = TEMPLATES[name];

      if (!template) {
        if (window.console) {
          window.console.warn('[JTS] unknown template "' + name + '"');
        }
        return;
      }

      var list = selection(container);

      /* Leave the authored markup alone rather than blanking the section. */
      if (!list.length) { return; }

      var col = container.getAttribute("data-jts-col");
      var html = list.map(function (item, i) {
        var card = template(item, i, container);
        return col ? '<div class="' + col + '">' + card + "</div>" : card;
      }).join("");

      container.innerHTML = html;
    });
  }

  function renderValues(root) {
    Array.prototype.forEach.call(
      root.querySelectorAll("[data-jts-text]"),
      function (el) {
        var found = value(el.getAttribute("data-jts-text"));
        if (found != null) { el.textContent = found; }
      }
    );

    /* data-jts-href="mailto:site.email" - anything before the path is a
       literal prefix, which covers tel: and mailto: links. */
    Array.prototype.forEach.call(
      root.querySelectorAll("[data-jts-href]"),
      function (el) {
        var raw = el.getAttribute("data-jts-href");
        var split = raw.indexOf(":");
        var prefix = split === -1 ? "" : raw.slice(0, split + 1);
        var found = value(split === -1 ? raw : raw.slice(split + 1));
        if (found != null) { el.setAttribute("href", prefix + found); }
      }
    );

    /* Site-level sources, such as the office map on the contact page. A path
       that does not resolve here is left alone, which is what lets the
       detail pages use the same attribute against their own record. */
    Array.prototype.forEach.call(
      root.querySelectorAll("[data-jts-src]"),
      function (el) {
        var found = value(el.getAttribute("data-jts-src"));
        if (found != null) { el.setAttribute("src", found); }
      }
    );
  }

  /* ------------------------------------------------------------------
     Detail pages

     blog-details.html and destination-details.html each show one record,
     chosen by the query string the listing cards link to
     (?post=great-migration-timing, ?package=diani-beach-escape-3d). An
     unknown or missing id falls back to the first record, so the pages still
     work when opened directly.

         <main data-jts-doc="packages">
           <h2 data-jts-field="title"></h2>
           <img data-jts-img="image">
           <div data-jts-each="detail.itinerary" data-jts-card="itinerary-day"></div>
           <div data-jts-when="detail">...only if the record has one...</div>
     ------------------------------------------------------------------ */

  var DOC_PARAM = { packages: "package", posts: "post", destinations: "destination" };

  function fromRecord(record, path) {
    var parts = String(path).split(".");
    var node = record;
    for (var i = 0; i < parts.length && node != null; i++) {
      node = node[parts[i]];
    }
    return node;
  }

  function idInUrl(collection) {
    var param = DOC_PARAM[collection];
    var match = param &&
      new RegExp("[?&]" + param + "=([^&#]+)").exec(window.location.search);
    return match ? decodeURIComponent(match[1]) : null;
  }

  /* `collections` may name more than one, space separated. destination-details
     serves both packages and destinations, so the query string decides which
     it is showing: ?destination=watamu renders the place, ?package=... renders
     the trip, and neither falls back to the first package. */
  JTS.current = function (collections) {
    var names = String(collections).split(/\s+/);
    var i, id, record;

    for (i = 0; i < names.length; i++) {
      id = idInUrl(names[i]);
      if (id) {
        record = JTS.find(names[i], id);
        if (record) {
          JTS.collection = names[i];
          return record;
        }
      }
    }

    JTS.collection = names[0];
    return (JTS.data[names[0]] || [])[0] || null;
  };

  /* The template drew each trip fact with its own inline SVG. Keeping those
     in the data would mean storing markup, so the label picks the icon. */
  var FACT_ICONS = {
    "Transportation": "fa-solid fa-van-shuttle",
    "Departure from": "fa-solid fa-plane-departure",
    "Group Size": "fa-solid fa-user-group",
    "Accommodation": "fa-solid fa-tent",
    "Best Season": "fa-solid fa-sun",
    "Minimum Age": "fa-solid fa-child",
    "Maximum Age": "fa-solid fa-person-cane",
    "Park Altitude": "fa-solid fa-mountain",
    "Tour type": "fa-solid fa-binoculars"
  };

  /* Build the accordion markup shared by the itinerary and the trip FAQs. */
  function accordionItem(prefix, heading, body, i, container) {
    var id = prefix + "-" + (i + 1);
    var parent = container.id || prefix;
    var open = i === 0;
    return '' +
      '<div class="accordion-item">' +
        '<h6 class="accordion-header">' +
          '<button class="accordion-button' + (open ? "" : " collapsed") + '" ' +
            'type="button" data-bs-toggle="collapse" data-bs-target="#' + id + '" ' +
            'aria-expanded="' + (open ? "true" : "false") + '" ' +
            'aria-controls="' + id + '">' + heading +
          '</button>' +
        '</h6>' +
        '<div id="' + id + '" class="accordion-collapse collapse' +
          (open ? " show" : "") + '" data-bs-parent="#' + esc(parent) + '">' +
          '<div class="accordion-body">' + esc(body) + '</div>' +
        '</div>' +
      '</div>';
  }

  var DOC_TEMPLATES = {
    "fact-box": function (f) {
      var icon = FACT_ICONS[f.label] || "fa-solid fa-circle-info";
      return '' +
        '<div class="trip-info-box">' +
          '<div class="header">' +
            '<i class="' + icon + '"></i>' + esc(f.label) +
          '</div>' +
          '<h6 class="info-title">' + esc(f.value) + '</h6>' +
        '</div>';
    },

    "paragraph": function (text) {
      return "<p>" + esc(text) + "</p>";
    },

    "bullet": function (text) {
      return '<li><i class="fa-solid fa-circle-arrow-right"></i>' + esc(text) + "</li>";
    },

    "itinerary-day": function (d, i, container) {
      return accordionItem(
        "itinerary-day", esc(d.day) + " : " + esc(d.title), d.body, i, container
      );
    },

    "detail-faq": function (f, i, container) {
      return accordionItem("trip-faq", esc(f.question), f.answer, i, container);
    },

    /* A journal article. Takes the whole block list rather than one block,
       because consecutive images are laid out two-up inside a shared row. */
    "article": function (blocks) {
      var html = "";

      function image(b) {
        return '' +
          '<div class="col-xl-6 col-md-auto mb-30">' +
            '<div class="blog-img rounded-15 overflow-hidden">' +
              '<img src="' + esc(b.src) + '" alt="' + esc(b.alt) + '">' +
            '</div>' +
          '</div>';
      }

      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];

        if (b.type === "image") {
          var row = "";
          while (i < blocks.length && blocks[i].type === "image") {
            row += image(blocks[i]);
            i++;
          }
          i--;
          html += '<div class="row pt-30">' + row + "</div>";

        } else if (b.type === "heading") {
          html += '<h4 class="blog-title mt-20">' + esc(b.text) + "</h4>";

        } else if (b.type === "quote") {
          html += '' +
            '<blockquote class="vs-quote">' +
              '<i class="quote-icon">' +
                '<img src="assets/img/icons/svg-blog-details-quote-icon-1-1.svg" ' +
                  'alt="quote icon">' +
              '</i>' +
              '<div class="quote-content">' +
                "<p>" + esc(b.text) + "</p>" +
                "<cite>Written by: " + esc(b.author) + "</cite>" +
              "</div>" +
            "</blockquote>";

        } else {
          html += '<p class="blog-text">' + esc(b.text) + "</p>";
        }
      }
      return html;
    }
  };

  /* Templates flagged this way are handed the whole list in one call. */
  DOC_TEMPLATES.article.list = true;

  function renderDocument(root) {
    var scope = root.querySelector("[data-jts-doc]");
    if (!scope) { return; }

    var collection = scope.getAttribute("data-jts-doc");
    var record = JTS.current(collection);
    if (!record) { return; }

    JTS.record = record;

    /* Show or hide whole blocks depending on what the record carries. */
    Array.prototype.forEach.call(
      scope.querySelectorAll("[data-jts-when]"),
      function (el) {
        var path = el.getAttribute("data-jts-when");
        var negate = path.charAt(0) === "!";
        var has = !!fromRecord(record, negate ? path.slice(1) : path);
        if (negate ? has : !has) { el.parentNode.removeChild(el); }
      }
    );

    Array.prototype.forEach.call(
      scope.querySelectorAll("[data-jts-field]"),
      function (el) {
        var found = fromRecord(record, el.getAttribute("data-jts-field"));
        if (found != null) { el.textContent = found; }
      }
    );

    Array.prototype.forEach.call(
      scope.querySelectorAll("[data-jts-value]"),
      function (el) {
        var found = fromRecord(record, el.getAttribute("data-jts-value"));
        if (found != null) { el.value = found; }
      }
    );

    Array.prototype.forEach.call(
      scope.querySelectorAll("[data-jts-img]"),
      function (el) {
        var found = fromRecord(record, el.getAttribute("data-jts-img"));
        if (found != null) {
          el.setAttribute("src", found);
          var alt = fromRecord(record, el.getAttribute("data-jts-img-alt") || "alt");
          if (alt != null) { el.setAttribute("alt", alt); }
        }
      }
    );

    Array.prototype.forEach.call(
      scope.querySelectorAll("[data-jts-src]"),
      function (el) {
        var found = fromRecord(record, el.getAttribute("data-jts-src"));
        if (found != null) { el.setAttribute("src", found); }
      }
    );

    Array.prototype.forEach.call(
      scope.querySelectorAll("[data-jts-each]"),
      function (el) {
        var list = fromRecord(record, el.getAttribute("data-jts-each"));
        var template = DOC_TEMPLATES[el.getAttribute("data-jts-card")];
        if (!list || !list.length || !template) { return; }
        el.innerHTML = template.list
          ? template(list, 0, el)
          : list.map(function (item, i) { return template(item, i, el); }).join("");
      }
    );
  }

  JTS.templates = TEMPLATES;
  JTS.docTemplates = DOC_TEMPLATES;

  JTS.render = function (root) {
    root = root || document;
    renderDocument(root);
    renderLists(root);
    renderValues(root);
  };

  /* Render now, while main.js is still waiting its turn. */
  JTS.render(document);

}(window, document));
