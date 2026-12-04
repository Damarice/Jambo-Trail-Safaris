/* ==========================================================================
   Build settings
   ==========================================================================

   One flag, read by the admin panel.

   DEV gates the tools that are useful while building the site and dangerous
   once it is live — at the moment that is the dashboard's "Seed Firestore"
   panel, which can overwrite every record the office has edited with the
   content bundled in data.js.

   Leave this `false` in anything you upload. Set it to `true` only on a
   local copy, and set it back before deploying again.

   Seeding a fresh project does not need this flag: tools/seed-firestore.mjs
   does the same job from the command line and never ships to the server.
   ========================================================================== */

export const DEV = false;

/* Handy in the console when something looks like it came from the wrong
   place: JTS.origin says whether the page drew from Firestore, the cache or
   the bundled copy. */
export const BUILD = {
  dev: DEV,
  seededFrom: "assets/js/data.js"
};
