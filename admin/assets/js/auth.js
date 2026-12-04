/* ==========================================================================
   Admin authentication
   ==========================================================================

   Email and password only. The workspace allows four methods - phone OTP,
   Google, email + password and Apple - and an admin panel with a handful of
   staff accounts has no use for the other three. Accounts are created in the
   Firebase console; there is deliberately no sign-up screen.
   ========================================================================== */

import app from "../../../assets/js/config/firebase-config.js";
import {
  initializeAuth, signInWithEmailAndPassword, signOut,
  onAuthStateChanged, sendPasswordResetEmail,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

/* initializeAuth rather than getAuth, deliberately.
 *
 * getAuth() installs the popup/redirect resolver, which loads a helper
 * iframe from https://<authDomain>/__/auth/iframe before it will report the
 * sign-in state. That is machinery for Google and Apple sign-in, which this
 * panel does not offer - and when the iframe is slow or blocked, which is
 * common behind a proxy or in an embedded browser, onAuthStateChanged never
 * fires at all and every admin page sits on a spinner.
 *
 * Naming the persistence and leaving popupRedirectResolver out skips the
 * iframe entirely: auth state resolves from local storage immediately.
 * Restore the resolver only if a provider that needs a popup is added.
 */
export const auth = initializeAuth(app, {
  persistence: browserLocalPersistence
});

export function signIn(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function signOutNow() {
  return signOut(auth);
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}

/* Raised when Firebase Auth never settles. The usual cause is that the
   project has no Authentication configuration at all, which the SDK does not
   report through the error callback - it simply never calls back, and an
   admin page would sit on a spinner for ever. */
export class AuthUnavailable extends Error {
  constructor(message) { super(message); this.name = "AuthUnavailable"; }
}

const SETUP_HINT =
  "Firebase Authentication is not switched on for this project. In the " +
  "Firebase console open Authentication, press Get started, and enable the " +
  "Email/Password provider. Then add an account for each person who should " +
  "be able to edit the site.";

/* Resolves once Firebase has decided whether there is a session, rather than
   on the first (always null) callback. Rejects rather than hanging if the
   SDK never answers. */
export function currentUser(timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    let settled = false;

    const timer = setTimeout(() => {
      if (settled) { return; }
      settled = true;
      reject(new AuthUnavailable(SETUP_HINT));
    }, timeoutMs);

    const finish = (fn, value) => {
      if (settled) { return; }
      settled = true;
      clearTimeout(timer);
      try { stop(); } catch (ignored) { /* already detached */ }
      fn(value);
    };

    const stop = onAuthStateChanged(
      auth,
      (user) => finish(resolve, user),
      (error) => finish(reject, error)
    );
  });
}

/* A last-resort message, rendered without importing ui.js - that module
   imports this one, and a cycle here would be loaded before either side is
   ready. Plain DOM, no dependencies. */
function renderBlocked(message) {
  document.body.className = "jts-signin";
  document.body.innerHTML =
    '<div class="jts-signin__box">' +
    '<h1 style="font-size:19px;margin-bottom:10px">Cannot sign in yet</h1>' +
    '<p style="font-size:14.5px;margin:0 0 16px">' + escapeHtml(message) + "</p>" +
    '<a class="jts-btn jts-btn--ghost" style="width:100%" href="../index.html">' +
    "Back to the website</a></div>";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

/* Every admin page except the sign-in screen calls this first. Returns the
   user; otherwise redirects or explains, and never resolves. */
export async function requireUser() {
  let user;
  try {
    user = await currentUser();
  } catch (error) {
    renderBlocked(error instanceof AuthUnavailable ? error.message : authMessage(error));
    return new Promise(() => { });
  }

  if (!user) {
    const back = encodeURIComponent(location.pathname.split("/").pop() + location.search);
    location.replace("index.html?next=" + back);
    return new Promise(() => { });
  }

  return user;
}

/* Turns Firebase's error codes into something an office manager can act on. */
export function authMessage(error) {
  const code = (error && error.code) || "";
  switch (code) {
    case "auth/invalid-email":
      return "That does not look like an email address.";
    case "auth/user-disabled":
      return "That account has been disabled.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Wrong email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes, or reset the password.";
    case "auth/network-request-failed":
      return "No connection. Check the network and try again.";
    case "auth/operation-not-allowed":
      return "Email and password sign-in is switched off for this Firebase " +
        "project. Enable it under Authentication, Sign-in method.";
    case "auth/configuration-not-found":
      return SETUP_HINT;
    case "auth/unauthorized-domain":
      return "Firebase does not recognise " + location.hostname + ". Add it " +
        "under Authentication, Settings, Authorized domains in the Firebase " +
        "console — sign-in is refused from any domain not on that list.";
    default:
      return (error && error.message) || "Could not sign in.";
  }
}
