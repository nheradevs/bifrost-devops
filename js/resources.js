/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. Nav section names
   are brand names and stay in English. The reference titles and their
   descriptions, the subscribe link and the headline carry no key in the
   live dictionary, so they stay as written in both languages. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.where-to-look": "Dónde buscar",
    "t.when-nobody-tells-you": "cuando nadie te lo dice.",
    "t.the-twelve-factor-app": "The Twelve-Factor App",
    "t.google-sre-books": "Libros de Google SRE",
    "t.cncf-projects": "Proyectos de la CNCF",
    "t.open-containers-initiative": "Open Containers Initiative",
    "t.play-with-docker": "Play with Docker",
    "t.public-postmortems": "Postmortems públicos",
    "t.atlassian-postmortem-guides": "Guías de postmortem de Atlassian",
    "t.cloud-docs": "Documentación del cloud",
    "t.end-of-life-calendar": "Calendario de fin de vida",
    "t.the-twelve-rules-for-building-apps-that-surv": "Las doce reglas para construir aplicaciones que sobreviven a producción. El punto de partida para cualquiera.",
    "t.free-and-complete-monitoring-slos-on-call-an": "Gratis y completo: monitoreo, SLOs, guardias y cómo no quemar a tu equipo.",
    "t.the-cloud-native-ecosystem-kubernetes-promet": "El ecosistema cloud native: Kubernetes, Prometheus y todo lo que tu stack probablemente ya usa.",
    "t.the-open-standard-for-container-images-and-r": "El estándar abierto para imágenes y runtimes de contenedores. Lo que “corre en cualquier lado” significa de verdad.",
    "t.a-scratch-playground-for-containers-good-for": "Un entorno de pruebas para contenedores. Bueno para calentar antes de nuestros laboratorios.",
    "t.a-huge-collection-of-outages-and-incidents-d": "Una colección enorme de caídas e incidentes, documentados por quienes los vivieron.",
    "t.templates-and-guides-for-writing-postmortems": "Plantillas y guías para escribir postmortems. Leer cómo fallaron otros es la forma más barata de aprender.",
    "t.your-cloud-provider-s-official-docs-long-som": "La documentación oficial de tu proveedor de cloud. Larga, a veces confusa, pero la fuente de la verdad.",
    "t.changelogs-and-release-notes-for-your-tools-": "Changelogs y notas de versión de tus herramientas. Lo que rompe un despliegue rara vez es un misterio: está escrito.",
    "t.subscribe-to-the-briefing": "Suscríbete al briefing",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "rs.lead": "La mitad de este trabajo es saber dónde buscar. Estas son las referencias que usamos todos los días.",
    "rs.owasp.title": "Fundamentos de la industria",
    "rs.owasp.sub": "Gratuitos, hechos por la comunidad y usados en toda la industria.",
    "rs.ref.title": "Referencias que vas a tener siempre abiertas",
    "rs.own.title": "Nuestras guías rápidas",
    "rs.own.empty": "Próximamente.",
    "rs.own.p": "Guías cortas escritas a partir de nuestros laboratorios: checklists de triage, notas de rollback y más.",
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
    "page_title": "Resources - Bifrost DevOps",
    "meta_desc": "The references Bifrost DevOps uses every day: industry foundations, postmortems, cloud docs and our own cheat sheets.",
    "es_page_title": "Recursos | Bifrost",
    "es_meta_desc": "Las referencias que usamos todos los días: fundamentos de la industria, postmortems, documentación y nuestras guías rápidas."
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

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var ariaN = 0; ariaN < ariaNodes.length; ariaN++) {
      var ariaKey = ariaNodes[ariaN].getAttribute("data-i18n-aria-label");
      var ariaVal = dict && Object.prototype.hasOwnProperty.call(dict, ariaKey) ? dict[ariaKey] : null;
      if (ariaVal) ariaNodes[ariaN].setAttribute("aria-label", ariaVal);
      else if (!dict && ariaNodes[ariaN].getAttribute("data-aria-en")) ariaNodes[ariaN].setAttribute("aria-label", ariaNodes[ariaN].getAttribute("data-aria-en"));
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
