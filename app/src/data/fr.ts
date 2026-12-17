// Site content as data, French (the reference text). Edited once here, read by
// the home page and, later, the résumé. src/data/en.ts must have exactly the
// same structure (same ids, same fields): the build checks it.
// Labels and page chrome live in src/i18n/, not here.

export type Project = {
  id: string;
  name: string;
  pitch: string;
  why: string;
  did: string;
  stack: string;
  challenge?: string; // optional, but present in both languages or in none
  status: "online" | "archived";
  years: string;
  link: { url: string; label: string };
};

export type Data = {
  projects: Project[];
};

export const fr: Data = {
  projects: [
    {
      id: "matchpoint",
      name: "Match Point",
      pitch: "De vrais points de tennis transformés en affiches minimalistes, exportables en image.",
      why: "J'aime le tennis, et je voulais voir un point autrement que dans un tableau de statistiques.",
      did: "Seul. Tirage d'un vrai point au hasard (données du Match Charting Project), recherche de matchs, palettes par surface, couleur par type de coup ou par joueur, épaisseur selon la vitesse, export Canvas et SVG.",
      stack: "JavaScript (ES modules, sans framework), Canvas, SVG, Docker, nginx",
      challenge:
        "Reconstruire la trajectoire de chaque coup à partir de la notation des matchs ; recherche plein texte maison tolérante aux fautes de frappe (« sverev » trouve Zverev) avec alias (« rg », « uso »).",
      status: "online",
      years: "2026",
      link: { url: "https://matchpoint.jeremygautrais.fr", label: "Voir le site" },
    },
    {
      id: "lesmots",
      name: "Les Mots",
      pitch: "Trouver tous les mots français cachés dans 9 lettres.",
      why: "J'aime la lecture et les jeux de mots.",
      did: "Seul. Grille du jour, historique des parties, statistiques, thème sombre.",
      stack: "AdonisJS 6 (TypeScript), Inertia, Vue 3, PostgreSQL, Japa",
      challenge: "Une tâche planifiée génère chaque nuit les grilles à partir du dictionnaire Grammalecte.",
      status: "online",
      years: "depuis 2023",
      link: { url: "https://lesmots.jeremygautrais.fr", label: "Voir le site" },
    },
    {
      id: "aest",
      name: "Aest",
      pitch: "S'entraîner à estimer à l'œil la part d'une feuille atteinte par une maladie.",
      why: "Reproduire un outil d'entraînement de mes études d'agronomie, où l'on apprend à évaluer à l'œil la surface d'une feuille atteinte par une maladie.",
      did: "Seul. Grille de 400 cellules, estimation, écart, statistiques. Réécrit en Svelte en 2026.",
      stack: "Svelte 5, Tailwind CSS 4, Vitest",
      challenge: "Une logique de jeu pure et entièrement testée.",
      status: "online",
      years: "2022, réécrit en 2026",
      link: { url: "https://aest.jeremygautrais.fr", label: "Voir le site" },
    },
    {
      id: "toutcourt",
      name: "Tout court",
      pitch: "Réservation de courts de tennis.",
      why: "Examen final de la Wild Code School, réalisé en 3 jours.",
      did: "Créneaux d'une heure, calendrier mensuel, comptes utilisateurs, espace admin.",
      stack: "Symfony 5, MySQL, Twig, Tailwind CSS, PHPStan",
      status: "archived",
      years: "2022",
      link: { url: "https://github.com/jgautrais/toutcourt", label: "Voir sur GitHub" },
    },
  ],
};
