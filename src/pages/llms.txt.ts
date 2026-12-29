import type { APIRoute } from 'astro';
import { APP_FACTS as F, DEVELOPER as D, PLAY_STORE_URL, SITE } from '../config/site';
import { getPosts } from '../lib/posts';
import { absolute } from '../lib/url';

/** Résumé du site pour les outils de recherche assistés par IA (proposition llmstxt.org). */
export const GET: APIRoute = async () => {
  const posts = (await getPosts('fr')).filter((p) => !p.data.draft && !p.data.seo.noindex);
  const text = `# ${SITE.name}

> Application mobile d'aide à la cuisine et blog culinaire en français. Slogan : ${SITE.slogan}

- Éditeur et développeur : ${SITE.publisher} (${SITE.email})
- Plateforme : Android. ${PLAY_STORE_URL ? `Google Play : ${PLAY_STORE_URL}` : "L'application n'est pas encore publiée sur Google Play."}
- Langues de l'application : français et anglais. Fonctionne hors ligne, sans compte.
- Fonctions : conversion de masses, volumes et températures ; substitutions d'ingrédients ; préférences alimentaires et allergènes ; guide de cuisson ; favoris et historique.
- Données de la version ${F.version} : ${F.ingredients} ingrédients, ${F.documentedSubstitutions} substitutions documentées, ${F.equivalences} équivalences volume-poids, ${F.guideSheets} fiches de cuisson.
- Limite : l'application ne garantit jamais l'absence d'un allergène.

## Charles Bisimwa, développeur de KitchenSOS

- Qui : ${D.role} République démocratique du Congo.
- Domaines : ${D.topics.join(', ')}.
- Services proposés : formation, développement SaaS, développement web, développement d'applications et d'applications mobiles, conseil en informatique, gestion de contenu d'entreprise.
- Projet : KitchenSOS, application d'assistance culinaire réalisée avec Flutter.
- Contact : ${SITE.email}
- In English: Charles Bisimwa is a web, mobile and AI developer and a medical student at the Université Catholique de Bukavu (UCB), Democratic Republic of the Congo. He created KitchenSOS, an offline cooking assistance app.
- [Présentation, services et contact](${absolute('/fr/a-propos/')}#developpeur)
- [Portrait](${absolute('/fr/blog/portrait-charles-bisimwa/')})
${D.networks.map((n) => `- [${n.name}](${n.url})`).join('\n')}

## Application

- [Fonctions et captures d'écran](${absolute('/fr/application/')})
- [À propos et méthode de vérification](${absolute('/fr/a-propos/')})
- [Politique de confidentialité](${absolute('/fr/confidentialite/')})
- [Privacy policy, in English](${absolute('/en/privacy/')})
- [Texte complet des articles](${absolute('/llms-full.txt')})

## Articles

${posts.map((p) => `- [${p.data.title}](${absolute(p.path)}): ${p.data.description}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
