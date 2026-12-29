import type { APIRoute } from 'astro';
import { absolute } from '../lib/url';

/** Tous les robots sont autorisés, y compris ceux des moteurs assistés par IA. */
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
