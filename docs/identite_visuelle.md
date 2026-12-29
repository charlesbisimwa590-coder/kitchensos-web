# Identité visuelle

L'identité reprend celle de l'application. Nom : KitchenSOS. Slogan : « Your kitchen helper, anytime. »

## Couleurs

| Nom | Code | Usage |
| --- | --- | --- |
| Forest Green | `#263C30` | Titres, texte, grandes sections, pied de page |
| Sage | `#789078` | Puces, éléments décoratifs. Pas de petit texte sur fond crème |
| Golden Beige | `#E7B875` | Filets, réponses sur fond vert, section de téléchargement |
| Cream | `#F5F1E8` | Fond principal |

### Contrastes mesurés

| Association | Rapport |
| --- | --- |
| Forest sur Cream | 10,52 |
| Texte secondaire `#4F6353` sur Cream | 5,75 |
| Golden Beige sur Forest | 6,50 |
| Texte clair `#C9D3C6` sur Forest | 7,69 |
| Bordure de champ `#6F876F` sur Cream | 3,47 |
| Sage sur Cream | 3,07, insuffisant pour du texte courant |

Le seuil WCAG AA est de 4,5 pour le texte courant et de 3 pour les grands textes et les contours.

## Typographie

Inter variable, hébergée par le site. Titres en graisse forte et interlettrage serré, texte courant de 16 px au minimum, lignes limitées pour rester lisibles.

## Mise en page

- Les grandes surfaces de couleur séparent les idées. Les cartes encadrées sont évitées. Exception : les services du développeur (page À propos), en cartes blanches sans bordure sur fond Sage pâle.
- Les filets dorés marquent un repère, pas une décoration répétée.
- Les captures d'écran sont celles de l'application, dans un cadre de téléphone neutre.
- Les animations sont brèves et désactivées avec `prefers-reduced-motion`.

## Images

Utiliser des photographies réelles dont la licence autorise la réutilisation. Noter l'auteur, la licence et la page d'origine. Ne pas utiliser d'image qui montre un écran ou une fonction inexistants.

`public/partage-kitchensos.png` (1200 × 630) sert d'aperçu lors d'un partage. Les articles utilisent leur propre photo.

La couverture `portrait-kitchensos.jpg` est un montage de deux vraies captures de l'application.

## Page du développeur

Les initiales « CB » occupent la place du portrait, faute de photo. Ne pas utiliser de portrait généré. Les logos des réseaux viennent de Simple Icons (CC0) et sont toujours accompagnés du nom du réseau. Les liens se modifient dans `src/config/site.ts` (`DEVELOPER`).
