# Architecture

## Vue d'ensemble

```text
Pages CMS ──commit──▶ dépôt GitHub ──push──▶ GitHub Actions ──▶ GitHub Pages
                                              tests, build, contrôle
```

Astro transforme les fichiers Markdown et les composants en HTML pendant la construction. Le site publié n'a ni serveur applicatif ni base de données. Le seul JavaScript envoyé sert au menu mobile et à la recherche du blog.

## Technologies

| Outil | Rôle |
| --- | --- |
| Astro 7 | Génération des pages, images et contenus |
| TypeScript 6 | Typage strict. La version 7 n'est pas encore acceptée par `@astrojs/check` |
| `@astrojs/rss` | Flux RSS |
| `@fontsource-variable/inter` | Police Inter servie par le site |
| sharp | Conversion des images en AVIF et WebP |
| yaml | Lecture de `.pages.yml` par le script de contrôle |

## Dossiers

```text
.github/workflows/deploy.yml   vérification et publication
.pages.yml                     formulaires de Pages CMS
astro.config.mjs               adresse et chemin de base
public/                        icônes et image de partage
scripts/verify-dist.mjs        contrôle du site construit
src/assets/                    images optimisées à la construction
src/components/                éléments réutilisés
src/config/                    réglages centraux
src/content/                   articles et catégories
src/content.config.ts          règles de validation des contenus
src/i18n/                      libellés et adresses par langue
src/layouts/                   structure commune des pages
src/lib/                       articles, données structurées, URL, typographie
src/middleware.ts              typographie française du HTML
src/pages/                     routes
tests/                         tests unitaires
```

## Choix principaux

**Un seul point de réglage.** Le lien Google Play, le contact et les informations légales sont dans `src/config/site.ts`.

**Des contenus validés.** `src/content.config.ts` refuse un article sans titre, description, catégorie, date ou image. La construction échoue alors, et la version en ligne reste en place.

**Une adresse détectée.** En production, `SITE_URL` et `BASE_PATH` viennent des réglages GitHub Pages. Passer à un domaine personnalisé ne demande aucun changement de code. Les liens internes passent tous par `src/lib/url.ts`.

**Une typographie appliquée au rendu.** `src/middleware.ts` ajoute les espaces insécables et les apostrophes courbes dans le texte des pages françaises. L'auteur écrit normalement.

**Un plan du site maison.** `src/pages/sitemap.xml.ts` ajoute les dates de modification et les traductions réelles, et exclut les articles masqués.

## Adresses

| Adresse | Source |
| --- | --- |
| `/` | Redirection vers `/fr/` |
| `/fr/…` | Pages françaises |
| `/fr/blog/<article>/` | Nom du fichier Markdown |
| `/fr/blog/categorie/<identifiant>/` | Catégories ayant au moins un article |
| `/fr/blog/page/<n>/` | Au-delà de 9 articles |
| `/en/privacy/` | Politique de confidentialité en anglais, liée depuis l'application. À modifier en même temps que `/fr/confidentialite/` |
| `/en/blog/…` | Créées seulement si un article anglais publié existe. Sans elles, les menus des pages anglaises mènent aux pages françaises, marquées « (FR) » |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Fichiers générés |

## Sécurité et vie privée

Le dépôt ne contient aucun secret. Le workflow utilise le jeton temporaire de GitHub avec les droits minimaux. Aucune ressource n'est chargée depuis un tiers.
