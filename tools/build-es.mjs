#!/usr/bin/env node
/**
 * Generates the Spanish tree (/es/*.html) from the English pages.
 *
 * English HTML is the source of truth; the Spanish copy comes from
 * tools/es-copy.json (keyed by data-i18n) and the page titles and
 * descriptions from tools/page-meta.json. Run after changing either:
 *
 *     node tools/build-es.mjs
 *
 * Output is committed, so the site still ships as plain static HTML.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = 'https://bifrost-devops.pages.dev';

const COPY = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'es-copy.json'), 'utf8'));
const META = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'page-meta.json'), 'utf8'));

const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

const PAGES = fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .map((f) => f.replace(/\.html$/, ''))
  .sort();

/** aria-labels that have no data-i18n key but still read in the page language. */
const ARIA_ES = {
  'Bifrost DevOps — home': 'Bifrost DevOps — inicio',
  'Primary': 'Navegación principal',
  'Open menu': 'Abrir menú',
  'Portrait slot for a team member: line illustration of a person':
    'Espacio para el retrato de un miembro del equipo: ilustración lineal de una persona',
};

const esPath = (slug, frag = '') => (slug === 'index' ? '/es/' : `/es/${slug}`) + frag;
const enPath = (slug) => (slug === 'index' ? '/' : `/${slug}`);

