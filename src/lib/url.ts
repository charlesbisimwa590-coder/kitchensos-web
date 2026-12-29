const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Chemin interne préfixé par la base GitHub Pages. */
export const href = (path: string): string => `${base}${path}`;

/** URL absolue d'un chemin interne (canonical, Open Graph, JSON-LD). */
export const absolute = (path: string): string => new URL(href(path), import.meta.env.SITE).href;
