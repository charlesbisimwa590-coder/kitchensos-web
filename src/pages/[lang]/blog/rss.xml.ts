import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { UI, type Lang } from '../../../i18n/ui';
import { blogPath } from '../../../i18n/routes';
import { blogLangs, getPosts } from '../../../lib/posts';
import { absolute } from '../../../lib/url';

export async function getStaticPaths() {
  return (await blogLangs()).map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const t = UI[lang];
  return rss({
    title: t.blogTitle,
    description: t.blogDescription,
    site: absolute(blogPath(lang)),
    items: (await getPosts(lang)).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.publishedAt,
      link: absolute(p.path),
      categories: [p.category.name],
    })),
    customData: `<language>${lang}</language>`,
  });
};