/** Internal links in an /es/ page: pages stay under /es/, assets turn absolute. */
function rewrite(value) {
  if (!value) return value;
  if (/^(https?:|mailto:|tel:|data:|#)/.test(value)) return value;
  const [target, frag] = value.split('#');
  const f = frag ? `#${frag}` : '';
  if (/^(assets|css|js)\//.test(target)) return `/${target}${f}`;
  const page = target.match(/^([a-z0-9-]+)\.html$/);
  if (page) return esPath(page[1], f);
  if (target === '/') return `/es/${f}`;
  const root = target.match(/^\/([a-z0-9-]+)$/);
  if (root && PAGES.includes(root[1])) return `/es/${root[1]}${f}`;
  return value;
}

let failures = 0;

for (const slug of PAGES) {
  const dict = COPY[slug];
  const meta = META[slug];
  if (!dict) { console.error(`missing es-copy for ${slug}`); failures++; continue; }
  if (!meta) { console.error(`missing page-meta for ${slug}`); failures++; continue; }
  const fromPath = path.join(ROOT, `${slug}.html`);
  let html = fs.readFileSync(fromPath, 'utf8');

  // --- text nodes: data-i18n (no element in these pages nests markup) ------
  const textExpected = (html.match(/\bdata-i18n="/g) || []).length;
  let textHits = 0;
  html = html.replace(
    /<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?\bdata-i18n="([^"]+)"[^>]*)>([^<]*)<\/\1>/g,
    (all, tag, attrs, key, inner) => {
      if (!Object.hasOwn(dict, key)) {
        console.error(`missing key ${slug}: ${key}`);
        failures++;
        return all;
      }
      textHits++;
      return `<${tag}${attrs}>${escText(dict[key])}</${tag}>`;
    }
  );
  const hooksLeft = (html.match(/\bdata-i18n="/g) || []).length;
  if (textHits !== textExpected || hooksLeft !== textExpected) {
    console.error(`${slug}: ${textHits}/${textExpected} data-i18n elements translated`);
    failures++;
  }

  // --- tags: translated attributes, link rewriting, hook removal -----------
  html = html.replace(/<[a-zA-Z][^>]*>/g, (tag) => {
    let t = tag;

    const ariaKey = t.match(/\sdata-i18n-aria-label="([^"]+)"/);
    if (ariaKey) {
      const val = dict[ariaKey[1]];
      if (val === undefined) { console.error(`missing key ${slug}: ${ariaKey[1]}`); failures++; }
      else if (/\saria-label="[^"]*"/.test(t)) t = t.replace(/\saria-label="[^"]*"/, ` aria-label="${escAttr(val)}"`);
      else t = t.replace(/^<([a-zA-Z][a-zA-Z0-9]*)/, `<$1 aria-label="${escAttr(val)}"`);
    }

    const phKey = t.match(/\sdata-i18n-placeholder="([^"]+)"/);
    if (phKey) {
      const val = dict[phKey[1]];
      if (val === undefined) { console.error(`missing key ${slug}: ${phKey[1]}`); failures++; }
      else if (/\splaceholder="[^"]*"/.test(t)) t = t.replace(/\splaceholder="[^"]*"/, ` placeholder="${escAttr(val)}"`);
    }

    const altEs = t.match(/\sdata-alt-es="([^"]*)"/);
    if (altEs) {
      const val = altEs[1];
      if (/\salt="[^"]*"/.test(t)) t = t.replace(/\salt="[^"]*"/, ` alt="${escAttr(val)}"`);
      else if (/\saria-label="[^"]*"/.test(t)) t = t.replace(/\saria-label="[^"]*"/, ` aria-label="${escAttr(val)}"`);
    }

    const ariaCur = t.match(/\saria-label="([^"]*)"/);
    if (ariaCur && Object.hasOwn(ARIA_ES, ariaCur[1])) {
      t = t.replace(/\saria-label="[^"]*"/, ` aria-label="${escAttr(ARIA_ES[ariaCur[1]])}"`);
    }

    for (const attr of ['href', 'src']) {
      const m = t.match(new RegExp(`\\s${attr}="([^"]*)"`));
      if (!m) continue;
      const next = rewrite(m[1]);
      if (next !== m[1]) t = t.replace(`${attr}="${m[1]}"`, `${attr}="${next}"`);
    }

    t = t
      .replace(/\sdata-i18n="[^"]*"/g, '')
      .replace(/\sdata-i18n-aria-label="[^"]*"/g, '')
      .replace(/\sdata-i18n-placeholder="[^"]*"/g, '')
      .replace(/\sdata-alt-en="[^"]*"/g, '')
      .replace(/\sdata-alt-es="[^"]*"/g, '');
    return t;
  });

  // --- head: language, title, description, canonical, social --------------
  html = html.replace(/<html lang="en">/, '<html lang="es">');
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escText(meta.title)}</title>`);
  html = html.replace(
    /(<meta name="description" content=")[^"]*(">)/,
    `$1${escAttr(meta.desc)}$2`
  );
  html = html.replace(
    /(<meta property="og:title" content=")[^"]*(">)/,
    `$1${escAttr(meta.title)}$2`
  );
  html = html.replace(
    /(<meta property="og:description" content=")[^"]*(">)/,
    `$1${escAttr(meta.desc)}$2`
  );
  html = html.replace(
    /(<meta name="twitter:title" content=")[^"]*(">)/,
    `$1${escAttr(meta.title)}$2`
  );
  html = html.replace(
    /(<meta name="twitter:description" content=")[^"]*(">)/,
    `$1${escAttr(meta.desc)}$2`
  );
  html = html.replace(
    /(<meta property="og:locale" content=")[^"]*(">)/,
    '$1es_ES$2'
  );
  html = html.replace(
    /(<meta property="og:locale:alternate" content=")[^"]*(">)/,
    '$1en_US$2'
  );
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(">)/,
    `$1${BASE}${esPath(slug)}$2`
  );
  html = html.replace(
    /(<meta property="og:url" content=")[^"]*(">)/,
    `$1${BASE}${esPath(slug)}$2`
  );

  // --- language switcher: this page is the Spanish one --------------------
  html = html.replace(
    /<a class="lang-toggle"[^>]*>[^<]*<\/a>/,
    `<a class="lang-toggle" href="${enPath(slug)}" hreflang="en" lang="en" aria-label="View in English">EN</a>`
  );

  const dest = path.join(ROOT, 'es', `${slug}.html`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log(`es/${slug}.html  (${textHits} textos)`);
}

if (failures) process.exitCode = 1;
