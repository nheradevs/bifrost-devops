/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. Section names in
   the menu are brand names and stay in English. */
var BM_I18N = {
  es: {
    "t.scroll-to-content": "Desplazarse al contenido",
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.reference-illustration-a-pipeline-with-three": "Ilustración de referencia: un pipeline con tres etapas",
    "t.reference-illustration-stacked-configuration": "Ilustración de referencia: bloques de configuración apilados bajo control de versiones",
    "t.reference-illustration-a-cluster-of-nodes-wi": "Ilustración de referencia: un clúster de nodos con uno fallando",
    "t.reference-illustration-a-metrics-chart-with-": "Ilustración de referencia: una gráfica de métricas con un umbral de alerta",
    "t.reference-illustration-a-gradual-rollout-spl": "Ilustración de referencia: un despliegue gradual dividido en tres fases",
    "t.reference-illustration-log-lines-being-trace": "Ilustración de referencia: líneas de log rastreadas hasta una causa",
    "t.what-this-is": "Qué es esto",
    "a11y.skip": "Saltar al contenido",
    "nav.login": "Iniciar sesi\u00f3n",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "cta.initialize": "Empezar",
    "hero.l1": "Despliega en viernes.",
    "hero.l2": "Duerme tranquilo.",
    "hero.l3": "Casi siempre.",
    "hero.p1": "El pager de las 2 a. m. no es mala suerte: es tu deploy de las 6 PM pidiendo visitas.",
    "hero.p1b": "¿Vas a reaccionar o prefieres otra taza de \"debí haber probado en staging\"?",
    "hero.p2": "¿La mayoría de las plataformas? Cajas de arena con botón de pistas. Aquí entras a un entorno que se comporta como producción.",
    "hero.p3": "¿Otro certificado para la pared? No. ¿Saber recuperar producción un viernes? Eso sí.",
    "tracks.title": "Elige tu veneno",
    "tracks.question": "¿Por dónde empiezas?",
    "tracks.all": "Ver los diez tracks",
    "t1.h": "CI/CD sin teatro",
    "t1.p": "Pipelines que corren donde deben: ni el clásico \"en mi máquina funciona\" ni diez aprobaciones que nadie lee.",
    "t2.h": "Infra como código",
    "t2.p": "Si tu infraestructura no está versionada, no existe: es folklore de Slack. Terraform y compañía con revisión real y planes que no sorprenden a nadie.",
    "t3.h": "Kubernetes bajo fuego",
    "t3.p": "Manifiestos que entiendes en diciembre, no solo el día que los copiaste. Sondeos, límites y rollbacks que no requieren un ritual.",
    "t4.h": "Observabilidad que contesta",
    "t4.p": "Métricas, logs y trazas que responden antes que tu cliente, con alertas que no gritan por todo.",
    "t5.h": "Despliegues de viernes",
    "t5.p": "Feature flags, rollouts graduales y planes de rollback que no son un buen deseo. Desplegar en viernes deja de ser una apuesta.",
    "t6.h": "Forense de incidentes",
    "t6.p": "Reconstruye qué pasó con logs incompletos y una conversación confusa en Slack. Encuentra la causa, no un villano inventado.",
    "aud.l1": "De junior a SRE.",
    "aud.l2": "Solo o en escuadrón.",
    "aud.p1": "¿Junior? Rompe un pipeline sin romper la empresa.",
    "aud.p2": "¿Senior? Defiende tu arquitectura de alguien que desplegó un viernes sin leer el plan de rollback.",
    "aud.p3": "Veteranos afilando herramientas oxidadas, curiosos con ganas y sí, los que se \"actualizan\" en horario de la empresa.",
    "aud.p3b": "No le diremos a tu jefe si tú tampoco.",
    "price.title": "Elige tu ritual",
    "price.sub": "Los precios se anuncian pronto. Los labs no se van a arreglar solos.",
    "price.soon": "—",
    "price.per": "por mes",
    "price.demo": "Portafolio de demostración: los planes y precios no están activos.",
    "price.notify": "Avisarme",
    "price.talk": "Contáctanos",
    "plan1.name": "Aprendiz",
    "plan1.for": "Para juniors hartos de tutoriales infinitos.",
    "plan2.name": "Ingeniero",
    "plan2.badge": "Recomendado",
    "plan2.for": "Para quienes necesitan producción, no slides.",
    "plan3.name": "Escuadrón",
    "plan3.for": "Para equipos y empresas (B2B).",
    "final.text": "¿Terminaste de leer?",
    "cta.hack": "A romper cosas (con permiso)",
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
    "nav.security": "Seguridad",
    "f.whitepaper": "Whitepaper de seguridad",
    "f.disclosure": "Divulgación de vulnerabilidades",
    "f.rights": "Todos los derechos reservados.",
    "f.credit1": "Sitio hecho por Karen Gil",
    "f.credit2": "Parte de mi portafolio",
    "f.demo": "Página de demostración para portafolio. Ningún dato es recogido ni enviado.",
    "page_title": "Bifrost DevOps — Real-environment DevOps training",
    "meta_desc": "Train on pipelines that fail, clusters with opinions and real pressure. From junior to SRE, solo or squad. Portfolio demo: plans and pricing are not live.",
    "es_page_title": "Bifrost | Entrenamiento DevOps con entornos reales",
    "es_meta_desc": "Entrena con pipelines que fallan, clusters con opiniones y presión real. De junior a SRE, solo o en escuadrón."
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

    var pics = document.querySelectorAll("[data-alt-" + next + "]");
    for (var p = 0; p < pics.length; p++) pics[p].setAttribute("alt", pics[p].getAttribute("data-alt-" + next));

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
