import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { formatDate } from '../i18n/ui';
import { getPosts, type Post } from '../lib/posts';
import { absolute } from '../lib/url';

/** Liens relatifs d'un article rendus absolus, puisque le texte est lu hors de sa page. */
const withAbsoluteLinks = (post: Post) =>
  (post.entry.body ?? '').replace(/\]\((\.{1,2}\/[^)]+)\)/g, (_, link: string) => `](${new URL(link, absolute(post.path)).href})`);

const section = (post: Post) =>
  [
    `# ${post.data.title}`,
    `Adresse : ${absolute(post.path)}\nAuteur : ${post.author}\nCatégorie : ${post.category.name}\nPublié le ${formatDate(post.data.publishedAt, post.lang)}`,
    post.data.description,
    withAbsoluteLinks(post).trim(),
    post.data.faq.length ? `## Questions fréquentes\n\n${post.data.faq.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}` : '',
    post.data.sources.length ? `## Sources\n\n${post.data.sources.map((s) => `- ${s.organization}, [${s.title}](${s.url})`).join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

/** Texte complet des articles publiés, pour les outils assistés par IA. Présentation du site : llms.txt. */
export const GET: APIRoute = async () => {
  const posts = (await getPosts('fr')).filter((p) => !p.data.draft && !p.data.seo.noindex);
  const intro = `${SITE.name} : texte complet du blog. Éditeur et développeur : ${SITE.publisher}. Présentation : ${absolute('/llms.txt')}`;
  return new Response(`${[intro, ...posts.map(section)].join('\n\n---\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
