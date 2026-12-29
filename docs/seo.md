# SEO et visibilité dans les outils d'IA

Aucune technique ne garantit l'indexation, un classement ou une citation par une IA. Le site fournit des pages rapides, claires et vérifiables.

## Ce qui est en place

| Élément | Source |
| --- | --- |
| Titre et description uniques par page | Pages et front matter |
| Adresse canonique | `src/layouts/Base.astro` |
| Open Graph et Twitter Cards | `src/layouts/Base.astro` |
| Plan du site avec dates | `src/pages/sitemap.xml.ts` |
| `robots.txt` | `src/pages/robots.txt.ts` |
| Flux RSS | `src/pages/[lang]/blog/rss.xml.ts` |
| Données structurées | `src/lib/schema.ts` |
| `hreflang` si une traduction existe | `src/lib/posts.ts` |
| `llms.txt` | `src/pages/llms.txt.ts` |
| Texte complet des articles | `src/pages/llms-full.txt.ts` |
| Auteur affiché et relié à sa page | `src/pages/[lang]/blog/[slug].astro` |

Types Schema.org : Organization, WebSite, Person et WebPage (ou AboutPage, ContactPage, CollectionPage) sur chaque page, puis SoftwareApplication, Article, FAQPage et BreadcrumbList selon le contenu. Aucune note ni aucun avis n'est déclaré, car il n'en existe pas.

## Être trouvé pour « Charles Bisimwa »

Le nom figure dans le titre de la page À propos, de la page Contact et du portrait, ainsi que dans le texte de l'accueil. Les données structurées décrivent une seule personne, avec le même identifiant sur tout le site et ses profils publics (`sameAs`). Seules la ville et la province sont publiées, jamais le domicile.

Le lien le plus utile se fait hors du site : ajouter son adresse dans la bio LinkedIn, GitHub, YouTube, TikTok, Instagram et Facebook. Les moteurs confirment ainsi qu'il s'agit de la même personne.

## Limites du sous-chemin GitHub Pages

Le site est prévu sous `/kitchensos-web/`, ce qui a trois effets :

- **`robots.txt`** : les robots ne lisent que celui de la racine du domaine. Celui du site est donc ignoré. Comme il autorise tout, cela ne bloque rien, mais il n'annonce pas le plan du site.
- **Search Console** : ajoutez une propriété de type « Préfixe de l'URL » avec `https://charlesbisimwa590-coder.github.io/kitchensos-web/`, puis envoyez le plan du site.
- **Changement d'adresse** : passer plus tard à un domaine personnalisé modifie toutes les URL. Mieux vaut le décider avant de faire connaître le site.

Les adresses canoniques, le plan du site, Open Graph, le flux RSS et `llms.txt` contiennent bien le sous-chemin. `npm run verify` le contrôle.

## `llms.txt`

Ce fichier résume le site et liste ses pages principales. C'est une proposition de format, pas une norme suivie par tous les outils. Il ne remplace ni le plan du site ni la qualité des pages.

## Après la mise en ligne

1. Ajoutez le site dans [Google Search Console](https://search.google.com/search-console) et [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Copiez les codes de validation dans `VERIFICATION` (`src/config/site.ts`).
3. Envoyez l'adresse de `sitemap.xml`. Avec l'adresse actuelle, il s'agit de `https://charlesbisimwa590-coder.github.io/kitchensos-web/sitemap.xml`.
4. Testez un article avec le [test des résultats enrichis](https://search.google.com/test/rich-results).

## Rédiger pour être compris

- Un article répond à une question réelle.
- La réponse arrive tôt, puis les détails.
- Les chiffres portent leur unité et leur source.
- Les liens internes mènent à une suite logique.
- Les titres décrivent la section.
