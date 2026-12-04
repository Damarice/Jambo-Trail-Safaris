/* ==========================================================================
   Content sync
   ==========================================================================

   Runs after the page has been drawn. Fetches the live content from
   Firestore, caches it for the next visit, and redraws only if what came
   back differs from what is already on screen - so the usual case is a
   network round trip and nothing else.

   A redraw replaces the cards inside Swiper's wrapper, which Swiper does not
   notice on its own, so every slider on the page is updated afterwards.
   ========================================================================== */

import { loadContent } from "./firebase/store.js";

const JTS = window.JTS;

/* Swiper keeps its instance on the element. Replacing slides underneath it
   leaves the wrong slide count and dead navigation until it is told. */
function refreshSliders() {
  document.querySelectorAll(".swiper").forEach((el) => {
    const swiper = el.swiper;
    if (!swiper || swiper.destroyed) { return; }
    try {
      swiper.update();
      if (swiper.params.loop) { swiper.loopDestroy(); swiper.loopCreate(); }
      swiper.slideTo(0, 0);
    } catch (err) {
      /* A slider that will not update is not worth breaking the page for. */
    }
  });
}

/* Bootstrap wires the accordions up on load; rendered FAQ items carry the
   same data attributes, so they work without re-initialising. Only the
   sliders need a nudge. */
function redraw() {
  JTS.render(document);
  refreshSliders();
}

async function sync() {
  if (!JTS || !JTS.adopt) { return; }

  /* Signed before deriving, so this compares stored fields with stored
     fields rather than reporting a change on every load. */
  const before = JTS.currentSignature;

  let live;
  try {
    live = await loadContent();
  } catch (err) {
    /* Offline, blocked, or rules refusing the read. The page is already
       drawn from the cache or the bundled content, so there is nothing to
       tell the visitor - this is only useful when debugging. */
    console.warn("[JTS] content sync failed, showing", JTS.origin, "content:", err.message);
    return;
  }

  /* An empty project - nothing seeded yet. Keep the bundled content. */
  if (!live) {
    console.info("[JTS] Firestore has no content yet; showing bundled content.");
    return;
  }

  JTS.writeCache(live);

  if (JTS.signature(live) === before) {
    JTS.origin = "firestore";
    return;
  }

  JTS.adopt(live, "firestore");
  redraw();
}

sync();
