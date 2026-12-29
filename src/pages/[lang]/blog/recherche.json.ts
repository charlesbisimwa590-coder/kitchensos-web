import type { APIRoute } from 'astro';
import type { Lang } from '../../../i18n/ui';
import { blogLangs, getPosts } from '../../../lib/posts';
import { href } from '../../../lib/url';

export async function getStaticPaths() {
  return (await blogLangs()).map((lang) => ({ params: { lang } }));
}

const normalize = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/’/g, "'");

/** Index de recherche : titre, description, catégorie, intertitres et vocabulaire unique du corps. */
export const GET: APIRoute = async ({ params }) => {
  const posts = (await getPosts(params.lang as Lang)).filter((p) => !p.data.draft);
  return Response.json(
    posts.map((p) => {
      const raw = [p.data.title, p.data.description, p.category.name, p.entry.body ?? '', ...p.data.faq.map((f) => `${f.question} ${f.answer}`)].join(' ');
      const words = new Set(normalize(raw).split(/[^a-z0-9'°-]+/).filter((w) => w.length > 1));
      return { title: p.data.title, description: p.data.description, url: href(p.path), text: [...words].join(' ') };
    }),
  );
};
