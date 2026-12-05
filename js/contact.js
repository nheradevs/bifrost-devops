/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. The honeypot
   sentence, the nav section names and the © line have no Spanish string
   in the live dictionary and stay English. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.don-t-fill-this-out-if-you-re-human": "No completes esto si eres humano:",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "ct.h1a": "Escríbenos.",
    "ct.h1b": "Te responde una persona.",
    "ct.lead": "Preguntas sobre la plataforma, novedades de precios, postmortems o prensa. Si eliges el canal correcto, te respondemos más rápido.",
    "ct.route.title": "Otras formas de contactarnos",
    "ct.r1.h": "Empresas y equipos",
    "ct.r1.p": "Entrenamiento DevOps para tu equipo, eventos privados o sesiones de caos controlado.",
    "ct.r1.a": "Ir al formulario de Operations",
    "ct.r2.h": "¿Encontraste una vulnerabilidad?",
    "ct.r2.p": "No uses este formulario. Los reportes de seguridad tienen su propio canal y sus propios tiempos de respuesta.",
    "ct.r2.a": "Leer la política de divulgación",
    "ct.r3.h": "¿Quieres contribuir?",
    "ct.r3.p": "Laboratorios, traducciones o código. Es un proyecto open source, así que las contribuciones son bienvenidas.",
    "ct.r3.a": "Cómo contribuir",
    "ct.form.title": "Todo lo demás",
    "ct.form.sub": "Normalmente respondemos en unos pocos días hábiles.",
    "ct.demo": "Sitio de demostración: este formulario no envía datos.",
    "ops.f.choose": "Elige una opción",
    "ops.f.name": "Nombre completo",
    "br.nl.label": "Correo electrónico",
    "ct.f.topic": "Tema",
    "ct.t.general": "Pregunta general",
    "ct.t.pricing": "Avísenme cuando haya precios",
    "ct.t.account": "Cuenta o facturación",
    "ct.t.writeup": "Enviar un postmortem",
    "ct.t.press": "Prensa",
    "ct.t.other": "Otro",
    "ct.f.msg": "Mensaje",
    "ct.f.msgHelp": "Si es un postmortem, incluye un enlace a tu borrador (GitHub, Google Docs, etc.). No incluyas contraseñas ni datos sensibles.",
    "ops.f.submit": "Enviar",
    "ops.f.privacy": "Solo usaremos esta información para responderte. Lee nuestra",
    "br.nl.privacyLink": "política de privacidad",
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
    "page_title": "Contact - Bifrost DevOps",
    "meta_desc": "Contact Bifrost DevOps: questions, pricing updates, write-ups and press. Companies and security reports have their own channels.",
    "es_page_title": "Contacto | Bifrost",
    "es_meta_desc": "Contacta a Bifrost: preguntas, novedades de precios, postmortems y prensa. Las empresas y los reportes de seguridad tienen sus propios canales."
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

  /* --- the form is a demo: nothing leaves the page --- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) { e.preventDefault(); });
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
