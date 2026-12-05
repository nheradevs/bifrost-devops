/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. The index entries
   carry the same keys as the section headings, so the contents list says the
   same thing as the headings below it in either language. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.draft": "Borrador",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "doc.toc": "En esta página",
    "doc.updated": "Última actualización:",
    "doc.draft.label": "Borrador",
    "dis.h1": "¿Encontraste una vulnerabilidad? Bien. Avísanos antes que a nadie.",
    "dis.lead": "Enseñamos ingeniería, así que más nos vale practicar la seguridad. Esta política explica cómo reportar una vulnerabilidad y qué puedes esperar de nosotros.",
    "doc.draft": "Este es un borrador. Algunas secciones aún están pendientes.",
    "dis.scope.h": "Alcance",
    "dis.scope.0": "Dentro del alcance:",
    "dis.scope.1.0": "El sitio y la plataforma en [DOMAIN] y sus subdominios.",
    "dis.scope.1.1": "Las API de la plataforma.",
    "dis.scope.1.2": "El repositorio de código abierto.",
    "dis.scope.2": "Fuera del alcance:",
    "dis.scope.3.0": "Los objetivos de laboratorios y eventos. Están rotos a propósito. La excepción: si logras escapar del aislamiento de un laboratorio, queremos saberlo sin falta.",
    "dis.scope.3.1": "Ataques de denegación de servicio.",
    "dis.scope.3.2": "Ingeniería social o phishing contra nuestro equipo o usuarios.",
    "dis.scope.3.3": "Servicios de terceros que usamos, como nuestro proveedor de hosting.",
    "dis.scope.3.4": "Reportes de escáneres automáticos sin un impacto demostrado.",
    "dis.report.h": "Cómo reportar",
    "dis.report.0": "Escribe a security@[DOMAIN] e incluye:",
    "dis.report.1.0": "Una descripción de la vulnerabilidad.",
    "dis.report.1.1": "Los pasos para reproducirla.",
    "dis.report.1.2": "El impacto que pudiste demostrar.",
    "dis.report.1.3": "Cómo podemos contactarte.",
    "dis.report.2": "[Clave PGP: por publicar]",
    "dis.report.3": "Mientras investigas, no accedas ni modifiques datos de otros usuarios más allá de lo necesario para demostrar el problema, y no lo hagas público hasta que lo hayamos corregido.",
    "dis.commitments.h": "A qué nos comprometemos",
    "dis.commitments.0.0": "Confirmar que recibimos tu reporte en un plazo de [N] días hábiles.",
    "dis.commitments.0.1": "Enviarte una evaluación inicial en un plazo de [N] días hábiles.",
    "dis.commitments.0.2": "Mantenerte al tanto hasta que esté corregido.",
    "dis.commitments.0.3": "Darte crédito públicamente, si así lo quieres.",
    "dis.safe-harbor.h": "Protección legal (safe harbor)",
    "dis.safe-harbor.0": "Si actúas de buena fe y sigues esta política, consideraremos tu investigación como autorizada y no tomaremos acciones legales en tu contra.",
    "dis.safe-harbor.1": "[Pendiente de revisión legal]",
    "dis.recognition.h": "Reconocimiento",
    "dis.recognition.0": "Por ahora no tenemos un programa de recompensas pagadas. Quienes reporten problemas válidos aparecerán en nuestro salón de la fama, con su permiso.",
    "dis.recognition.1": "[Salón de la fama: próximamente]",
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
    "page_title": "Vulnerability Disclosure - Bifrost DevOps",
    "meta_desc": "We teach DevSecOps, so we had better practice security. This policy explains how to report a vulnerability and what you can expect from us.",
    "es_page_title": "Divulgación de vulnerabilidades | Bifrost",
    "es_meta_desc": "Enseñamos ingeniería, así que más nos vale practicar la seguridad. Esta política explica cómo reportar una vulnerabilidad y qué puedes esperar de nosotros."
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

  /* --- the index follows the reading position --- */
  var toc = document.querySelector(".doc-toc");
  var tocLinks = toc ? toc.querySelectorAll("a") : null;
  var sections = [];
  if (tocLinks) {
    for (var t = 0; t < tocLinks.length; t++) {
      var target = document.getElementById(tocLinks[t].getAttribute("href").slice(1));
      if (target) sections.push({ link: tocLinks[t], el: target });
    }
  }

  function markToc() {
    if (!sections.length) return;
    var line = 140;
    var active = null;
    for (var s = 0; s < sections.length; s++) {
      if (sections[s].el.getBoundingClientRect().top <= line) active = sections[s].link;
    }
    for (var m = 0; m < sections.length; m++) {
      if (sections[m].link === active) sections[m].link.setAttribute("aria-current", "true");
      else sections[m].link.removeAttribute("aria-current");
    }
  }

  if (sections.length) {
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      (window.requestAnimationFrame || function (f) { f(); })(function () {
        markToc();
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    markToc();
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
