import { defineMiddleware } from 'astro:middleware';
import { frenchText, transformBodyText } from './lib/typography';

/** Exécuté à la construction : typographie française des pages, articles du CMS compris. */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.text();
  const output = /<html[^>]* lang="fr"/.test(html) ? transformBodyText(html, frenchText) : html;
  return new Response(output, { status: response.status, headers: response.headers });
});
