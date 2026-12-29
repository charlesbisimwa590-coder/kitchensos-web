# Maintenance

## Rythme conseillé

| Fréquence | Action |
| --- | --- |
| À chaque version de l'application | Vérifier `APP_FACTS`, la page Application, les captures et la confidentialité |
| Tous les mois | `npm outdated`, `npm audit` |
| Tous les six mois | Rouvrir les sources des articles de santé et de sécurité alimentaire |
| Chaque année | Relire les pages légales |

## Mettre à jour les dépendances

```bash
npm update
npm test
```

Pour une version majeure d'Astro, lisez d'abord son guide de migration. `npm audit fix --force` est à éviter : il peut proposer de revenir à une ancienne version majeure d'Astro.

## Correctifs de sécurité forcés

Le 29 décembre 2026, `npm audit` signalait 5 paquets : `astro` et `svgo` (par héritage), `css-select`, `css-what` et `domutils`. Les 9 avis publiés décrivent des ralentissements ou des plantages, et une injection CSS, à partir de documents ou de sélecteurs non fiables.

L'impact réel était très faible : ces paquets ne servent qu'à optimiser des SVG pendant la construction. Le site n'en importe aucun et rien de tout cela n'est envoyé aux visiteurs.

`package.json` impose à `svgo` des versions corrigées :

| Paquet | Avant | Après |
| --- | --- | --- |
| `css-select` | 6.0.0 | 7.0.0 |
| `css-what` | 7.0.0 | 8.1.0 |
| `domutils` | 3.2.2 | 4.1.2 |

`npm audit` ne signale plus rien. Ces versions dépassent celles prévues par `svgo` 4.1.0 : la sortie de quatre optimisations d'essai est restée identique.

**À retirer plus tard** : quand une nouvelle version de `svgo` demandera elle-même ces versions, supprimez le bloc `overrides`, puis lancez `npm install`, `npm audit` et `npm test`.

## Contrôles

`npm test` couvre les types, la construction, les liens internes, les ancres, les images, les métadonnées, les données structurées, le plan du site et la cohérence de Pages CMS.

À vérifier à la main après un changement visuel : 320, 375, 768, 1024 et 1440 px, menu mobile, navigation au clavier, recherche du blog et Lighthouse.

Les liens externes ne sont pas contrôlés automatiquement. Le site canada.ca peut refuser les requêtes automatiques tout en fonctionnant dans un navigateur.

## Dépannage

| Symptôme | Piste |
| --- | --- |
| « data does not match collection schema » | Le message nomme l'article et le champ à corriger |
| Image introuvable | Le fichier doit être dans `src/assets/blog/` |
| Article absent | Vérifier « Brouillon », puis l'onglet Actions |
| Styles ou liens cassés en ligne | Vérifier que la source de Pages est « GitHub Actions » |
| Résultat local étrange | Supprimer `node_modules/.astro/data-store.json` et `dist`, puis reconstruire |
| « Mentions légales à compléter » | Remplir `LEGAL` dans `src/config/site.ts` |
