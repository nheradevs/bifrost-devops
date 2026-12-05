/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. The honeypot
   sentence, the Write-up label, the post placeholders and the © line have
   no Spanish string in the live dictionary and stay English, exactly as
   they do on the live page. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.reference-illustration-an-incident-timeline-": "Ilustración de referencia: una línea de tiempo del incidente con el momento en que se rompió marcado",
    "t.reference-illustration-an-alert-waveform-set": "Ilustración de referencia: la onda de una alerta volviendo a la normalidad",
    "t.reference-illustration-log-lines-with-the-fa": "Ilustración de referencia: líneas de log con la que falló destacada",
    "t.reference-illustration-a-cluster-of-nodes-co": "Ilustración de referencia: un clúster de nodos volviendo uno por uno",
    "t.reference-illustration-a-segmented-barrier-k": "Ilustración de referencia: una barrera segmentada que separa dos lados",
    "t.reference-illustration-three-contributors-li": "Ilustración de referencia: tres colaboradores enlazados a una nota compartida",
    "t.reference-illustration-one-cause-branching-i": "Ilustración de referencia: una causa que se ramifica en tres consecuencias",
    "t.write-up": "Análisis",
    "t.don-t-fill-this-out-if-you-re-human": "No completes esto si eres humano:",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "br.h1a": "Qué pasó, cómo pasó",
    "br.h1b": "y qué hacer al respecto.",
    "br.lead": "Postmortems, análisis de incidentes y novedades de la plataforma. Sin clickbait y sin listas de \"las 10 herramientas que debes conocer en 2026\".",
    "br.featured": "Destacado",
    "br.cat.incident": "Análisis de incidentes",
    "br.cat.labs": "Laboratorios nuevos",
    "br.cat.community": "Comunidad",
    "br.min": "min de lectura",
    "br.posts.title": "Lo más reciente",
    "br.write.l1": "¿Resolviste algo difícil?",
    "br.write.l2": "Cuéntalo.",
    "br.write.p1": "Publicamos postmortems de la comunidad sobre labs y game days. Si sabes explicarlo con claridad, otras personas pueden aprender de ello, y los reclutadores pueden leerlo.",
    "br.write.p2": "Revisamos que cada envío sea correcto. No publicamos soluciones de eventos activos ni nada que ataque sistemas reales sin permiso.",
    "br.write.cta": "Enviar un postmortem",
    "br.nl.title": "El briefing semanal",
    "br.nl.p": "Labs nuevos, los mejores postmortems y un incidente que vale la pena entender. Una vez por semana, sin spam.",
    "br.demo": "Sitio de demostración: este formulario no envía datos.",
    "br.nl.label": "Correo electrónico",
    "br.nl.placeholder": "tu@empresa.com",
    "br.nl.submit": "Suscribirme",
    "br.nl.privacy": "Solo usamos tu correo para enviarte el briefing. Lee nuestra",
    "br.nl.privacyLink": "política de privacidad",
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
    "page_title": "Briefing - Bifrost DevOps",
    "meta_desc": "Cybersecurity write-ups, incident analysis and platform news from Bifrost DevOps. No clickbait.",
    "es_page_title": "Briefing | Bifrost",
    "es_meta_desc": "Postmortems de DevOps, análisis de incidentes de plataforma y novedades de Bifrost. Sin clickbait."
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

  /* the only attribute that carries a translatable string here is the
     newsletter placeholder; textContent is untouched by that loop */
  var holds = document.querySelectorAll("[data-i18n-placeholder]");
  for (var h = 0; h < holds.length; h++) holds[h].setAttribute("data-en-placeholder", holds[h].getAttribute("placeholder") || "");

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

    var ph = document.querySelectorAll("[data-i18n-placeholder]");
    for (var q = 0; q < ph.length; q++) {
      var key = ph[q].getAttribute("data-i18n-placeholder");
      if (dict && Object.prototype.hasOwnProperty.call(dict, key)) ph[q].setAttribute("placeholder", dict[key]);
      else if (!dict) ph[q].setAttribute("placeholder", ph[q].getAttribute("data-en-placeholder"));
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
  var form = document.getElementById("newsletter-form");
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
