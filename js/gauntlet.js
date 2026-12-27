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

  /* --- pillar filter: the only working control on the catalogue --- */
  var chips = document.querySelectorAll(".chip");
  var pillars = document.querySelectorAll(".cards .card");
  function filter(side) {
    for (var c = 0; c < chips.length; c++) {
      chips[c].setAttribute("aria-pressed", chips[c].getAttribute("data-filter") === side ? "true" : "false");
    }
    for (var p = 0; p < pillars.length; p++) {
      var match = side === "all" || pillars[p].getAttribute("data-side") === side;
      pillars[p].hidden = !match;
    }
  }
  for (var f = 0; f < chips.length; f++) {
    chips[f].addEventListener("click", function () { filter(this.getAttribute("data-filter")); });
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
