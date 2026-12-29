import { DEVELOPER, SITE } from '../config/site';
import { LOCALES, type Lang } from '../i18n/ui';
import type { Post } from './posts';
import { absolute } from './url';

type Node = Record<string, unknown>;

const ORG_ID = () => `${absolute('/')}#organization`;
const SITE_ID = () => `${absolute('/')}#website`;

export const organization = (): Node => ({
  '@type': 'Organization',
  '@id': ORG_ID(),
  name: SITE.name,
  url: absolute('/fr/'),
  logo: absolute('/logo-512.png'),
  email: SITE.email,
  founder: { '@type': 'Person', name: SITE.publisher },
});

/** Le développeur, avec ses profils publics. */
export const person = (): Node => ({
  '@type': 'Person',
  '@id': `${absolute('/fr/a-propos/')}#developpeur`,
  name: SITE.publisher,
  description: DEVELOPER.role,
  url: `${absolute('/fr/a-propos/')}#developpeur`,
  email: SITE.email,
  sameAs: DEVELOPER.networks.map((n) => n.url),
});

export const website = (): Node => ({
  '@type': 'WebSite',
  '@id': SITE_ID(),
  name: SITE.name,
  url: absolute('/fr/'),
  inLanguage: 'fr',
  publisher: { '@id': ORG_ID() },
});

/** Ni prix, ni note, ni lien de téléchargement : ces informations n'existent pas encore. */
export const softwareApplication = (description: string, playUrl: string | null): Node => ({
  '@type': 'SoftwareApplication',
  '@id': `${absolute('/')}#app`,
  name: SITE.name,
  alternateName: SITE.slogan,
  description,
  url: absolute('/fr/application/'),
  image: absolute('/logo-512.png'),
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'Android',
  inLanguage: ['fr', 'en'],
  author: { '@type': 'Person', name: SITE.publisher },
  publisher: { '@id': ORG_ID() },
  ...(playUrl ? { downloadUrl: playUrl } : {}),
});

export const breadcrumbs = (items: { name: string; path: string }[]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

export const article = (post: Post, images: string[]): Node => ({
  '@type': 'Article',
  headline: post.data.title,
  description: post.data.description,
  image: images,
  datePublished: post.data.publishedAt.toISOString().slice(0, 10),
  dateModified: (post.data.updatedAt ?? post.data.publishedAt).toISOString().slice(0, 10),
  inLanguage: LOCALES[post.lang as Lang].html,
  articleSection: post.category.name,
  mainEntityOfPage: absolute(post.path),
  author:
    post.author === SITE.newsroom
      ? { '@type': 'Organization', name: SITE.newsroom, url: absolute('/fr/a-propos/') }
      : { '@type': 'Person', name: post.author, ...(post.author === SITE.publisher ? { url: `${absolute('/fr/a-propos/')}#developpeur` } : {}) },
  publisher: { '@id': ORG_ID() },
  isPartOf: { '@id': SITE_ID() },
  ...(post.data.sources.length
    ? { citation: post.data.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) }
    : {}),
});

export const graph = (...nodes: Node[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
