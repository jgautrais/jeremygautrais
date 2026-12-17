// Site content as data, English (a translation of fr.ts). Same ids, same
// fields as the French file: the build fails otherwise.

import type { Data } from "./fr.ts";

export const en: Data = {
  projects: [
    {
      id: "matchpoint",
      name: "Match Point",
      pitch: "Real tennis points turned into minimalist posters you can export as images.",
      why: "I love tennis, and I wanted to see a point differently from a table of statistics.",
      did: "Solo. Draws a real point at random (Match Charting Project data), match search, palettes by surface, colour by shot type or by player, line width by speed, Canvas and SVG export.",
      stack: "JavaScript (ES modules, no framework), Canvas, SVG, Docker, nginx",
      challenge:
        "Rebuilding the trajectory of every shot from the match notation; a home-made full-text search that tolerates typos (\"sverev\" finds Zverev) with aliases (\"rg\", \"uso\").",
      status: "online",
      years: "2026",
      link: { url: "https://matchpoint.jeremygautrais.fr", label: "Visit the site" },
    },
    {
      id: "lesmots",
      name: "Les Mots",
      pitch: "Find every French word hidden in 9 letters.",
      why: "I love reading and wordplay.",
      did: "Solo. Daily grid, game history, statistics, dark theme.",
      stack: "AdonisJS 6 (TypeScript), Inertia, Vue 3, PostgreSQL, Japa",
      challenge: "A scheduled task generates the grids every night from the Grammalecte dictionary.",
      status: "online",
      years: "since 2023",
      link: { url: "https://lesmots.jeremygautrais.fr", label: "Visit the site" },
    },
    {
      id: "aest",
      name: "Aest",
      pitch: "Practise estimating by eye how much of a leaf is hit by a disease.",
      why: "To recreate a training tool from my agronomy studies, where you learn to judge by eye the leaf area affected by a disease.",
      did: "Solo. 400-cell grid, estimate, error, statistics. Rewritten in Svelte in 2026.",
      stack: "Svelte 5, Tailwind CSS 4, Vitest",
      challenge: "Pure game logic, fully tested.",
      status: "online",
      years: "2022, rewritten in 2026",
      link: { url: "https://aest.jeremygautrais.fr", label: "Visit the site" },
    },
    {
      id: "toutcourt",
      name: "Tout court",
      pitch: "Tennis court booking.",
      why: "Final exam of the Wild Code School, built in 3 days.",
      did: "One-hour slots, monthly calendar, user accounts, admin area.",
      stack: "Symfony 5, MySQL, Twig, Tailwind CSS, PHPStan",
      status: "archived",
      years: "2022",
      link: { url: "https://github.com/jgautrais/toutcourt", label: "View on GitHub" },
    },
  ],
};
