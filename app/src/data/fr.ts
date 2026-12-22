// Site content as data, French (the reference text). Edited once here, read by
// the home page and, later, the résumé. src/data/en.ts must have exactly the
// same structure (same ids, same fields): the build checks it.
// Labels and page chrome live in src/i18n/, not here.

export type Project = {
  id: string;
  name: string;
  pitch: string; // the sentence shown under the name
  stack: string;
  context?: string; // only shown for Tout court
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
      pitch: "Une application de budget auto-hébergée\u00a0: comptes, opérations, virements, catégories et budgets.",
      stack: "Svelte 5, Bun, Hono, Drizzle, PostgreSQL, Better Auth, Docker",
      link: { url: "https://troisfrancs-demo.jeremygautrais.fr", label: "Essayer la démo" },
      repo: { url: "https://github.com/jgautrais/troisfrancs", label: "Code sur GitHub" },
    },
    {
      id: "matchpoint",
      name: "Match Point",
      pitch: "Une application web qui transforme de vrais points de tennis en affiches, à partir des données du Match Charting Project.",
      stack: "JavaScript (ES modules, sans framework), Canvas, SVG, Docker, nginx",
      link: { url: "https://matchpoint.jeremygautrais.fr", label: "Voir le site" },
      repo: { url: "https://github.com/jgautrais/matchpoint", label: "Code sur GitHub" },
    },
    {
      id: "lesmots",
      name: "Les Mots",
      pitch: "Un jeu dont le but est de trouver tous les mots possibles avec 9 lettres tirées au hasard.",
      stack: "AdonisJS 6 (TypeScript), Inertia, Vue 3, PostgreSQL, Japa",
      link: { url: "https://lesmots.jeremygautrais.fr", label: "Voir le site" },
      repo: { url: "https://github.com/jgautrais/lesmots", label: "Code sur GitHub" },
    },
    {
      id: "aest",
      name: "Aest",
      pitch: "Un outil d'entraînement à l'évaluation visuelle des maladies des plantes.",
      stack: "Svelte 5, Tailwind CSS 4, Vitest",
      link: { url: "https://aest.jeremygautrais.fr", label: "Voir le site" },
      repo: { url: "https://github.com/jgautrais/aest", label: "Code sur GitHub" },
    },
    {
      id: "toutcourt",
      name: "Tout court",
      pitch: "Reproduit un système simplifié de réservation de courts de tennis.",
      context: "Réalisé en 3 jours pour l'examen final de ma formation à la Wild Code School.",
      stack: "Symfony 5, MySQL, Twig, Tailwind CSS, PHPStan",
      repo: { url: "https://github.com/jgautrais/toutcourt", label: "Code sur GitHub" },
    },
  ],
};
