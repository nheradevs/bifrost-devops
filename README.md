# Bifrost DevOps

Sitio del proyecto: landing y páginas informativas de un entrenamiento de
ciberseguridad DevOps con entornos reales. HTML, CSS y JavaScript puro, sin
frameworks y sin paso de build: se sube tal cual y se sirve como sitio estático.

Demo de portafolio. No hay backend, no hay base de datos y ningún formulario
envía datos.

## Idiomas

Inglés y español, cada uno en su propia URL, con enlace EN/ES en la cabecera.

- El **inglés vive en la raíz** (`/`, `/about`, `/gauntlet`…): es el HTML fuente,
así el sitio funciona sin JavaScript y los buscadores indexan contenido real.
- El **español vive en `/es/`** (`/es/`, `/es/about`, `/es/gauntlet`…): son
páginas estáticas generadas desde el HTML inglés con `tools/build-es.mjs`, que
saca los textos de `tools/es-copy.json` y los títulos y descripciones de
`tools/page-meta.json`. La salida está commiteada, así que el sitio se sigue
sirviendo como HTML plano y el despliegue no ejecuta ningún build.
- Cada par lleva `canonical` propio y `hreflang` recíproco (`en`, `es`,
`x-default`), más Open Graph y Twitter Card con `assets/og.png`.
- El selector de idioma es un enlace normal (`<a>`), no un botón: no usa
`localStorage` ni JavaScript; el idioma de cada página está en `<html lang>` y
así lo lee `js/<página>.js` cuando necesita el texto de los `aria-label` del menú.
- Los nombres de sección del menú (Intelligence, The Gauntlet, CTF, Briefing,
Operations) son nombres de producto y no se traducen.
- El español es neutro latinoamericano, tratamiento de *tú*, sin voseo ni
vosotros.
- Si cambias texto inglés, cambia también su clave en `tools/es-copy.json` y
vuelve a generar con `node tools/build-es.mjs`.

## Estructura

```
index.html            landing
intelligence.html     por qué no son sandbox
gauntlet.html         los diez pilares (#labs) y las rutas (#paths)
ctf.html              eventos, formatos, reglas, salón de la fama
briefing.html         postmortems destacados y recientes
operations.html       propuesta para equipos (B2B), formulario bloqueado
about.html            por qué existe, el equipo, cómo contribuir
resources.html        fundamentos, referencias, cheat sheets
contact.html          canales y formulario general
login.html / signup.html   acceso (demo: los formularios no envían)
privacy.html terms.html cookies.html security.html disclosure.html
404.html

css/site.css          tokens y componentes compartidos
css/<página>.css      overrides y componentes propios de cada página
js/<página>.js        comportamiento de esa página (menú, reveal, formularios)
es/<página>.html      copia estática en español, generada (no se edita a mano)
tools/build-es.mjs    generador de /es/ a partir del HTML inglés
tools/es-copy.json    textos en español indexados por data-i18n
tools/page-meta.json  títulos y descripciones de las páginas /es/
assets/og.png         imagen social 1200×630 para Open Graph y Twitter
assets/fonts/         woff2 autohospedados con su licencia OFL
_headers              CSP, HSTS y políticas de caché para Cloudflare Pages
robots.txt sitemap.xml .well-known/security.txt
```

## Cabeceras y seguridad

`_headers` aplica Content-Security-Policy estricta:

```
default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self';
font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self';
form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests
```

Eso tiene una consecuencia práctica al editar: **no se puede escribir CSS ni JS
en línea** en el HTML, ni `style="…"`, ni `onclick="…"`, ni `<script>` con
contenido. Todo va en `css/` y `js/`. Además:

- `Strict-Transport-Security`, `X-Frame-Options: DENY`, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy` y `Cross-Origin-Opener-Policy`.
- `form-action 'none'`: ningún formulario puede enviar. Los campos y los botones
  están `disabled` con `aria-disabled="true"` y el aviso de demo está visible
  junto a ellos.
- CSS y JS se sirven con `Cache-Control: no-cache` para que un deploy no muestre
  el diseño anterior desde la caché; las fuentes son `immutable`.
- Enlaces externos con `rel="noopener"`.
- Sin `innerHTML`, sin `eval`, sin `document.write`, sin `localStorage` ni
  cookies propias: el sitio no almacena nada del visitante.

## Accesibilidad

Un solo `h1` por página, sin saltos de nivel en los encabezados, `skip link`,
landmarks, foco visible con contraste AA, `aria-current` en la navegación,
`<label for>` en cada campo, texto alternativo en todas las imágenes e
ilustraciones, y `prefers-reduced-motion` respetado: con movimiento reducido el
contenido aparece sin animación.

Contraste medido con composición de alfa, no a ojo: texto sobre el panel
`rgba(22, 66, 91, .8)` sobre `#caf0f8` = 5,22:1; bordes de componentes = 3,17:1;
texto secundario = 5,98:1. El naranja `#FF6B35` se usa solo como fondo o señal,
nunca como texto pequeño.

## Verlo en local

No necesita build. No lo abras con doble clic (`file://`): las rutas de CSS y JS
están pensadas para servirse por HTTP.

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Ojo: las URLs canónicas no llevan `.html` (`/about`, `/es/about`), que es lo que
Cloudflare Pages resuelve solo. `python3 -m http.server` no hace ese mapeo, así
que en local entra por `/about.html` y `/es/about.html`, o usa `npx serve`.

Para regenerar el árbol español después de tocar el inglés o el diccionario:

```bash
node tools/build-es.mjs
```

El resultado en `es/` se commitea; no se edita a mano.

## Despliegue (Cloudflare Pages)

1. Conectar el repositorio.
2. Framework preset: **None**. Build command: vacío. Output directory: `/`.
3. El dominio debe coincidir con el de `sitemap.xml` y `robots.txt`
   (`https://bifrost-devops.pages.dev`).

## Fuentes

- **Archivo** (títulos, navegación y botones) y **IBM Plex Sans** (texto),
  autohospedadas en `assets/fonts/` como subsets latin variables.
- Ambas bajo SIL Open Font License 1.1; los textos de licencia están junto a los
  archivos.

## Créditos

- Sitio por Karen Gil · [nheradev.com](https://nheradev.com) · parte de su portafolio.
- Ilustraciones del evento y de los ponentes: iconos de
  [Flaticon](https://www.flaticon.com/). La licencia gratuita exige atribución al
  autor; los autores están declarados en la landing.
