import { DEVELOPER, SITE } from '../config/site';
import { LOCALES, type Lang } from '../i18n/ui';
import type { Post } from './posts';
import { absolute } from './url';

type Node = Record<string, unknown>;

const ORG_ID = () => `${absolute('/')}#organization`;
const PERSON_ID = () => `${absolute('/fr/a-propos/')}#developpeur`;
const SITE_ID = () => `${absolute('/')}#website`;

export const organization = (): Node => ({
  '@type': 'Organization',
  '@id': ORG_ID(),
  name: SITE.name,
  url: absolute('/fr/'),
  logo: absolute('/logo-512.png'),
  email: SITE.email,
  founder: { '@id': PERSON_ID() },
});

/** Le développeur, avec ses profils publics. */
export const person = (): Node => ({
  '@type': 'Person',
  '@id': PERSON_ID(),
  name: SITE.publisher,
  givenName: 'Charles',
  familyName: 'Bisimwa',
  jobTitle: DEVELOPER.jobTitle,
  description: DEVELOPER.role,
  url: PERSON_ID(),
  mainEntityOfPage: absolute('/fr/a-propos/'),
  affiliation: { '@type': 'CollegeOrUniversity', name: DEVELOPER.university.name, alternateName: DEVELOPER.university.short },
  /** Ville et pays seulement : le domicile n'est jamais publié. */
  homeLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: DEVELOPER.city, addressCountry: DEVELOPER.countryCode } },
  knowsAbout: DEVELOPER.topics,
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
  author: { '@id': PERSON_ID() },
  publisher: { '@id': ORG_ID() },
  ...(playUrl ? { downloadUrl: playUrl } : {}),
});

export type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
export interface PageInfo { path: string; title: string; description: string; lang: Lang; type?: PageType | undefined; modified?: Date | undefined; aboutPerson?: boolean }

/** La page elle-même, reliée au site ; `aboutPerson` indique qu'elle présente le développeur. */
export const webPage = (p: PageInfo): Node => ({
  '@type': p.type ?? 'WebPage',
  '@id': `${absolute(p.path)}#webpage`,
  url: absolute(p.path),
  name: p.title,
  description: p.description,
  inLanguage: LOCALES[p.lang].html,
  isPartOf: { '@id': SITE_ID() },
  publisher: { '@id': ORG_ID() },
  ...(p.modified ? { dateModified: p.modified.toISOString().slice(0, 10) } : {}),
  ...(p.aboutPerson ? { about: [{ '@id': PERSON_ID() }, { '@id': ORG_ID() }] } : {}),
});

/** Uniquement pour des questions affichées sur la page. */
export const faqPage = (items: { question: string; answer: string }[]): Node[] =>
  items.length
    ? [{ '@type': 'FAQPage', mainEntity: items.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })) }]
    : [];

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
      : post.author === SITE.publisher
        ? { '@type': 'Person', '@id': PERSON_ID(), name: SITE.publisher, url: PERSON_ID() }
        : { '@type': 'Person', name: post.author },
  ...(post.author === SITE.publisher && post.category.key === 'coulisses' ? { about: { '@id': PERSON_ID() } } : {}),
  publisher: { '@id': ORG_ID() },
  isPartOf: { '@id': SITE_ID() },
  ...(post.data.sources.length
    ? { citation: post.data.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) }
    : {}),
});

export const graph = (...nodes: Node[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
