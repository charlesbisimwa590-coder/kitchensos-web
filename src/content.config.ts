import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Pages CMS peut enregistrer un champ facultatif vide sous la forme "" ou null. */
const emptyToUndefined = (value: unknown) => (value === '' || value === null ? undefined : value);
const optionalText = z.preprocess(emptyToUndefined, z.string().trim().optional());
const optionalDate = z.preprocess(emptyToUndefined, z.coerce.date().optional());
const optionalUrl = z.preprocess(emptyToUndefined, z.url().optional());
const listOf = <T extends z.ZodType>(item: T) =>
  z.preprocess((value) => (Array.isArray(value) ? value.filter((v) => v !== '' && v !== null) : []), z.array(item));

/** Accepte « ma-fiche », « ma-fiche.md » ou « src/content/…/ma-fiche.md ». */
const entryKey = z.string().min(1).transform((v) => v.split('/').pop()!.replace(/\.(mdx?|json)$/, ''));

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '{fr,en}/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().trim().min(5).max(110),
      description: z.string().trim().min(50).max(200),
      category: entryKey,
      publishedAt: z.coerce.date(),
      updatedAt: optionalDate,
      draft: z.preprocess((v) => v ?? false, z.boolean()),
      author: optionalText,
      cover: image(),
      coverAlt: z.string().trim().min(5),
      coverCredit: z.preprocess(
        (v) => v ?? {},
        z.object({ author: optionalText, license: optionalText, licenseUrl: optionalUrl, sourceUrl: optionalUrl }),
      ),
      keyPoints: listOf(z.string().trim()),
      healthNote: z.preprocess((v) => v ?? false, z.boolean()),
      faq: listOf(z.object({ question: z.string().trim().min(3), answer: z.string().trim().min(3) })),
      sources: listOf(
        z.object({ organization: z.string().trim(), title: z.string().trim(), url: z.url(), accessedAt: optionalDate }),
      ),
      related: listOf(entryKey),
      /** Même valeur dans l'article français et sa traduction : active les balises hreflang. */
      translationKey: optionalText,
      seo: z.preprocess(
        (v) => v ?? {},
        z.object({
          title: optionalText,
          description: optionalText,
          noindex: z.preprocess((v) => v ?? false, z.boolean()),
        }),
      ),
    }),
});

const translated = z.object({ name: z.string().trim().min(2), description: z.string().trim().min(20) });

const categories = defineCollection({
  loader: glob({ base: './src/content/categories', pattern: '*.json' }),
  schema: z.object({
    key: z.string().regex(/^[a-z0-9-]+$/),
    order: z.coerce.number().default(99),
    fr: translated,
    en: z.preprocess((v) => {
      const o = v as { name?: string } | null | undefined;
      return o?.name ? o : undefined;
    }, translated.optional()),
  }),
});

export const collections = { blog, categories };
