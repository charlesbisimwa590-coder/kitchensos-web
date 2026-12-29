# Pages CMS

Pages CMS est une interface web qui écrit directement dans le dépôt GitHub. L'application en ligne est gratuite et propose une offre Pro facultative. La configuration du projet est dans `.pages.yml`.

La configuration a été comparée à la [documentation officielle](https://pagescms.org/docs/) le 29 décembre 2026. **Elle n'a pas encore été essayée dans l'interface réelle** : le code doit d'abord être envoyé sur GitHub. Le cycle brouillon, publication, modification et suppression a été simulé en local avec les mêmes fichiers.

## Conditions

| Point | Situation |
| --- | --- |
| Dépôt privé | Aucune restriction ni offre Pro n'est mentionnée dans la documentation. Seul GitHub Pages impose un dépôt public avec GitHub Free |
| Fichier `.pages.yml` | À la racine de la branche ouverte, donc `main` |
| Installation | À faire sur le compte propriétaire du dépôt, avec votre connexion GitHub |
| Droits demandés | Contenu et Actions en lecture et écriture, métadonnées et adresses e-mail en lecture, d'après la documentation d'une instance auto-hébergée. Vérifiez la liste affichée par GitHub avant d'accepter |

## Mise en route

1. Envoyez d'abord le projet sur `main` : voir [deploiement.md](deploiement.md), étape 2.
2. Ouvrez <https://app.pagescms.org> et connectez-vous avec GitHub.
3. Installez l'application GitHub de Pages CMS. Choisissez **Only select repositories**, puis `kitchensos-web`.
4. Ouvrez `kitchensos-web`, branche `main`. Le menu affiche « Articles (français) », « Catégories » et les images.

Ne communiquez jamais votre mot de passe GitHub : la connexion se fait sur github.com.

## Test réel à effectuer

Les étapes 1 à 3 fonctionnent même si le site n'est pas publié. Les suivantes demandent un site en ligne.

| N° | Action | Résultat attendu |
| --- | --- | --- |
| 1 | Créer « Essai Pages CMS », avec une image et une catégorie, « Brouillon » activé | Un commit ajoute `src/content/blog/fr/essai-pages-cms.md` et l'image |
| 2 | Ouvrir **Actions** sur GitHub | Un workflow démarre et réussit |
| 3 | Modifier le titre et enregistrer | Un deuxième commit et un deuxième workflow |
| 4 | Chercher l'article sur le site | Il est absent, car c'est un brouillon |
| 5 | Désactiver « Brouillon » et enregistrer | Le workflow publie le site |
| 6 | Ouvrir <https://charlesbisimwa590-coder.github.io/kitchensos-web/fr/blog/essai-pages-cms/> | Titre, image, catégorie et date sont corrects. L'article figure dans le blog et la recherche |
| 7 | Ouvrir un des six articles dans le CMS, corriger une virgule, enregistrer | Sur GitHub, le commit ne change que cette ligne. Des tableaux ou des guillemets réécrits sont à signaler avant de continuer |
| 8 | Supprimer l'essai et son image | L'adresse renvoie la page 404 |

Si une étape échoue, notez le message d'**Actions** : il nomme l'article et le champ.

## Écrire un article

1. « Articles (français) », puis créer une entrée.
2. Vérifiez le nom de fichier proposé : il devient l'adresse de l'article.
3. Remplissez les champs. Laissez **Brouillon** activé.
4. Enregistrez.

## Publier, modifier, supprimer

- **Publier** : désactivez « Brouillon » et enregistrez.
- **Modifier** : changez le texte et, si le fond change, la date de mise à jour.
- **Supprimer** : utilisez l'action de suppression. L'adresse renverra ensuite une page 404.

Chaque enregistrement crée un commit et relance la publication. Suivez-la dans l'onglet **Actions** du dépôt. Si un contrôle échoue, le site en ligne ne change pas et le message indique le champ en cause.

> Un brouillon n'est pas visible sur le site, mais il est lisible dans le dépôt si celui-ci est public.

## Images

Les images vont dans `src/assets/blog/`, avec une limite de 5 Mo. Le chemin `../../../assets/blog/…` écrit dans l'article est normal : ne le modifiez pas.

## Inviter une personne

Pages CMS permet d'inviter un collaborateur par e-mail, sans compte GitHub. Il peut alors modifier les contenus publiés : n'invitez que des personnes de confiance.

## Ajouter l'anglais

Ne le faites qu'avec un vrai article traduit.

1. Créez le dossier `src/content/blog/en/`.
2. Dans `.pages.yml`, dupliquez la collection `articles-fr` sous le nom `articles-en`, avec le chemin `src/content/blog/en`. Dans son champ `related`, remplacez la collection par `articles-en`.
3. Remplissez le bloc « Anglais » des catégories utilisées.
4. Donnez la même « Clé de traduction » aux deux versions.

Les pages `/en/blog/` et les balises `hreflang` apparaissent alors automatiquement. Les pages fixes (accueil, application) restent en français jusqu'à la création de leurs équivalents dans `src/pages/en/` et leur déclaration dans `src/i18n/routes.ts`.

## Modifier les champs

Un champ se déclare dans `.pages.yml` **et** dans `src/content.config.ts`. `npm run verify` signale un oubli.
