/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. Nav section names
   are brand names and stay in English. The headline, the team slots, the
   six contribution items and the repository button carry no key in the
   live dictionary, so they stay as written in both languages. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.we-got-tired-of-the-bubble": "Nos cansamos de la burbuja.",
    "t.so-we-built-the-opposite": "Así que construimos lo contrario.",
    "t.design-a-lab": "Diseña un laboratorio",
    "t.write-code": "Escribe código",
    "t.translate": "Traduce",
    "t.publish-write-ups": "Publica análisis",
    "t.report-bugs": "Reporta errores",
    "t.spread-the-word": "Corre la voz",
    "t.turn-an-incident-you-lived-anonymized-into-a": "Convierte un incidente que viviste (anonimizado) en un escenario para que otros entrenen.",
    "t.the-platform-is-open-source-issues-labeled-f": "La plataforma es de código abierto. Los issues marcados para quienes contribuyen por primera vez son un buen punto de partida.",
    "t.the-site-is-in-english-and-spanish-help-us-r": "El sitio está en inglés y español. Ayúdanos a llegar a más gente en su propio idioma.",
    "t.explain-how-you-solved-a-lab-or-a-game-day-t": "Explica cómo resolviste un laboratorio o un game day. Los mejores se publican en Briefing.",
    "t.platform-bugs-go-to-github-security-vulnerab": "Los errores de la plataforma van a GitHub. Las vulnerabilidades de seguridad pasan por la política de divulgación.",
    "t.tell-the-people-who-are-bored-of-clean-labs-": "Cuéntaselo a quien se aburrió de los laboratorios limpios. Te lo agradecerá después. Probablemente.",
    "t.view-the-repository": "Ver el repositorio",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "ab.why.title": "Por qué existe",
    "ab.why.p1": "La mayor parte del entrenamiento DevOps ocurre en escenarios perfectos: un entorno limpio, un único camino previsto y una pista cuando te atascas.",
    "ab.why.p2": "El trabajo real es desordenado. Los logs están incompletos, las alertas mienten, la documentación está desactualizada y nadie te dice dónde buscar.",
    "ab.why.p3": "Bifrost entrena exactamente eso. No es cómodo, y no se supone que lo sea.",
    "ab.team.title": "El equipo",
    "ab.team.sub": "Personas que han pasado noches reales en incidentes reales.",
    "ab.contrib.title": "Cómo contribuir",
    "ab.contrib.sub": "No necesitas ser senior para ayudar. Necesitas estar dispuesto a hacer el trabajo.",
    "final.text": "¿Terminaste de leer?",
    "f.company": "Empresa",
    "f.about": "Nosotros",
    "f.blog": "Blog",
    "f.contact": "Contacto",
    "f.platform": "Plataforma",
    "f.labs": "Laboratorios",
    "f.paths": "Rutas de aprendizaje",
    "f.resources": "Recursos",
    "f.legal": "Legal",
    "f.privacy": "Política de privacidad",
    "f.terms": "Términos del servicio",
    "f.cookies": "Política de cookies",
    "f.whitepaper": "Whitepaper de seguridad",
    "f.disclosure": "Divulgación de vulnerabilidades",
    "f.rights": "Todos los derechos reservados.",
    "f.credit1": "Sitio hecho por Karen Gil",
    "f.credit2": "Parte de mi portafolio",
    "f.demo": "Página de demostración para portafolio. Ningún dato es recogido ni enviado.",
    "page_title": "About - Bifrost DevOps",
    "meta_desc": "Why Bifrost DevOps exists, who builds it, and how to contribute: labs, code, translations and write-ups.",
    "es_page_title": "Nosotros | Bifrost",
    "es_meta_desc": "Por qué existe Bifrost DevOps, quién lo construye y cómo contribuir: laboratorios, código, traducciones y guías."
  }
};

(function () {
  "use strict";

  var root = document.documentElement;
  /* The visitor's language choice must survive navigation, so read it before
     anything renders. Private mode or blocked storage falls back to English. */
  var lang = (function () {
    try {
      return window.localStorage.getItem("bm-lang") === "es" ? "es" : "en";
    } catch (e) {
      return "en";
    }
  })();
  var toggle = document.getElementById("lang-toggle");
  var panel = document.getElementById("top-panel");
  var burger = document.getElementById("burger");
  var header = document.querySelector(".site-header");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* keep the English source text so switching back never needs a second table */
  var nodes = document.querySelectorAll("[data-i18n]");
  var ariaBootNodes = document.querySelectorAll("[data-i18n-aria-label]");
  for (var ariaBootN = 0; ariaBootN < ariaBootNodes.length; ariaBootN++) {
    ariaBootNodes[ariaBootN].setAttribute("data-aria-en", ariaBootNodes[ariaBootN].getAttribute("aria-label") || "");
  }
  for (var i = 0; i < nodes.length; i++) nodes[i].setAttribute("data-en", nodes[i].textContent);

  function menuOpen() { return !!panel && panel.classList.contains("is-open"); }

  function setMenu(open) {
    if (!panel || !burger) return;
    panel.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    var d = BM_I18N.es;
    burger.setAttribute("aria-label", open
      ? (lang === "es" ? d["nav.close"] : "Close menu")
      : (lang === "es" ? d["nav.open"] : "Open menu"));
  }

  function apply(next) {
    var dict = next === "es" ? BM_I18N.es : null;
    var list = document.querySelectorAll("[data-i18n]");
    for (var n = 0; n < list.length; n++) {
      var el = list[n];
      var k = el.getAttribute("data-i18n");
      if (dict && Object.prototype.hasOwnProperty.call(dict, k)) el.textContent = dict[k];
      else if (!dict) el.textContent = el.getAttribute("data-en");
    }

    /* the illustrations are inline SVG, so their description lives in
       aria-label rather than in an alt attribute */
    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var ariaN = 0; ariaN < ariaNodes.length; ariaN++) {
      var ariaKey = ariaNodes[ariaN].getAttribute("data-i18n-aria-label");
      var ariaVal = dict && Object.prototype.hasOwnProperty.call(dict, ariaKey) ? dict[ariaKey] : null;
      if (ariaVal) ariaNodes[ariaN].setAttribute("aria-label", ariaVal);
      else if (!dict && ariaNodes[ariaN].getAttribute("data-aria-en")) ariaNodes[ariaN].setAttribute("aria-label", ariaNodes[ariaN].getAttribute("data-aria-en"));
    }

    var pics = document.querySelectorAll("[data-alt-" + next + "]");
    for (var p = 0; p < pics.length; p++) {
      var pic = pics[p];
      var label = pic.getAttribute("data-alt-" + next);
      if (pic.hasAttribute("alt")) pic.setAttribute("alt", label);
      else pic.setAttribute("aria-label", label);
    }

    var es = BM_I18N.es;
    document.title = next === "es" ? es.es_page_title : es.page_title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", next === "es" ? es.es_meta_desc : es.meta_desc);

    root.lang = next;
    lang = next;
    if (toggle) {
      toggle.textContent = next === "en" ? "ES" : "EN";
      toggle.setAttribute("aria-label", next === "en" ? "Cambiar idioma" : "Switch language");
    }
    setMenu(menuOpen());
  }

  if (toggle) toggle.addEventListener("click", function () {
    var next = lang === "en" ? "es" : "en";
    try { window.localStorage.setItem("bm-lang", next); } catch (e) { /* storage blocked: choice lasts this page only */ }
    apply(next);
  });

  /* the stored choice also applies to the page that just loaded */
  if (lang === "es") apply("es");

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
