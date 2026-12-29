# Site web KitchenSOS

Site officiel de l'application KitchenSOS : présentation, blog, pages légales. Site statique en français, conçu pour GitHub Pages et Pages CMS.

- Dépôt : <https://github.com/charlesbisimwa590-coder/kitchensos-web>
- Adresse prévue : <https://charlesbisimwa590-coder.github.io/kitchensos-web/>
- État : prêt, pas encore publié. La mise en ligne suit [docs/deploiement.md](docs/deploiement.md).

## Démarrer

Il faut Node.js 24 (voir `.nvmrc`).

```bash
npm ci
npm run dev
```

Le site s'ouvre sur <http://localhost:4321/kitchensos-web/fr/>. Les brouillons du blog sont visibles dans ce mode uniquement.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Construit le site dans `dist/` |
| `npm run preview` | Sert le site construit |
| `npm run test:unit` | Tests de la typographie française |
| `npm run check` | Contrôle TypeScript et Astro |
| `npm run verify` | Contrôle le site construit : liens, images, SEO, plan du site, Pages CMS |
| `npm test` | Enchaîne les quatre contrôles |

## Modifier les informations courantes

| Information | Fichier |
| --- | --- |
| Lien Google Play, contact, mentions légales, chiffres de l'application | `src/config/site.ts` |
| Articles | `src/content/blog/fr/` ou Pages CMS |
| Catégories | `src/content/categories/` ou Pages CMS |
| Couleurs et styles | `src/styles/global.css` |

## Documentation

- [Cahier des charges](docs/cahier_des_charges.md)
- [Architecture](docs/architecture.md)
- [Identité visuelle](docs/identite_visuelle.md)
- [Gestion du blog](docs/gestion_du_blog.md)
- [Pages CMS](docs/pages_cms.md)
- [Déploiement](docs/deploiement.md)
- [SEO et visibilité dans les outils d'IA](docs/seo.md)
- [Maintenance](docs/maintenance.md)

Le projet est indépendant du dépôt de l'application Flutter.
