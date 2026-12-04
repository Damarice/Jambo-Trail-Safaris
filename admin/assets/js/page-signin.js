/* Sign in. Email and password only; accounts are made in the Firebase
   console, so there is no sign-up form here on purpose. */

import { signIn, resetPassword, currentUser, authMessage } from "./auth.js";
import { el, qs } from "./ui.js";

const next = qs("next") || "dashboard.html";

/* Already signed in? Go straight through. A project with Authentication
   switched off never answers here, so say so rather than leaving the form
   looking usable. */
currentUser()
  .then((user) => { if (user) { location.replace(next); } })
  .catch((err) => {
    say(authMessage(err) || err.message, "error");
    submit.disabled = true;
  });

const notice = el("div", { style: "display:none" });
const email = el("input", { type: "email", id: "email", required: true, autocomplete: "username" });
const password = el("input", { type: "password", id: "password", required: true, autocomplete: "current-password" });
const submit = el("button", { class: "jts-btn", type: "submit", style: "width:100%" }, "Sign in");

function say(message, kind) {
  notice.className = "jts-note" + (kind ? " jts-note--" + kind : "");
  notice.textContent = message;
  notice.style.display = "";
}

const form = el("form", {
  onSubmit: async (event) => {
    event.preventDefault();
    notice.style.display = "none";
    submit.disabled = true;
    submit.textContent = "Signing in…";
    try {
      await signIn(email.value.trim(), password.value);
      location.replace(next);
    } catch (err) {
      say(authMessage(err), "error");
      submit.disabled = false;
      submit.textContent = "Sign in";
      password.select();
    }
  }
},
  notice,
  el("div", { class: "jts-field" }, el("label", { for: "email" }, "Email"), email),
  el("div", { class: "jts-field" }, el("label", { for: "password" }, "Password"), password),
  submit,
  el("p", { style: "margin:16px 0 0;font-size:13.5px;text-align:center" },
    el("a", {
      href: "#",
      onClick: async (event) => {
        event.preventDefault();
        const address = email.value.trim();
        if (!address) { say("Type your email address first, then press this again."); email.focus(); return; }
        try {
          await resetPassword(address);
          say("If that address has an account, a reset link is on its way.", "ok");
        } catch (err) {
          say(authMessage(err), "error");
        }
      }
    }, "Forgotten your password?")));

document.body.className = "jts-signin";
document.body.append(
  el("div", { class: "jts-signin__box" },
    el("img", { src: "../assets/img/logo.png", alt: "Jambo Trail Safaris" }),
    el("h1", { style: "text-align:center;font-size:19px;margin-bottom:18px" }, "Content admin"),
    form),
  el("div", { class: "jts-toasts", id: "jts-toasts" }));
