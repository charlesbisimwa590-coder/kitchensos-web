# Gestion du blog

Un article est un fichier Markdown dans `src/content/blog/fr/`. Le nom du fichier devient son adresse : `conserver-les-herbes.md` donne `/fr/blog/conserver-les-herbes/`. Ne le renommez pas après publication.

Le plus simple est d'utiliser [Pages CMS](pages_cms.md). Cette page décrit le contenu et les règles éditoriales.

## Champs

| Champ | Obligatoire | Remarque |
| --- | --- | --- |
| `title` | oui | 5 à 110 caractères |
| `description` | oui | 50 à 200 caractères |
| `category` | oui | Identifiant d'une catégorie existante |
| `publishedAt` | oui | `AAAA-MM-JJ`. Une date future ne programme rien |
| `cover`, `coverAlt` | oui | Image et description de ce qu'elle montre |
| `draft` | non | `true` masque l'article |
| `updatedAt` | non | Après une vraie modification |
| `author` | non | « Rédaction KitchenSOS » par défaut |
| `coverCredit` | non | Auteur, licence et liens, dès que l'image vient d'un tiers |
| `keyPoints` | non | Encadré « À retenir » |
| `faq` | non | Questions affichées en fin d'article |
| `sources` | non | Obligatoires selon nos règles pour la santé et la sécurité |
| `healthNote` | non | Ajoute l'avertissement santé |
| `related` | non | Noms de fichiers sans `.md`, trois au maximum |
| `translationKey` | non | Relie une version française et anglaise |
| `seo` | non | Titre, description et masquage pour les moteurs |

Le temps de lecture, le sommaire, les articles voisins et les données structurées sont calculés automatiquement.

## Modèle d'article

1. Une introduction de deux ou trois phrases qui pose le problème concret.
2. Des sections `##` dont les titres annoncent la réponse.
3. Un tableau ou des étapes quand cela aide.
4. Des conseils applicables tout de suite.
5. Les sources, puis les articles associés.

N'écrivez pas de titre `#` dans le texte : le titre de l'article en tient lieu.

## Règles éditoriales

- Vérifier chaque chiffre dans la source citée, et indiquer la date de consultation.
- Ne pas mélanger les recommandations de plusieurs autorités dans un même tableau.
- Distinguer ce qui vient d'une source et ce qui relève de la pratique.
- Ne pas attribuer un article à un expert qui ne l'a pas écrit.
- Ne pas promettre d'effet sur la santé.
- Réutiliser les idées, jamais les phrases d'un autre site.

## Images

Format paysage, environ 1600 px de large, dans `src/assets/blog/`. Astro produit les tailles et formats adaptés.

## Catégories

Un fichier JSON par catégorie dans `src/content/categories/`. Une catégorie sans article publié n'apparaît pas. « Conseils pratiques » est prête et encore vide. « Coulisses » regroupe les articles sur le projet et son développeur, jamais des conseils culinaires.

## Vérifier avant de publier

```bash
npm test
```
