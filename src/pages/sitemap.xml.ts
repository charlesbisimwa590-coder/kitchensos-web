import type { APIRoute } from 'astro';
import { POSTS_PER_PAGE } from '../config/site';
import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/ui';
import { PAGES, blogPath, categoryPath } from '../i18n/routes';
import { blogLangs, getActiveCategories, getPosts, translationsOf } from '../lib/posts';
import { absolute } from '../lib/url';

interface Entry { path: string; lastmod?: Date; translations: Partial<Record<Lang, string>> }

const latest = (dates: Date[]) => (dates.length ? { lastmod: new Date(Math.max(...dates.map(Number))) } : {});

/** Uniquement les pages indexables : ni 404, ni redirection, ni brouillon, ni article « noindex ». */
export const GET: APIRoute = async () => {
  const entries: Entry[] = [];
  for (const translations of Object.values(PAGES) as Partial<Record<Lang, string>>[])
    for (const lang of LANGS) if (translations[lang]) entries.push({ path: translations[lang], translations });

  const langs = await blogLangs();
  for (const lang of langs) {
    const posts = await getPosts(lang);
    const modified = posts.map((p) => p.data.updatedAt ?? p.data.publishedAt);
    entries.push({ path: blogPath(lang), ...latest(modified), translations: Object.fromEntries(langs.map((l) => [l, blogPath(l)])) });
    for (let n = 2; n <= Math.ceil(posts.length / POSTS_PER_PAGE); n++) entries.push({ path: `${blogPath(lang)}page/${n}/`, translations: {} });
    for (const c of await getActiveCategories(lang)) {
      const translations: Partial<Record<Lang, string>> = {};
      for (const l of langs) if ((await getActiveCategories(l)).some((x) => x.key === c.key)) translations[l] = categoryPath(l, c.key);
      entries.push({ path: categoryPath(lang, c.key), ...latest(posts.filter((p) => p.category.key === c.key).map((p) => p.data.updatedAt ?? p.data.publishedAt)), translations });
    }
    for (const p of posts)
      if (!p.data.seo.noindex && !p.data.draft) entries.push({ path: p.path, lastmod: p.data.updatedAt ?? p.data.publishedAt, translations: await translationsOf(p) });
  }

  const body = entries
    .map(({ path, lastmod, translations }) => {
      const pairs = Object.entries(translations);
      const links = pairs.length > 1
        ? [...pairs, ['x-default', translations[DEFAULT_LANG] ?? path]].map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${absolute(p!)}"/>`).join('')
        : '';
      return `<url><loc>${absolute(path)}</loc>${lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}${links}</url>`;
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
