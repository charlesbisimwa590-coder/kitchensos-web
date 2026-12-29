# Déploiement

| Élément | Valeur |
| --- | --- |
| Dépôt | <https://github.com/charlesbisimwa590-coder/kitchensos-web> |
| Branche | `main` |
| Adresse prévue | <https://charlesbisimwa590-coder.github.io/kitchensos-web/> |
| État au 29 décembre 2026 | Code envoyé sur `main`, site non publié |

L'envoi du code et la publication sont deux décisions séparées. Tant que la variable `PUBLIER_SITE` n'existe pas, GitHub Actions vérifie le site sans le publier.

## Visibilité du dépôt

Le dépôt est privé. Avec GitHub Free, [GitHub Pages exige un dépôt public](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

| Choix | Effet |
| --- | --- |
| Rendre le dépôt public | Gratuit. Le code, l'historique, les brouillons d'articles et les journaux Actions deviennent visibles. Les minutes Actions des machines standard sont gratuites |
| Garder le dépôt privé avec GitHub Pro | Payant. Le site reste public, le code reste privé |
| Repasser ensuite en privé avec GitHub Free | Le site est automatiquement dépublié |

L'adresse e-mail enregistrée dans chaque commit devient aussi publique. GitHub fournit une adresse `noreply` dans **Settings > Emails** du compte.

## Étape 1 : préparer

- [ ] Compléter `LEGAL` dans `src/config/site.ts`.
- [ ] Relire la confidentialité, les mentions légales et les articles.
- [ ] Lancer `npm test`.
- [ ] Choisir l'adresse e-mail des commits.

## Étape 2 : relier le dossier au dépôt (faite le 29 décembre 2026)

Le dépôt distant contenait déjà un commit avec un README de deux lignes. Procédure suivie, à garder pour mémoire. Elle garde l'historique distant et n'écrase rien, sans `--force` ni `reset --hard` :

```bash
cd C:/Projects/KitchenSOS-webSite
git init -b main
git config user.name "<nom à afficher>"
git config user.email "<adresse noreply ou publique>"
git remote add origin https://github.com/charlesbisimwa590-coder/kitchensos-web.git
git fetch origin
git reset --soft origin/main
git add .
git status
```

`git reset --soft` place la branche locale sur le commit distant sans toucher aux fichiers. `git status` doit montrer `README.md` modifié et les autres fichiers ajoutés. Vérifiez que `node_modules`, `dist` et `.astro` n'y figurent pas.

```bash
git commit -m "Ajoute le site KitchenSOS"
git push -u origin main
```

Si l'envoi est refusé parce que le dépôt distant a changé, ne forcez pas. Lancez `git fetch origin`, puis `git log --oneline origin/main` pour voir ce qui a été ajouté.

Dans l'onglet **Actions**, le travail `build` doit réussir et `deploy` doit être ignoré.

## Étape 3 : publier

1. **Settings > General > Danger Zone** : rendez le dépôt public, sauf avec GitHub Pro.
2. **Settings > Pages > Build and deployment > Source** : choisissez **GitHub Actions**.
3. **Settings > Secrets and variables > Actions > Variables** : créez `PUBLIER_SITE` avec la valeur `true`.
4. **Actions > Vérifier et publier le site > Run workflow**, branche `main`.
5. Ouvrez <https://charlesbisimwa590-coder.github.io/kitchensos-web/> et contrôlez l'accueil, un article, une image, la recherche et une adresse inexistante.

L'ordre compte : si la variable est créée avant le réglage de Pages, l'étape `configure-pages` échoue.

## Fonctionnement du workflow

| Étape | Détail |
| --- | --- |
| Installation | Node.js 24 (`.nvmrc`), `npm ci` |
| Contrôles | Tests unitaires, types, construction, `npm run verify` |
| Publication | Seulement sur `main`, si tout a réussi et si `PUBLIER_SITE` vaut `true` |
| Droits | Lecture pour la construction. Écriture sur Pages pour le seul travail `deploy` |

Aucun secret n'est à créer. Une pull request exécute les contrôles sans publier. Un échec laisse la version en ligne intacte.

## Suspendre les publications

Supprimez `PUBLIER_SITE` ou donnez-lui une autre valeur. Le site déjà en ligne reste visible. Pour le retirer, utilisez **Settings > Pages > Unpublish site**.

## Choisir l'adresse

| Option | Adresse | Conséquence |
| --- | --- | --- |
| Dépôt de projet (choix actuel) | `charlesbisimwa590-coder.github.io/kitchensos-web/` | `robots.txt` n'est pas à la racine du domaine : les robots ne le lisent pas |
| Dépôt nommé `charlesbisimwa590-coder.github.io` | `charlesbisimwa590-coder.github.io/` | Tout fonctionne à la racine |
| Domaine personnalisé | `www.exemple.com` | Recommandé pour une marque |

L'adresse est détectée automatiquement dans les trois cas.

## Domaine personnalisé

1. Dans **Settings > Pages > Custom domain**, saisissez le domaine.
2. Chez le registraire, créez les enregistrements DNS indiqués par la [documentation GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Activez **Enforce HTTPS** quand le certificat est prêt.
4. Relancez le workflow pour régénérer les adresses.
5. Modifiez `settings.site.url` dans `.pages.yml`.

Avec une publication par GitHub Actions, le fichier `CNAME` n'est pas nécessaire.

## Ajouter le lien Google Play

Dans `src/config/site.ts`, remplacez `null` :

```ts
export const PLAY_STORE_URL: string | null = 'https://play.google.com/store/apps/details?id=<identifiant>';
```

Tous les boutons et les données structurées suivent. Relisez aussi les phrases qui annoncent une sortie prochaine dans `src/pages/fr/index.astro` et `src/pages/fr/application.astro`.

## Revenir en arrière

Annulez le commit fautif avec `git revert <commit>`, puis envoyez-le. Le site précédent est reconstruit.

## Tester le sous-chemin en local

`npm run build` utilise par défaut l'adresse prévue. `npm run preview` sert ensuite le site sous `/kitchensos-web/`.

Pour essayer une autre adresse dans PowerShell :

```powershell
$env:SITE_URL = 'https://www.exemple.com'; $env:BASE_PATH = '/'; npm run build
Remove-Item Env:SITE_URL, Env:BASE_PATH
```

Dans Git Bash, un chemin comme `BASE_PATH=/kitchensos-web` est converti en chemin Windows et casse les liens. Utilisez PowerShell.
