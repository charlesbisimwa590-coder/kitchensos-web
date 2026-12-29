/**
 * Contrôle du site construit (dossier dist) : liens, ancres, images, métadonnées, données structurées,
 * plan du site, robots.txt et cohérence de Pages CMS. Quitte en erreur au premier lancement non conforme.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'yaml';

const DIST = 'dist';
const errors = [];
const warnings = [];
const fail = (page, message) => errors.push(`${page} : ${message}`);
const decode = (s) => s.replace(/&#38;|&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

if (!existsSync(DIST)) {
  console.error('Dossier dist absent : lancez « npm run build » avant « npm run verify ».');
  process.exit(1);
}

const files = readdirSync(DIST, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => relative(DIST, join(f.parentPath, f.name)).split(sep).join('/'));
const fileSet = new Set(files);
const read = (f) => readFileSync(join(DIST, f), 'utf8');

const robots = read('robots.txt');
const sitemapUrl = robots.match(/^Sitemap: (\S+)$/m)?.[1];
if (!sitemapUrl) { console.error('robots.txt ne déclare pas le plan du site.'); process.exit(1); }
const root = new URL(sitemapUrl.replace(/sitemap\.xml$/, ''));

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:="([^"]*)"|='([^']*)')?/g)].slice(1).map((m) => [m[1], decode(m[2] ?? m[3] ?? '')]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((m) => attrs(m[0]));

/** Fichier de dist correspondant à une URL du site, ou null si l'URL est externe. */
function resolve(url, from) {
  const target = new URL(url, from);
  if (target.origin !== root.origin) return null;
  if (!target.pathname.startsWith(root.pathname)) return { missing: true, target };
  const path = decodeURIComponent(target.pathname.slice(root.pathname.length));
  const file = path === '' || path.endsWith('/') ? `${path}index.html` : path;
  return { file, missing: !fileSet.has(file), target };
}

const pages = files.filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((p) => [p, read(p)]));
const ids = new Map([...html].map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])))]));
const titles = new Map();
const descriptions = new Map();
const canonicals = new Map();
let links = 0;
let images = 0;
let schemas = 0;

for (const [page, source] of html) {
  const url = new URL(page.replace(/index\.html$/, ''), root);
  const body = source.replace(/<script\b[\s\S]*?<\/script>/g, '');
  const metas = tags(body, 'meta');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const redirect = metas.some((m) => m['http-equiv'] === 'refresh');
  const noindex = meta('robots')?.includes('noindex');

  const title = decode(body.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const description = meta('description');
  if (!title) fail(page, 'title absent');
  if (title.length > 75) warnings.push(`${page} : title long (${title.length} caractères)`);
  if (!description) fail(page, 'meta description absente');
  if ((body.match(/<h1\b/g) ?? []).length !== 1) fail(page, 'il faut exactement un h1');
  if (!/<html[^>]* lang="/.test(body)) fail(page, 'attribut lang absent');

  let previous = 0;
  for (const [, level] of body.matchAll(/<h([1-6])\b/g)) {
    if (previous && Number(level) > previous + 1) fail(page, `niveau de titre sauté : h${previous} puis h${level}`);
    previous = Number(level);
  }

  if (!redirect && !noindex && !source.includes('application/ld+json')) fail(page, 'données structurées absentes');

  const canonical = tags(body, 'link').find((l) => l.rel === 'canonical')?.href;
  if (!redirect && !noindex) {
    if (canonical !== url.href) fail(page, `canonical incorrect : ${canonical}`);
    for (const [map, value, label] of [[titles, title, 'title'], [descriptions, description, 'description']]) {
      if (map.has(value)) fail(page, `${label} identique à ${map.get(value)}`);
      map.set(value, page);
    }
    canonicals.set(canonical, page);
    for (const key of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'twitter:card']) if (!meta(key)) fail(page, `${key} absent`);
    const share = resolve(meta('og:image') ?? '', url);
    if (!share || share.missing) fail(page, 'image de partage introuvable');
  }

  for (const [, json] of source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    schemas++;
    try {
      const data = JSON.parse(json);
      if (data['@context'] !== 'https://schema.org' || !Array.isArray(data['@graph'])) fail(page, 'JSON-LD sans contexte ou sans graphe');
      const types = (data['@graph'] ?? []).map((n) => n['@type']);
      if (!types.some((t) => /Page$/.test(t) && t !== 'FAQPage')) fail(page, 'JSON-LD sans page');
      for (const t of ['Person', 'Organization', 'WebSite']) if (types.filter((x) => x === t).length !== 1) fail(page, `JSON-LD : il faut exactement un ${t}`);
      for (const node of data['@graph'] ?? []) {
        if (node['@type'] === 'Article') for (const k of ['headline', 'image', 'datePublished', 'author', 'publisher']) if (!node[k]) fail(page, `Article sans ${k}`);
        if (node['@type'] === 'BreadcrumbList') for (const i of node.itemListElement) if (resolve(i.item, url)?.missing) fail(page, `fil d'Ariane cassé : ${i.item}`);
      }
    } catch (e) { fail(page, `JSON-LD illisible (${e.message})`); }
  }

  for (const a of tags(body, 'a')) {
    if (!a.href || a.href === '#') { fail(page, 'lien sans destination'); continue; }
    if (/^(mailto|tel):/.test(a.href)) continue;
    links++;
    const r = resolve(a.href, url);
    if (!r) { if (!a.href.startsWith('https://')) warnings.push(`${page} : lien externe non sécurisé ${a.href}`); continue; }
    if (r.missing) { fail(page, `lien cassé ${a.href}`); continue; }
    const hash = decodeURIComponent(r.target.hash.slice(1));
    if (hash && r.file.endsWith('.html') && !ids.get(r.file)?.has(hash)) fail(page, `ancre absente ${a.href}`);
  }
  for (const img of tags(body, 'img')) {
    images++;
    if (!('alt' in img)) fail(page, `image sans attribut alt : ${img.src}`);
    if (!img.width || !img.height) fail(page, `image sans dimensions : ${img.src}`);
  }
  for (const el of [...tags(body, 'img'), ...tags(body, 'source'), ...tags(body, 'link').filter((l) => /icon|stylesheet|preload|alternate/.test(l.rel))])
    for (const ref of [el.src, el.href, ...(el.srcset ? el.srcset.split(', ').map((s) => s.split(' ')[0]) : [])].filter(Boolean)) {
      const r = resolve(ref, url);
      if (r?.missing) fail(page, `ressource introuvable ${ref}`);
      if (!r) fail(page, `ressource chargée depuis un tiers ${ref}`);
    }
}

// Sous-chemin GitHub Pages : ni les feuilles de style ni les scripts ne doivent viser la racine du domaine.
for (const file of files.filter((f) => f.endsWith('.css')))
  for (const [, ref] of read(file).matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (ref.startsWith('data:')) continue;
    const r = resolve(ref, new URL(file, root));
    if (!r || r.missing) fail(file, `ressource introuvable ${ref}`);
  }
for (const [page, source] of html)
  for (const { src } of tags(source, 'script')) if (src && (resolve(src, new URL(page, root))?.missing ?? true)) fail(page, `script introuvable ${src}`);

const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) if (!canonicals.has(loc)) fail('sitemap.xml', `URL non indexable ou absente : ${loc}`);
for (const c of canonicals.keys()) if (!locs.includes(c)) fail('sitemap.xml', `page oubliée : ${c}`);
if (new Set(locs).size !== locs.length) fail('sitemap.xml', 'URL en double');
for (const f of ['404.html', 'llms.txt', 'llms-full.txt', 'fr/blog/rss.xml', 'fr/blog/recherche.json']) if (!fileSet.has(f)) fail(f, 'fichier absent');
for (const f of ['llms.txt', 'llms-full.txt']) for (const [, u] of read(f).matchAll(/\]\((https:[^)]+)\)/g)) if (resolve(u, root)?.missing) fail(f, `lien cassé ${u}`);
for (const item of JSON.parse(read('fr/blog/recherche.json'))) if (resolve(item.url, root)?.missing) fail('recherche.json', `lien cassé ${item.url}`);

