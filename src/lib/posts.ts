import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../config/site';
import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/ui';
import { postPath } from '../i18n/routes';

export interface Category {
  key: string;
  name: string;
  description: string;
}

export interface Post {
  entry: CollectionEntry<'blog'>;
  data: CollectionEntry<'blog'>['data'];
  lang: Lang;
  slug: string;
  path: string;
  category: Category;
  minutes: number;
  author: string;
}

const WORDS_PER_MINUTE = 200;

export function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ')
    .replace(/[#*_>|`\-[\]]/g, ' ');
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));
}

/** Articles visibles d'une langue, du plus récent au plus ancien. Les brouillons n'existent qu'en développement. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const categories = new Map((await getCollection('categories')).map((c) => [c.id, c.data]));
  const entries = await getCollection(
    'blog',
    ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft),
  );
  return entries
    .map((entry): Post => {
      const slug = entry.id.slice(lang.length + 1);
      const category = categories.get(entry.data.category);
      const label = category?.[lang];
      if (!category || !label) {
        throw new Error(`Article « ${entry.id} » : la catégorie « ${entry.data.category} » n'existe pas en « ${lang} ».`);
      }
      return {
        entry,
        data: entry.data,
        lang,
        slug,
        path: postPath(lang, slug),
        category: { key: entry.data.category, ...label },
        minutes: readingMinutes(entry.body ?? ''),
        author: entry.data.author ?? SITE.newsroom,
      };
    })
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.slug.localeCompare(b.slug));
}

/** Catégories contenant au moins un article, dans l'ordre éditorial. */
export async function getActiveCategories(lang: Lang): Promise<Category[]> {
  const used = new Set((await getPosts(lang)).map((p) => p.category.key));
  return (await getCollection('categories'))
    .filter((c) => used.has(c.id) && c.data[lang])
    .sort((a, b) => a.data.order - b.data.order)
    .map((c) => ({ key: c.id, ...c.data[lang]! }));
}

/** Choix éditorial d'abord, puis même catégorie, puis articles récents. */
export function relatedPosts(post: Post, all: Post[], limit = 3): Post[] {
  const others = all.filter((p) => p.slug !== post.slug);
  const chosen = post.data.related.map((slug) => others.find((p) => p.slug === slug)).filter((p): p is Post => !!p);
  const sameCategory = others.filter((p) => p.category.key === post.category.key);
  return [...new Set([...chosen, ...sameCategory, ...others])].slice(0, limit);
}

/** Traductions publiées d'un article, y compris lui-même. */
export async function translationsOf(post: Post): Promise<Partial<Record<Lang, string>>> {
  const result: Partial<Record<Lang, string>> = { [post.lang]: post.path };
  if (!post.data.translationKey) return result;
  for (const lang of LANGS) {
    if (lang === post.lang) continue;
    const match = (await getPosts(lang)).find((p) => p.data.translationKey === post.data.translationKey);
    if (match) result[lang] = match.path;
  }
  return result;
}

/** Langues pour lesquelles un blog existe réellement. */
export async function blogLangs(): Promise<Lang[]> {
  const found: Lang[] = [];
  for (const lang of LANGS) if (lang === DEFAULT_LANG || (await getPosts(lang)).length > 0) found.push(lang);
  return found;
}
