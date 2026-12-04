/* ==========================================================================
   Content cache
   ==========================================================================

   Loads after data.js and before render.js, and it is deliberately a plain
   script rather than a module: module scripts are deferred, and by the time
   one runs the page has already been drawn from the bundled content.

   The site cannot wait on Firestore before drawing. main.js hangs its
   preloader off window.load and several sections off DOMContentLoaded, so
   holding the render back would leave the preloader spinning. Instead:

     1. data.js       bundled content, so a first-time visitor sees a full
                      page even before Firestore answers
     2. this file      swaps in the last content Firestore gave us, still
                      synchronously, so a returning visitor sees live content
                      with no flash of stale copy
     3. render.js      draws, once, from whatever won
     4. content-sync   fetches Firestore in the background and redraws only
                      if something actually changed

   Reading localStorage can throw in a private window or with site data
   blocked, so every access is guarded and failure quietly leaves the
   bundled content in place.
   ========================================================================== */

(function (window) {
  "use strict";

  var KEY = "jts.content.v1";
  var MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;   /* a week */

  var JTS = window.JTS;
  if (!JTS || !JTS.adopt) { return; }

  JTS.cacheKey = KEY;

  /* Used by content-sync.js after a successful fetch. */
  JTS.writeCache = function (data) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({
        savedAt: Date.now(),
        data: data
      }));
      return true;
    } catch (err) {
      /* Quota exceeded is realistic here: base64 images are large. Dropping
         the cache is harmless, the site just falls back to a fetch. */
      try { window.localStorage.removeItem(KEY); } catch (ignored) { }
      return false;
    }
  };

  JTS.readCache = function () {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) { return null; }
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.data || !parsed.savedAt) { return null; }
      if (Date.now() - parsed.savedAt > MAX_AGE_MS) { return null; }
      return parsed.data;
    } catch (err) {
      return null;
    }
  };

  var cached = JTS.readCache();
  if (cached) {
    JTS.adopt(cached, "cache");
  }

  /* ----------------------------------------------------------------
     Starting the background sync

     content-sync.js is an ES module, and a browser refuses to load one
     over file:// - it would log a CORS error on every page opened from
     disk, which is how these pages are usually checked. So it is injected
     from here, only when the page is actually being served, and only once
     everything else has finished loading: the sync redraws the page and
     updates Swiper, both of which need main.js to have run first.
     ---------------------------------------------------------------- */

  var served = location.protocol === "http:" || location.protocol === "https:";
  if (!served) {
    JTS.syncSkipped = "file://";
    return;
  }

  window.addEventListener("load", function () {
    var tag = document.createElement("script");
    tag.type = "module";
    tag.src = "assets/js/content-sync.js";
    document.body.appendChild(tag);
  });

}(window));
