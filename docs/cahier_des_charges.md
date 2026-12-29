# Cahier des charges

État au 29 décembre 2026. Les points marqués **À valider** attendent une décision de l'éditeur.

## 1. Contexte

KitchenSOS est une application mobile Flutter d'aide en cuisine, d'abord destinée à Android. Elle convertit des mesures, propose des substitutions documentées et donne accès à un guide de cuisson, sans connexion. Aucune fiche Google Play n'est publiée à ce jour.

Il manque un lieu public pour présenter l'application, publier des contenus utiles et héberger la politique de confidentialité.

## 2. Objectifs

1. Présenter l'application avec ses fonctions et ses écrans réels.
2. Attirer des lecteurs par des articles de cuisine sourcés.
3. Publier sans toucher au code, grâce à Pages CMS.
4. Fournir une page de confidentialité pour le site et l'application.
5. Rester gratuit à héberger et simple à maintenir.

Aucun objectif chiffré de trafic n'est fixé, car le site n'a pas encore d'historique. **À valider** après trois mois de mesures dans la Search Console.

## 3. Publics

| Public | Besoin |
| --- | --- |
| Personne qui cuisine à la maison | Une réponse rapide et fiable à un problème de recette |
| Futur utilisateur de l'application | Savoir ce qu'elle fait avant de l'installer |
| Personne ayant une allergie ou un régime | Comprendre les limites de l'outil |
| Éditeur du site | Publier un article depuis un navigateur |

## 4. Périmètre

### Inclus

| Page | Contenu |
| --- | --- |
| Accueil | Promesse, trois exemples de réponses, fonctions, derniers articles |
| Application | Sept fonctions avec captures réelles, questions fréquentes |
| Blog | Liste, catégories, recherche, pagination, flux RSS, articles |
| À propos | Mission, méthode, éditeur |
| Contact | Adresse e-mail, sans formulaire |
| Confidentialité | Site et application traités séparément |
| Mentions légales | Éditeur, hébergeur, droits, limites |
| Crédits photos | Auteurs et licences |

### Exclu

- Compte, commentaires, newsletter, paiement, base de données.
- Statistiques de visite et publicité.
- Pages anglaises tant qu'aucune traduction réelle n'existe.

## 5. Exigences

| Réf. | Exigence | Vérification |
| --- | --- | --- |
| F1 | Sans lien Google Play configuré, afficher « Bientôt disponible sur Google Play » | Test navigateur |
| F2 | Un brouillon n'apparaît jamais sur le site public | Construction d'essai |
| F3 | Un article incomplet bloque la publication avec un message clair | Construction d'essai |
| F4 | La recherche ignore les accents et la ligature « œ » | Test navigateur |
| F5 | `hreflang` n'existe que pour une traduction réelle | Construction d'essai |
| F6 | Aucun lien interne cassé | `npm run verify` |
| Q1 | Affichage correct de 320 à 1920 px, sans défilement horizontal | Test navigateur |
| Q2 | Accessibilité WCAG 2.2 AA pour les critères testables automatiquement | axe-core |
| Q3 | Navigation au clavier et lecture possible sans JavaScript | Test navigateur |
| Q4 | Aucune ressource tierce, aucun cookie | Test navigateur |
| Q5 | Aucune fonction inventée pour l'application | Relecture avec les données du projet Flutter |
| E1 | Toute information de santé, de nutrition ou de sécurité alimentaire cite un organisme reconnu | Relecture |

## 6. Contraintes

- Le projet Flutter n'est jamais modifié depuis ce projet.
- Pas de backend ni de service payant obligatoire.
- Identité imposée : voir [identite_visuelle.md](identite_visuelle.md).
- Publication seulement après accord de l'éditeur.

## 7. Points à valider

| Point | Où l'indiquer |
| --- | --- |
| Statut de l'éditeur, adresse à publier, pays | `LEGAL` dans `src/config/site.ts` |
| Relecture juridique de la confidentialité et des mentions légales | Pages concernées |
| Relecture des six articles | Pages CMS ou fichiers Markdown |
| Visibilité du dépôt et domaine définitif | [deploiement.md](deploiement.md) |
| Lien Google Play | `PLAY_STORE_URL` dans `src/config/site.ts` |

## 8. Évolutions possibles

Traduction anglaise, domaine personnalisé, version iOS si elle est publiée, nouvelles catégories d'articles.
