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

export type Experience = {
  id: string;
  role: string;
  company: string;
  place: string;
  start: number; // year
  end: number | null; // year, null = ongoing
  summary: string; // one line, for the home page
  bullets: string[];
  tech: string[];
  main: boolean; // shown on the home page (the first ones of the list)
};

export type Data = {
  profile: string;
  experiences: Experience[];
  skills: { id: string; label: string; items: string[] }[];
  education: { id: string; school: string; place: string; year: number; lines: string[] }[];
  languages: { id: string; name: string; level: string }[];
  hobbies: { id: string; name: string }[];
  projects: Project[];
};

export const fr: Data = {
  profile:
    "Développeur fullstack, ingénieur agronome de formation, reconverti dans le web en 2021. J'aime comprendre le besoin des utilisateurs avant d'écrire du code, remonter à l'origine des bugs et automatiser ce qui se répète. Aujourd'hui chez Terascop (Node.js, Vue.js, cloud OVH).",
  experiences: [
    {
      id: "terascop",
      role: "Développeur Fullstack",
      company: "Terascop",
      place: "Lyon",
      start: 2026,
      end: null,
      summary: "Applications web Node.js et Vue.js, infrastructure OVH, CI/CD GitHub, agents IA (Claude Code, Codex).",
      bullets: [
        "Développement d'applications web avec Node.js et Vue.js",
        "Gestion d'une infrastructure basée sur le cloud OVH",
        "Mise en oeuvre de pipelines CI/CD sur GitHub",
        "Travail avec agents IA : Claude Code et Codex",
      ],
      tech: ["Docker", "Vue.js", "Node.js"],
      main: true,
    },
    {
      id: "phealing",
      role: "Développeur Fullstack",
      company: "Phealing",
      place: "Lyon",
      start: 2024,
      end: 2026,
      summary: "Applications web et Electron, architecture AWS (Lambda, DynamoDB, S3), tests, CI/CD GitLab.",
      bullets: [
        "Développement d'applications web et natives avec Electron",
        "Gestion d'une architecture basée sur AWS. Principaux services utilisés : Lambda, State Machines, DynamoDB, S3, CloudWatch",
        "Mise en place de tests unitaires et de tests d'intégration",
        "Mise en oeuvre de pipelines CI/CD sur GitLab",
      ],
      tech: ["TypeScript", "Vue.js", "Node.js"],
      main: true,
    },
    {
      id: "tcm",
      role: "Développeur Fullstack",
      company: "TheCodingMachine",
      place: "Lyon",
      start: 2022,
      end: 2024,
      summary: "Développement web PHP, Laravel, Node.js, React avec Docker ; ateliers de conception et spécifications.",
      bullets: [
        "Développement web avec Docker",
        "Animation d'ateliers de conception et de COMOP",
        "Rédaction de spécifications techniques et fonctionnelles",
      ],
      tech: ["PHP", "Laravel", "Node.js", "React"],
      main: true,
    },
    {
      id: "staphyt",
      role: "Ingénieur Homologation",
      company: "Staphyt Regulatory",
      place: "Lyon",
      start: 2015,
      end: 2021,
      summary: "Homologation de produits phytosanitaires en Europe.",
      bullets: ["Coordination de projets européens pour le développement et l'homologation de produits phytosanitaires"],
      tech: [],
      main: false,
    },
    {
      id: "syngenta",
      role: "Gestionnaire de données",
      company: "Syngenta",
      place: "Saint-Quentin-en-Yvelines",
      start: 2014,
      end: 2015,
      summary: "Gestion de données réglementaires.",
      bullets: [],
      tech: [],
      main: false,
    },
  ],
  skills: [
    { id: "front", label: "Front", items: ["React", "Vue.js", "TypeScript"] },
    { id: "back", label: "Back", items: ["Node.js", "Laravel", "PHP"] },
    { id: "cloud", label: "Cloud / données", items: ["AWS (Lambda, DynamoDB, S3)", "MySQL", "PostgreSQL"] },
    { id: "devops", label: "Outils / DevOps", items: ["Docker", "GitLab CI/CD"] },
  ],
  education: [
    {
      id: "wcs",
      school: "Wild Code School",
      place: "Lyon",
      year: 2021,
      lines: ["Formation Développeur Web PHP/JavaScript", "Durée : 5 mois"],
    },
    {
      id: "esitpa",
      school: "ESITPA",
      place: "Rouen",
      year: 2013,
      lines: ["École d'Ingénieurs en Agronomie", "Durée : 5 ans"],
    },
  ],
  languages: [
    { id: "fr", name: "Français", level: "Langue maternelle" },
    { id: "en", name: "Anglais", level: "C1 / Courant" },
  ],
  hobbies: [
    { id: "piano", name: "Piano" },
    { id: "climbing", name: "Escalade" },
    { id: "hiking", name: "Randonnée" },
    { id: "chess", name: "Échecs" },
  ],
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
