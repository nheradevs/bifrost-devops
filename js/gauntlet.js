/* English is the markup source (SEO and no-JS safe); Spanish lives here,
   keyed by data-i18n — the same split the live site uses. Section names in
   the menu are brand names and stay in English. */
var BM_I18N = {
  es: {
    "t.company": "Empresa",
    "t.platform": "Plataforma",
    "t.privacy-policy": "Política de privacidad",
    "t.reference-illustration-a-pipeline-with-three": "Ilustración de referencia: un pipeline con tres etapas",
    "t.reference-illustration-stacked-configuration": "Ilustración de referencia: bloques de configuración apilados bajo control de versiones",
    "t.reference-illustration-a-cluster-of-nodes-wi": "Ilustración de referencia: un clúster de nodos con uno fallando",
    "t.reference-illustration-a-metrics-chart-with-": "Ilustración de referencia: una gráfica de métricas con un umbral de alerta",
    "t.reference-illustration-a-gradual-rollout-spl": "Ilustración de referencia: un despliegue gradual dividido en tres fases",
    "t.reference-illustration-log-lines-being-trace": "Ilustración de referencia: líneas de log rastreadas hasta una causa",
    "t.reference-illustration-a-stored-backup-being": "Ilustración de referencia: una copia de seguridad almacenada siendo restaurada",
    "t.reference-illustration-one-step-of-a-routine": "Ilustración de referencia: un paso de una rutina volviendo al primero",
    "t.reference-illustration-bars-rising-past-a-bu": "Ilustración de referencia: barras que superan una línea de presupuesto",
    "t.reference-illustration-a-calendar-with-one-d": "Ilustración de referencia: un calendario con un día marcado",
    "t.scroll-to-the-pillars": "Desplazarse a los pilares",
    "t.ten-pillars": "Diez pilares.",
    "t.zero-shortcuts": "Cero atajos.",
    "t.filter-pillars-by-side": "Filtrar pilares por lado",
    "t.build": "Construir",
    "t.operate": "Operar",
    "t.both": "Ambos",
    "t.cost": "Costo",
    "t.backups-that-restore": "Respaldos que restauran",
    "t.honest-automation": "Automatización honesta",
    "t.cost-and-capacity": "Costo y capacidad",
    "t.controlled-game-days": "Game days controlados",
    "t.mid": "Medio",
    "t.a-backup-without-a-restore-test-is-a-wish-au": "Un respaldo sin prueba de restauración es un deseo. Automatiza comprobarlo de verdad, no solo soñarlo.",
    "t.automate-what-truly-repeats-document-the-res": "Automatiza lo que de verdad se repite. Documenta el resto y sigue viviendo. Los scripts que nadie entiende también son deuda.",
    "t.the-cloud-is-not-free-and-autoscaling-is-not": "La nube no es gratis y el autoescalado no es una estrategia de presupuesto. Lee la factura antes que finanzas.",
    "t.we-break-things-on-purpose-with-permission-a": "Rompemos cosas a propósito, con permiso y un plan de salida. La fricción controlada construye músculo.",
    "t.survive-the-first-shift": "Sobrevive al primer turno",
    "t.own-the-incident": "Hazte cargo del incidente",
    "t.lead-the-response": "Lidera la respuesta",
    "t.networking-and-protocols": "Redes y protocolos",
    "t.real-ci-cd-pipelines": "Pipelines de CI/CD reales",
    "t.observability-and-slos": "Observabilidad y SLOs",
    "a11y.skip": "Ir al contenido",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "nav.login": "Iniciar sesión",
    "cta.initialize": "Empezar",
    "gt.lead": "Elige un pilar, sigue una ruta o combina ambos. Cada lab da por hecho que te vas a atascar, y que vas a encontrar la salida.",
    "gt.jump.labs": "Ver pilares",
    "gt.jump.paths": "Ver rutas de aprendizaje",
    "gt.labs.title": "Pilares",
    "gt.labs.sub": "Filtra por lado. O no lo hagas y pruébalos todos.",
    "gt.filter.all": "Todos",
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
    "gt.paths.title": "Rutas de aprendizaje",
    "gt.paths.sub": "Tres niveles. Elige según lo que ya sabes hacer, no según tu cargo.",
    "gt.l1.t2": "Git más allá del commit y el push",
    "gt.l1.t3": "Contenedores sin magia",
    "gt.l1.t4": "Triage de alertas",
    "gt.l2.t2": "Infra como código con revisión",
    "gt.l2.t3": "Kubernetes en producción",
    "gt.l2.t4": "Forense de incidentes",
    "gt.l3.t2": "Automatización y plataformas internas",
    "gt.l3.t3": "Game days y caos controlado",
    "gt.l3.t4": "Reportes ejecutivos y costos",
    "gt.final": "¿Listo para atascarte?",
    "gt.final.how": "Cómo funcionan las misiones",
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
    "page_title": "The Gauntlet - Bifrost DevOps",
    "meta_desc": "Pick a pillar, follow a path, or mix both. Every lab assumes you'll get stuck, and that you'll find your way out.",
    "es_page_title": "El Gauntlet | Bifrost DevOps",
    "es_meta_desc": "Elige un pilar, sigue una ruta o combina ambos. Cada lab da por hecho que te vas a atascar, y que vas a encontrar la salida."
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
