/* ==========================================================================
   Admin UI helpers
   ==========================================================================

   The shell, the four states every data view owes the reader, toasts and a
   confirm dialog. Kept in one place so that no page hand-rolls its own
   "nothing here yet" message.
   ========================================================================== */

import { signOutNow } from "./auth.js";

export const COLLECTION_LABELS = {
  destinations: "Destinations",
  packages: "Packages",
  posts: "Journal",
  services: "Services",
  activities: "Activities",
  faqs: "FAQs",
  team: "Team",
  advantages: "Advantages"
};

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value === null || value === undefined || value === false) { return; }
    if (key === "class") { node.className = value; }
    else if (key === "html") { node.innerHTML = value; }
    else if (key === "text") { node.textContent = value; }
    else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else { node.setAttribute(key, value === true ? "" : value); }
  });
  children.flat().forEach((child) => {
    if (child === null || child === undefined || child === false) { return; }
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  });
  return node;
}

export function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* ------------------------------------------------------------------
   Shell
   ------------------------------------------------------------------ */

export function buildShell({ page, title, subtitle, user, counts = {} }) {
  const nav = el("nav", { class: "jts-nav" },
    el("a", {
      href: "dashboard.html",
      "aria-current": page === "dashboard" ? "page" : null
    }, "Dashboard"),
    el("span", { class: "jts-nav__label" }, "Content"),
    ...Object.keys(COLLECTION_LABELS).map((name) => el("a", {
      href: "collection.html?c=" + name,
      "aria-current": page === name ? "page" : null
    },
      COLLECTION_LABELS[name],
      typeof counts[name] === "number"
        ? el("span", { class: "count" }, String(counts[name]))
        : null
    )),
    el("span", { class: "jts-nav__label" }, "Site"),
    el("a", {
      href: "settings.html",
      "aria-current": page === "settings" ? "page" : null
    }, "Company profile"),
    el("a", { href: "../index.html", target: "_blank", rel: "noopener" }, "View the site ↗")
  );

  const sidebar = el("aside", { class: "jts-sidebar", id: "jts-sidebar" },
    el("div", { class: "jts-sidebar__brand" },
      el("img", { src: "../assets/img/logo-light.png", alt: "Jambo Trail Safaris" })),
    nav,
    el("div", { class: "jts-sidebar__foot" },
      el("span", { class: "who" }, (user && user.email) || ""),
      el("button", {
        class: "jts-btn jts-btn--ghost jts-btn--small",
        type: "button",
        onClick: async () => { await signOutNow(); location.replace("index.html"); }
      }, "Sign out"))
  );

  const burger = el("button", {
    class: "jts-burger", type: "button", "aria-label": "Menu",
    onClick: () => document.body.classList.toggle("jts-nav-open")
  }, "☰");

  const topbar = el("header", { class: "jts-topbar" },
    burger,
    el("div", { class: "jts-topbar__title" },
      el("h1", {}, title),
      subtitle ? el("p", {}, subtitle) : null));

  const content = el("div", { class: "jts-content", id: "jts-content" });
  const main = el("div", { class: "jts-main" }, topbar, content);

  document.body.classList.add("jts-admin");
  document.body.append(el("div", { class: "jts-shell" }, sidebar, main),
    el("div", { class: "jts-toasts", id: "jts-toasts" }));

  /* Tapping the dimmed backdrop closes the drawer on small screens. */
  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("jts-nav-open")) { return; }
    if (sidebar.contains(event.target) || burger.contains(event.target)) { return; }
    document.body.classList.remove("jts-nav-open");
  });

  return content;
}

/* ------------------------------------------------------------------
   States: loading, empty, error, content
   ------------------------------------------------------------------ */

export function showLoading(host, message = "Loading…") {
  host.replaceChildren(el("div", { class: "jts-card" },
    el("div", { class: "jts-state" },
      el("div", { class: "jts-spinner", role: "status", "aria-label": message }),
      el("p", {}, message))));
}

export function showError(host, error, retry) {
  const detail = (error && error.message) || String(error);
  const permission = /permission|insufficient/i.test(detail);

  host.replaceChildren(el("div", { class: "jts-card" },
    el("div", { class: "jts-state jts-state--error" },
      el("h3", {}, "That did not load"),
      el("p", {}, detail),
      permission
        ? el("p", {}, "Firestore refused the read. Check that firestore.rules " +
          "has been deployed and that this account is signed in.")
        : null,
      retry ? el("button", { class: "jts-btn", type: "button", onClick: retry }, "Try again") : null)));
}

export function showEmpty(host, { title, message, action }) {
  host.replaceChildren(el("div", { class: "jts-card" },
    el("div", { class: "jts-state" },
      el("h3", {}, title),
      el("p", {}, message),
      action || null)));
}

/* ------------------------------------------------------------------
   Toasts and confirm
   ------------------------------------------------------------------ */

export function toast(message, kind = "") {
  const host = document.getElementById("jts-toasts");
  if (!host) { return; }
  const node = el("div", {
    class: "jts-toast" + (kind ? " jts-toast--" + kind : ""),
    role: "status"
  }, message);
  host.appendChild(node);
  setTimeout(() => node.remove(), kind === "error" ? 7000 : 3800);
}

/* A deliberate two-step for deletes: the name has to be right, because
   there is no undo and no Storage bucket holding a copy of the image. */
export function confirmDelete(label) {
  return window.confirm(
    `Delete "${label}"?\n\n` +
    "This removes the record from Firestore for good, including its image. " +
    "There is no undo.\n\nPress OK to delete."
  );
}

export function formatBytes(bytes) {
  if (bytes < 1024) { return bytes + " B"; }
  if (bytes < 1024 * 1024) { return (bytes / 1024).toFixed(0) + " KB"; }
  return (bytes / 1024 / 1024).toFixed(2) + " MB";
}

export function qs(name) {
  return new URLSearchParams(location.search).get(name);
}
