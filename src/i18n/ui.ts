export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

export const LOCALES: Record<Lang, { html: string; og: string; label: string }> = {
  fr: { html: 'fr', og: 'fr_FR', label: 'Français' },
  en: { html: 'en', og: 'en_US', label: 'English' },
};

/** Libellés d'interface. Le contenu éditorial n'est jamais traduit ici. */
const fr = {
  skip: 'Aller au contenu',
  menu: 'Menu',
  mainNav: 'Navigation principale',
  footerNav: 'Pied de page',
  home: 'Accueil',
  app: 'Application',
  blog: 'Blog',
  about: 'À propos',
  contact: 'Contact',
  privacy: 'Confidentialité',
  legal: 'Mentions légales',
  credits: 'Crédits photos',
  storeSoon: 'Bientôt disponible sur Google Play',
  storeSoonShort: 'Bientôt sur Google Play',
  storeGet: 'Télécharger sur Google Play',
  breadcrumb: "Fil d'Ariane",
  blogTitle: 'Le blog KitchenSOS',
  blogIntro:
    'Mesures, substitutions, conservation, techniques : des guides pratiques, avec les sources à la fin de chaque article.',
  blogDescription:
    'Guides de cuisine sourcés : conversions de mesures, substitutions, cuisson, conservation et nutrition, par la rédaction KitchenSOS.',
  categories: 'Catégories',
  allPosts: 'Tous les articles',
  searchLabel: 'Rechercher un article',
  searchPlaceholder: 'Exemple : œuf, congélateur, cup',
  searchNone: 'Aucun article ne correspond à cette recherche. Essayez un mot plus court.',
  searchOne: '1 article trouvé',
  searchMany: '{n} articles trouvés',
  searchError: "La recherche n'a pas pu être chargée. Rechargez la page pour réessayer.",
  pagination: 'Pages du blog',
  newer: 'Articles plus récents',
  older: 'Articles plus anciens',
  page: 'Page {n}',
  readingTime: '{n} min de lecture',
  publishedOn: 'Publié le',
  updatedOn: 'Mis à jour le',
  by: 'Par',
  toc: 'Sommaire',
  keyPoints: 'À retenir',
  faq: 'Questions fréquentes',
  sources: 'Sources et références',
  accessed: 'consulté le {d}',
  photo: 'Photo',
  photoEdited: 'recadrée et redimensionnée',
  related: 'À lire ensuite',
  prevNext: "Navigation entre les articles",
  previous: 'Article précédent',
  next: 'Article suivant',
  draft: 'Brouillon, visible uniquement en développement',
  healthNote:
    "Cet article donne des informations générales. Il ne remplace pas l'avis d'un professionnel de santé ni les consignes de l'autorité sanitaire de votre pays.",
  corrections: 'Une erreur ou une source à ajouter ? Écrivez-nous.',
  footerNote:
    "KitchenSOS est un outil d'information culinaire. Il ne garantit jamais qu'un aliment est exempt d'allergène : vérifiez toujours l'étiquette.",
  rss: 'Flux RSS',
  readIn: 'Read in English',
};

const en: typeof fr = {
  skip: 'Skip to content',
  menu: 'Menu',
  mainNav: 'Main navigation',
  footerNav: 'Footer',
  home: 'Home',
  app: 'App',
  blog: 'Blog',
  about: 'About',
  contact: 'Contact',
  privacy: 'Privacy',
  legal: 'Legal notice',
  credits: 'Photo credits',
  storeSoon: 'Coming soon to Google Play',
  storeSoonShort: 'Coming to Google Play',
  storeGet: 'Get it on Google Play',
  breadcrumb: 'Breadcrumb',
  blogTitle: 'The KitchenSOS blog',
  blogIntro: 'Measurements, substitutions, storage, techniques: practical guides with sources listed at the end of each article.',
  blogDescription: 'Sourced cooking guides: measurement conversions, substitutions, cooking, storage and nutrition, by the KitchenSOS team.',
  categories: 'Categories',
  allPosts: 'All articles',
  searchLabel: 'Search articles',
  searchPlaceholder: 'Example: egg, freezer, cup',
  searchNone: 'No article matches this search. Try a shorter word.',
  searchOne: '1 article found',
  searchMany: '{n} articles found',
  searchError: 'Search could not be loaded. Reload the page to try again.',
  pagination: 'Blog pages',
  newer: 'Newer articles',
  older: 'Older articles',
  page: 'Page {n}',
  readingTime: '{n} min read',
  publishedOn: 'Published',
  updatedOn: 'Updated',
  by: 'By',
  toc: 'Contents',
  keyPoints: 'Key points',
  faq: 'Frequently asked questions',
  sources: 'Sources and references',
  accessed: 'accessed {d}',
  photo: 'Photo',
  photoEdited: 'cropped and resized',
  related: 'Read next',
  prevNext: 'Article navigation',
  previous: 'Previous article',
  next: 'Next article',
  draft: 'Draft, visible in development only',
  healthNote:
    'This article provides general information. It does not replace advice from a health professional or the guidance of your national food safety authority.',
  corrections: 'Found an error or a missing source? Write to us.',
  footerNote:
    'KitchenSOS is a cooking information tool. It never guarantees that a food is free from allergens: always check the label.',
  rss: 'RSS feed',
  readIn: 'Lire en français',
};

export const UI: Record<Lang, typeof fr> = { fr, en };

export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}
