/* ==========================================================================
   Firebase
   ==========================================================================

   The site has no build step, so the SDK is loaded from Google's CDN as ES
   modules rather than imported from node_modules. Everything else matches
   the console's generated snippet.

   Analytics is initialised only over http(s): it fails on a file:// page,
   and opening the pages directly from disk is how this site is usually
   checked.
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBONykPC0BxiCyNxvpENafaoUum-NxfMlQ",
  authDomain: "jambo-trail-safaris.firebaseapp.com",
  projectId: "jambo-trail-safaris",
  storageBucket: "jambo-trail-safaris.firebasestorage.app",
  messagingSenderId: "995257752359",
  appId: "1:995257752359:web:2ee80cc74ef7f74074a702",
  measurementId: "G-RSQ5EKC33J"
};

const app = initializeApp(firebaseConfig);

if (location.protocol === "http:" || location.protocol === "https:") {
  isSupported()
    .then((ok) => { if (ok) { getAnalytics(app); } })
    .catch(() => { /* analytics is optional; never block the page for it */ });
}

export { firebaseConfig };
export default app;
