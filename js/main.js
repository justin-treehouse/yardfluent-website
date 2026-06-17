/* Yard Fluent — main.js
   The only essential JS: mobile nav toggle + footer year.
   Kept tiny and dependency-free. */
(function () {
  "use strict";

  /* --- Mobile navigation toggle --- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    var closeNav = function () {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    /* Close on Escape and return focus to the toggle */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    /* Close when a nav link is followed */
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    /* Reset state if resized up to desktop */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* --- Auto-update footer year --- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
