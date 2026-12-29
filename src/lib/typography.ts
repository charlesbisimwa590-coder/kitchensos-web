const NBSP = '\u00a0';

/** Règles françaises appliquées à un fragment de texte déjà échappé en HTML. */
export function frenchText(text: string): string {
  return text
    .replace(/(\p{L})(?:'|&#39;|&#x27;)(?=[\p{L}\d«])/gu, '$1’')
    .replace(/\s+([:;?!»])/g, `${NBSP}$1`)
    .replace(/«\s+/g, `«${NBSP}`)
    .replace(/\s+,/g, ',')
    .replace(/(\d) (?=(?:g|kg|ml|oz|lb|°C|°F|kcal|min|heures?|jours?|minutes?|secondes?|%)(?![\p{L}\d]))/gu, `$1${NBSP}`);
}

/** Applique une transformation aux seuls textes visibles : ni balises, ni scripts, ni styles, ni code. */
export function transformBodyText(html: string, transform: (text: string) => string): string {
  const start = html.indexOf('<body');
  if (start < 0) return html;
  let skip: string | undefined;
  const body = html.slice(start).replace(/<[^>]*>|[^<]+/g, (part) => {
    if (!part.startsWith('<')) return skip ? part : transform(part);
    const name = part.match(/^<\/?([a-z0-9]+)/i)?.[1]?.toLowerCase();
    if (!skip && name && /^(script|style|code|pre)$/.test(name) && !part.startsWith('</')) skip = name;
    else if (skip && part.toLowerCase().startsWith(`</${skip}`)) skip = undefined;
    return part;
  });
  return html.slice(0, start) + body;
}
