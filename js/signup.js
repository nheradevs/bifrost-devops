/* Spanish pages are static too (generated under /es/ by tools/build-es.mjs), so
   the language comes from <html lang> and this script only handles page
   behaviour: the mobile menu, the reveal animation and what this page needs. */

(function () {
  "use strict";

  var root = document.documentElement;
  /* Each language is its own static page, so the language is in <html lang>. */
  var lang = root.lang === "es" ? "es" : "en";
  var panel = document.getElementById("top-panel");
  var burger = document.getElementById("burger");
  var header = document.querySelector(".site-header");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function menuOpen() { return !!panel && panel.classList.contains("is-open"); }

  function setMenu(open) {
    if (!panel || !burger) return;
    panel.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open
      ? (lang === "es" ? "Cerrar menú" : "Close menu")
      : (lang === "es" ? "Abrir menú" : "Open menu"));
  }

  /* --- the Access / Enlist switch: marks the panel you are using and
         scrolls to it; both panels stay visible either way --- */
  var switches = document.querySelectorAll("[data-auth-switch]");
  var authPanels = document.querySelectorAll("[data-auth-panel]");

  function markPanel(id) {
    for (var p = 0; p < authPanels.length; p++) {
      authPanels[p].classList.toggle("is-current", authPanels[p].id === id);
    }
    for (var s = 0; s < switches.length; s++) {
      var target = (switches[s].getAttribute("href") || "").replace("#", "");
      if (target === id) switches[s].setAttribute("aria-current", "true");
      else switches[s].removeAttribute("aria-current");
    }
  }

  for (var s = 0; s < switches.length; s++) {
    switches[s].addEventListener("click", function () {
      markPanel((this.getAttribute("href") || "").replace("#", ""));
    });
  }

  /* --- mobile menu --- */
  if (burger && panel) {
    burger.addEventListener("click", function () { setMenu(!menuOpen()); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen()) { setMenu(false); burger.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (menuOpen() && !header.contains(e.target)) setMenu(false);
    });
    var links = document.querySelectorAll("#primary-menu a");
    for (var l = 0; l < links.length; l++) {
      links[l].addEventListener("click", function () { if (menuOpen()) setMenu(false); });
    }
    var wide = window.matchMedia("(min-width: 1041px)");
    function closeOnDesktop(ev) { if ((ev.matches || wide.matches) && menuOpen()) setMenu(false); }
    if (wide.addEventListener) wide.addEventListener("change", closeOnDesktop);
    else if (wide.addListener) wide.addListener(closeOnDesktop);
  }

  /* --- text appears as you scroll; nothing else moves --- */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    for (var r = 0; r < items.length; r++) items[r].classList.add("in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var e = 0; e < entries.length; e++) {
        if (!entries[e].isIntersecting) continue;
        var el = entries[e].target;
        var group = el.parentNode ? el.parentNode.querySelectorAll(".reveal") : [el];
        var idx = Array.prototype.indexOf.call(group, el);
        el.style.transitionDelay = Math.min(idx, 4) * 80 + "ms";
        el.classList.add("in");
        io.unobserve(el);
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: .14 });
    for (var k = 0; k < items.length; k++) io.observe(items[k]);
  }
})();
