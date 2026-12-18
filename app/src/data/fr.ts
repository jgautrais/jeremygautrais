// Site content as data, French (the reference text). Edited once here, read by
// the home page and, later, the résumé. src/data/en.ts must have exactly the
// same structure (same ids, same fields): the build checks it.
// Labels and page chrome live in src/i18n/, not here.

export type Project = {
  id: string;
  name: string;
  pitch: string;
  context: string;
  did: string;
  stack: string;
  challenge?: string; // optional, but present in both languages or in none
  status: "online" | "archived";
  years: string;
  link?: { url: string; label: string }; // the site, when there is one (absent for Tout court)
  repo: { url: string; label: string }; // source code on GitHub; shown on the résumé when there is no site
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  place: string;
  start: number; // year
  end: number | null; // year, null = ongoing
  summary: string; // one line, for the home page (may be empty)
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
    "Développeur fullstack basé à Lyon, diplômé en agronomie. Après 8 ans dans ce secteur, je me suis reconverti dans le développement web en 2021. Je travaille aujourd'hui chez Terascop sur des applications web en Node.js et Vue.js.",
  experiences: [
    {
      id: "terascop",
      role: "Développeur Fullstack",
      company: "Terascop",
      place: "Lyon",
      start: 2026,
      end: null,
      summary: "Développement d'applications web en Node.js et Vue.js, et gestion de l'infrastructure sur le cloud OVH.",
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
      summary: "Développement d'applications web et Electron, sur une architecture AWS.",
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
      summary: "Développement web en PHP/Laravel et React, et animation d'ateliers de conception.",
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
      summary: "Coordination de projets européens d'homologation de produits phytosanitaires.",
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
      summary: "",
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
      id: "troisfrancs",
      name: "Trois Francs",
      pitch: "« Trois Francs » est une application de budget auto-hébergée : comptes, opérations, virements, catégories et budgets.",
      context: "Projet personnel autour de la gestion de mon budget, commencé en 2026.",
      did: "J'ai réalisé l'application seul. Elle existe en français et en anglais, se déploie avec une seule image Docker, et a une documentation et une démo en ligne.",
      stack: "Svelte 5, Bun, Hono, Drizzle, PostgreSQL, Better Auth, Docker",
      challenge: "Le solde prévisionnel d'un compte tient compte des opérations prévues et de ce qu'il reste des budgets jusqu'à la date choisie.",
      status: "online",
      years: "2026",
      link: { url: "https://troisfrancs-demo.jeremygautrais.fr", label: "Essayer la démo" },
      repo: { url: "https://github.com/jgautrais/troisfrancs", label: "Code sur GitHub" },
    },
    {
      id: "matchpoint",
      name: "Match Point",
      pitch: "« Match Point » est une application web qui transforme de vrais points de tennis en affiches, à partir des données du Match Charting Project.",
      context: "Projet personnel autour du tennis, commencé en 2026.",
      did: "J'ai réalisé l'application seul. Elle tire un point au hasard ou retrouve un match par recherche. On peut changer la palette selon la surface, colorer les coups par type ou par joueur, puis exporter l'affiche en image ou en SVG.",
      stack: "JavaScript (ES modules, sans framework), Canvas, SVG, Docker, nginx",
      challenge:
        "Les données décrivent chaque coup avec une notation codée, qu'il a fallu traduire en trajectoires sur le court. J'ai aussi écrit une recherche qui tolère les fautes de frappe.",
      status: "online",
      years: "2026",
      link: { url: "https://matchpoint.jeremygautrais.fr", label: "Voir le site" },
      repo: { url: "https://github.com/jgautrais/matchpoint", label: "Code sur GitHub" },
    },
    {
      id: "lesmots",
      name: "Les Mots",
      pitch: "« Les Mots » est un jeu dont le but est de trouver tous les mots possibles avec 9 lettres tirées au hasard.",
      context: "Projet personnel autour des jeux de lettres, commencé en 2023.",
      did: "J'ai réalisé le jeu seul. Une nouvelle grille est proposée chaque jour, et le jeu garde l'historique des parties et des statistiques.",
      stack: "AdonisJS 6 (TypeScript), Inertia, Vue 3, PostgreSQL, Japa",
      challenge: "Les grilles sont générées chaque nuit par une tâche planifiée, à partir du dictionnaire Grammalecte.",
      status: "online",
      years: "depuis 2023",
      link: { url: "https://lesmots.jeremygautrais.fr", label: "Voir le site" },
      repo: { url: "https://github.com/jgautrais/lesmots", label: "Code sur GitHub" },
    },
    {
      id: "aest",
      name: "Aest",
      pitch: "« Aest » est un outil d'entraînement à l'évaluation visuelle des maladies des plantes.",
      context: "Il reproduit un outil utilisé en pathologie végétale, que j'ai connu pendant mes études d'agronomie.",
      did: "J'ai réalisé l'outil seul en 2022, puis je l'ai réécrit en Svelte en 2026. Une grille de 400 cellules montre une part de surface atteinte. L'utilisateur l'estime, et l'outil calcule l'écart et garde des statistiques.",
      stack: "Svelte 5, Tailwind CSS 4, Vitest",
      challenge: "J'ai séparé la logique du jeu de l'interface, ce qui permet de la tester.",
      status: "online",
      years: "2022, réécrit en 2026",
      link: { url: "https://aest.jeremygautrais.fr", label: "Voir le site" },
      repo: { url: "https://github.com/jgautrais/aest", label: "Code sur GitHub" },
    },
    {
      id: "toutcourt",
      name: "Tout court",
      pitch: "« Tout court » reproduit un système simplifié de réservation de courts de tennis.",
      context: "Réalisé en 3 jours pour l'examen final de ma formation à la Wild Code School.",
      did: "L'application gère des créneaux d'une heure, un calendrier mensuel, des comptes utilisateurs et un espace d'administration.",
      stack: "Symfony 5, MySQL, Twig, Tailwind CSS, PHPStan",
      status: "archived",
      years: "2022",
      repo: { url: "https://github.com/jgautrais/toutcourt", label: "Code sur GitHub" },
    },
  ],
};
