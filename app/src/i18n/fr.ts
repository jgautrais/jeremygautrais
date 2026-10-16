import type { Messages } from "./en.ts";

export const fr: Messages = {
  person: {
    jobTitle: "Développeur web fullstack",
  },
  nav: {
    illustration: "Illustration",
    language: "Langue",
  },
  index: {
    meta: {
      title: "Jérémy Gautrais — Développeur web fullstack",
      description:
        "Jérémy Gautrais, développeur web fullstack à Lyon. Vue.js, Node.js, TypeScript. Projets, savoir-être et CV.",
      ogDescription: "Développeur web fullstack. Vue.js, Node.js, TypeScript. Projets, compétences et CV.",
    },
    hero: {
      title: '<span class="accent">Développeur</span><br />web fullstack',
      photoAlt: "Portrait de Jérémy Gautrais",
      tagline: "Vue.js, Node.js, TypeScript. Je construis des produits de bout en bout. Basé à Lyon.",
      cv: "Télécharger mon CV",
      cvFile: "/cv/Jeremy_Gautrais_CV_FR.pdf",
      contact: "Me contacter",
      stack: "TypeScript · Vue.js · React · Node.js · PHP / Laravel · AWS · Docker · CI/CD · Agents IA",
    },
    skills: {
      title: "Ma façon de travailler",
      learn: {
        title: "J'apprends vite",
        text: "Nouvel outil ou nouveau domaine, je monte vite en compétence. J'aime apprendre sur le terrain.",
      },
      ownership: {
        title: "Je suis autonome",
        text: "Je sais ce qui relève de ma décision. Quand ce n'est pas le cas, je m'adresse à la bonne personne.",
      },
      bigPicture: {
        title: "J'ai une vision d'ensemble",
        text: "Je garde en tête le produit dans sa globalité, sans négliger les détails.",
      },
      change: {
        title: "Je fais bouger les choses",
        text: "Je n'attends pas qu'on me le demande. Je propose des changements qui améliorent la vie des utilisateurs et des équipes.",
      },
      problems: {
        title: "Je résous les problèmes",
        text: "Quand un sujet se complique, je le découpe en petites étapes jusqu'à ce qu'il soit clair.",
      },
      business: {
        title: "Je parle le langage métier",
        text: "J'explique mes choix techniques par ce qu'ils apportent à l'entreprise, pas seulement au code.",
      },
    },
    projects: {
      title: "Projets web",
      matchpoint:
        "Une application web qui transforme de vrais points gagnants de matchs de tennis en affiches minimalistes, personnalisables et exportables en image.",
      lesmots: "Un jeu où il faut trouver tous les mots français cachés dans neuf lettres tirées au hasard.",
      aest: "Un outil d'entraînement à l'évaluation visuelle des maladies des cultures.",
      toutcourt: "Un système simple de réservation de courts de tennis, réalisé en trois jours pour mon projet de formation.",
    },
    teaser: {
      title: "Illustration",
      link: "Voxel & vectoriel →",
    },
  },
  illustration: {
    meta: {
      title: "Illustration — Voxel art et dessin vectoriel par Jérémy Gautrais",
      description:
        "Une galerie d'illustrations voxel, vectorielles et pixel art par Jérémy Gautrais : petits mondes en 3D, scènes low-poly et flat design.",
      ogDescription: "Illustrations voxel, vectorielles et pixel art : petits mondes en 3D et scènes en flat design.",
    },
    title: "Illustration",
    intro: "Voxel art et dessin vectoriel. Mondes miniatures, scènes low-poly, flat design. Cliquez sur une image pour l'afficher en grand.",
    cta: "Envie d'une illustration sur mesure ?",
    ctaLink: "Parlez-moi de votre idée ↓",
    instagram: "Suivez mes dernières créations sur Instagram :",
    filters: {
      label: "Filtrer par catégorie",
      all: "Tout",
      voxel: "Voxel",
      vector: "Vectoriel",
      pixel: "Pixel",
    },
    lightbox: {
      label: "Visionneuse d'images",
      close: "Fermer",
      previous: "Précédente",
      next: "Suivante",
    },
    alt: "{title} — illustration {category} par Jérémy Gautrais",
    teaserAlt: "{title} — illustration {category}",
    categories: {
      voxel: "voxel",
      vector: "vectorielle",
      pixel: "pixel art",
    },
  },
  contact: {
    title: "Écrivez-moi",
    introIndex: "Un recrutement, une question ? Envoyez-moi un message.",
    introIllustration: "Une idée d'illustration, une question ? Envoyez-moi un message.",
    name: "Nom",
    email: "E-mail",
    message: "Message",
    send: "Envoyer le message",
    status: {
      sending: "Envoi…",
      sent: "Merci ! Votre message a bien été envoyé.",
      invalid: "Vérifiez votre nom, votre e-mail et votre message (5 caractères minimum).",
      limited: "Trop de messages. Réessayez plus tard.",
      error: "Une erreur est survenue. Réessayez plus tard.",
    },
  },
};
