import type { Lang } from './ui';

/**
 * Pages fixes réellement écrites, par langue.
 * Ajouter `en: '/en/...'` seulement quand la page anglaise existe : la navigation,
 * le plan du site et les balises hreflang en dépendent.
 */
export const PAGES = {
  home: { fr: '/fr/' },
  app: { fr: '/fr/application/' },
  about: { fr: '/fr/a-propos/' },
  contact: { fr: '/fr/contact/' },
  privacy: { fr: '/fr/confidentialite/', en: '/en/privacy/' },
  legal: { fr: '/fr/mentions-legales/' },
  credits: { fr: '/fr/credits-photos/' },
} satisfies Record<string, Partial<Record<Lang, string>>>;

export type PageKey = keyof typeof PAGES;

export function pagePath(key: PageKey, lang: Lang): string | undefined {
  return (PAGES[key] as Partial<Record<Lang, string>>)[lang];
}

/** Segment d'URL des catégories, par langue. */
export const CATEGORY_SEGMENT: Record<Lang, string> = { fr: 'categorie', en: 'category' };

export const blogPath = (lang: Lang) => `/${lang}/blog/`;
export const postPath = (lang: Lang, slug: string) => `/${lang}/blog/${slug}/`;
export const categoryPath = (lang: Lang, key: string) => `/${lang}/blog/${CATEGORY_SEGMENT[lang]}/${key}/`;
