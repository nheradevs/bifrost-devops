/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. Menu section
   names are brand names and stay in English; the opening statement, the
   four mission steps and the "what makes it real" list carry no key in
   the live dictionary either, so they stay as written. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.production-does-not-come-with-instructions": "Producción no viene con instrucciones.",
    "t.neither-do-our-labs": "Nuestros laboratorios tampoco.",
    "t.investigation": "Investigación",
    "t.response": "Respuesta",
    "t.debrief": "Análisis posterior",
    "t.infrastructure-that-misbehaves-on-purpose": "Infraestructura que se porta mal a propósito",
    "t.noise-on-purpose": "Ruido a propósito",
    "t.time-pressure": "Presión de tiempo",
    "t.research-is-part-of-the-job": "Investigar es parte del trabajo",
    "t.both-sides-of-the-fight": "Ambos lados de la pelea",
    "t.mistakes-have-consequences": "Los errores tienen consecuencias",
    "t.you-get-what-a-real-engineer-gets-an-alert-a": "Recibes lo que recibe un ingeniero real: una alerta, un ticket vago y, si tienes suerte, un correo nervioso de gerencia.",
    "t.logs-metrics-and-inherited-configs-some-of-i": "Logs, métricas y configuraciones heredadas. Algo importa, la mayoría no. Averiguar qué es el trabajo.",
    "t.contain-fix-and-document-or-automate-scale-a": "Contén, arregla y documenta. O automatiza, escala y previene, según el caso. El reloj sigue corriendo de todas formas.",
    "t.a-breakdown-of-what-you-did-what-you-missed-": "Un desglose de lo que hiciste, lo que se te pasó y cómo lo habría abordado un senior. Aquí es donde el aprendizaje se queda.",
    "t.the-environments-fail-in-chains-like-product": "Los entornos fallan en cadena como en producción, y nunca tocan tu máquina ni internet.",
    "t.irrelevant-alerts-logs-that-say-nothing-and-": "Alertas irrelevantes, logs que no dicen nada y pistas falsas. Porque así se ve una cola de guardias real.",
    "t.incidents-escalate-while-you-work-you-learn-": "Los incidentes escalan mientras trabajas. Aprendes a priorizar, no solo a resolver.",
    "t.we-do-not-hand-you-the-answer-we-teach-you-w": "No te damos la respuesta. Te enseñamos dónde mirar: documentación, issues de código abierto y el código fuente real.",
    "t.build-and-operate-understanding-how-things-b": "Construir y operar. Entender cómo se rompen las cosas te hace mejor constructor, y viceversa.",
    "t.break-production-in-a-lab-and-you-ll-see-the": "Rompe producción en un laboratorio y verás el impacto. Mejor aquí que un lunes en el trabajo.",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "intel.lead": "Así funciona la plataforma, por qué es incómoda a propósito y qué te llevas cuando terminas.",
    "intel.cmp.title": "El problema de la burbuja",
    "intel.cmp.sub": "La mayoría de las plataformas están hechas para que te sientas bien. Producción no recibió ese aviso.",
    "intel.cmp.them": "Plataformas típicas",
    "intel.r1.them": "Un entorno limpio con un solo camino previsto.",
    "intel.r1.us": "Entornos con deuda técnica, configuraciones heredadas y cosas que nadie recuerda haber tocado.",
    "intel.r2.them": "Un botón de pistas y una guía paso a paso.",
    "intel.r2.us": "Logs incompletos, un ticket ambiguo y documentación desactualizada. Como en un turno real.",
    "intel.r3.them": "Ninguna. Tómate una semana si quieres.",
    "intel.r3.us": "Incidentes con tiempo límite, donde el impacto crece mientras piensas.",
    "intel.r4.them": "Demos que se portan bien frente al proyector.",
    "intel.r4.us": "Infraestructura que se comporta como producción: cosas que fallan en cadena y sin razón aparente.",
    "intel.r5.them": "Una insignia para tu perfil.",
    "intel.r5.us": "Habilidades que puedes defender en una entrevista y en un incidente.",
    "intel.steps.title": "Cómo funciona una misión",
    "intel.steps.sub": "Cada lab sigue el mismo ciclo que un incidente real de plataforma. La única diferencia es que aquí equivocarse sale barato.",
    "intel.pr.title": "Qué lo hace real",
    "intel.final": "¿Ya tienes suficiente información?",
    "intel.final.labs": "Explorar The Gauntlet",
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
    "page_title": "Intelligence - Bifrost DevOps",
    "meta_desc": "Here is how the platform works, why it is uncomfortable on purpose, and what you walk away with when it is over.",
    "es_page_title": "Inteligencia - Bifrost DevOps",
    "es_meta_desc": "Así funciona la plataforma, por qué es incómoda a propósito y qué te llevas cuando terminas."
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
