/** Configuration centrale du site. Les textes de pages n'ont pas à être modifiés pour ces valeurs. */

export const SITE = {
  name: 'KitchenSOS',
  slogan: 'Your kitchen helper, anytime.',
  publisher: 'Charles Bisimwa',
  email: 'charlesarhushoboza@gmail.com',
  newsroom: 'Rédaction KitchenSOS',
} as const;

/**
 * Lien Google Play officiel.
 * Laisser `null` tant que la fiche n'existe pas : le site affiche « Bientôt disponible sur Google Play ».
 * Format attendu : https://play.google.com/store/apps/details?id=<identifiant>
 */
export const PLAY_STORE_URL: string | null = null;

const PLAY_PREFIX = 'https://play.google.com/store/apps/details?id=';
if (PLAY_STORE_URL !== null && !(PLAY_STORE_URL as string).startsWith(PLAY_PREFIX)) {
  throw new Error(`PLAY_STORE_URL doit commencer par ${PLAY_PREFIX}`);
}

/**
 * Informations légales à confirmer par l'éditeur avant publication.
 * Une valeur `null` n'est pas affichée sur le site et est signalée par `npm run verify`.
 */
export const LEGAL: Record<'status' | 'address' | 'country' | 'phone', string | null> = {
  /** Statut de l'éditeur, par exemple « particulier » ou « entreprise individuelle ». */
  status: 'Particulier',
  /** Adresse postale à publier, si la loi applicable l'exige. */
  address: 'Bukavu, Sud-Kivu',
  /** Pays d'établissement, qui détermine le droit applicable. */
  country: 'République démocratique du Congo',
  /** Numéro de téléphone publié, au format international. */
  phone: '+243 856 748 435',
};

/** Codes de validation Search Console et Bing Webmaster Tools (facultatifs, non secrets). */
export const VERIFICATION: Record<'google' | 'bing', string | null> = {
  google: '80fsrCBXX_4WF_jqroQYJKvanJnyWGfqHpN9TZN2EE8',
  bing: null,
};

/**
 * Chiffres relevés dans les données de l'application (version 1.0.0, lues le 2026-12-29).
 * À mettre à jour avec l'application.
 */
export const APP_FACTS = {
  version: '1.0.0',
  ingredients: 137,
  documentedSubstitutions: 117,
  equivalences: 40,
  guideSheets: 21,
  allergens: 17,
  dietaryPreferences: 7,
  historyEntries: 100,
} as const;

/** Présentation du développeur : liens publics, à garder identiques à ceux de l'application. */
export const DEVELOPER = {
  /** Portrait facultatif, à placer dans src/assets/brand. Sans photo, la page affiche les initiales. */
  initials: 'CB',
  role: "Développeur Web, Mobile & IA. Étudiant en médecine à l'Université Catholique de Bukavu (UCB).",
  jobTitle: 'Développeur Web, Mobile & IA',
  university: { name: 'Université Catholique de Bukavu', short: 'UCB' },
  city: 'Bukavu',
  countryCode: 'CD',
  topics: ['Développement web', "Développement d'applications mobiles", 'Intelligence artificielle', 'Ingénierie de prompts', 'Automatisation des processus', 'Santé numérique', 'Médecine'],
  networks: [
    { icon: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/charles-bisimwa/' },
    { icon: 'github', name: 'GitHub', url: 'https://github.com/charlesbisimwa590-coder' },
    { icon: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@Charlesbisimwa72' },
    { icon: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@charles_bisimwa.ai' },
    { icon: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/charlesbisimwa72/' },
    { icon: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61585483540408' },
  ],
} as const;

export const POSTS_PER_PAGE = 9;