// Pages CMS : chaque champ du formulaire doit exister dans le schéma, et inversement.
const cms = parse(readFileSync('.pages.yml', 'utf8'));
const schema = readFileSync('src/content.config.ts', 'utf8');
for (const c of cms.content) {
  if (!existsSync(c.path)) fail('.pages.yml', `dossier absent ${c.path}`);
  const block = schema.slice(schema.indexOf(c.name === 'categories' ? 'const categories' : 'const blog'), c.name === 'categories' ? undefined : schema.indexOf('const translated'));
  const known = new Set([...block.matchAll(/^\s+(\w+):/gm)].map((m) => m[1]));
  for (const f of c.fields) if (f.name !== 'body' && !known.has(f.name)) fail('.pages.yml', `champ inconnu du schéma : ${c.name}.${f.name}`);
}
const formFields = new Set(cms.content.find((c) => c.name === 'articles-fr').fields.map((f) => f.name));
for (const f of readdirSync('src/content/blog/fr').filter((n) => n.endsWith('.md'))) {
  const front = parse(readFileSync(`src/content/blog/fr/${f}`, 'utf8').split(/^---\r?$/m)[1]);
  for (const k of Object.keys(front)) if (!formFields.has(k)) fail(f, `champ absent du formulaire CMS : ${k}`);
}
for (const m of [cms.media].flat()) if (!existsSync(m.input)) fail('.pages.yml', `dossier d'images absent ${m.input}`);

const config = readFileSync('src/config/site.ts', 'utf8');
const pending = ['status', 'address', 'country'].filter((k) => new RegExp(`^\\s+${k}: null`, 'm').test(config));
if (pending.length) warnings.push(`Mentions légales à compléter dans src/config/site.ts : ${pending.join(', ')}`);

for (const w of warnings) console.warn(`Avertissement : ${w}`);
for (const e of errors) console.error(`Erreur : ${e}`);
console.log(`${pages.length} pages, ${links} liens, ${images} images, ${schemas} blocs JSON-LD, ${locs.length} URL au plan du site : ${errors.length} erreur(s), ${warnings.length} avertissement(s).`);
process.exit(errors.length ? 1 : 0);
