import type { Messages } from "./en.ts";

export const fr: Messages = {
  person: {
    jobTitle: "Développeur web fullstack",
  },
  nav: {
    main: "Menu principal",
    projects: "Projets",
    resume: "CV",
    illustration: "Illustrations",
    contact: "Contact",
    theme: "Changer de thème",
    language: "Langue",
  },
  index: {
    meta: {
      title: "Jérémy Gautrais, développeur web fullstack",
      description:
        "Jérémy Gautrais, développeur web fullstack à Lyon.",
      ogDescription: "Jérémy Gautrais, développeur web fullstack à Lyon.",
    },
    hero: {
      role: "Développeur web fullstack à Lyon",
      photoAlt: "Portrait de Jérémy Gautrais",
      cv: "CV",
    },
    introduction: {
      title: "Parcours",
      p1: "Je suis diplômé en agronomie. C'est pendant mes études, avec un cours d'algorithmique, que j'ai découvert la programmation. Après avoir travaillé 8 ans dans l'agronomie, j'ai décidé de changer de carrière et je me suis reconverti dans le développement web en 2021, à la Wild Code School.",
      p2: "À côté, je fais du voxel et occasionnellement du dessin vectoriel. J'aime tout ce qui est rétro, minimaliste et low-poly.",
    },
    projects: {
      title: "Projets",
      posters: "Trois affiches de matchs entre Roger Federer et Rafael Nadal",
      poster: "Affiche d'un point entre Federer et Nadal, {point}",
      budgets: "Trois Francs : liste des budgets par catégorie, avec ce qui est consommé et ce qui reste",
      grid: "Grille de lettres",
      aest: {
        cells: "Grille de 400 cellules, en partie noires",
        ask: "Estimez le pourcentage de carrés noirs.",
        guess: "Surface noircie en % :",
        submit: "Valider",
        next: "Nouvelle estimation",
        mine: "Votre estimation :",
        real: "Valeur réelle :",
      },
    },
    experience: {
      title: "Expérience",
      full: "CV complet",
      range: "{start} à {end}",
      since: "Depuis {start}",
    },
  },
  resume: {
    meta: {
      title: "CV Jérémy Gautrais",
      description:
        "CV de Jérémy Gautrais, développeur web fullstack à Lyon.",
      ogDescription: "CV de Jérémy Gautrais, développeur web fullstack à Lyon.",
    },
    title: "CV",
    city: "Lyon, France",
    age: "{age} ans",
    present: "auj.",
    print: "Imprimer / Enregistrer en PDF",
    years: '<span data-years-since="{since}">{years}</span> ans d\'expérience, dont <span data-years-since="{devSince}" data-round="up">{devYears}</span> en tant que développeur',
    profile: { label: "PROFIL", title: "Profil" },
    experience: { label: "EXPÉRIENCE", title: "Expérience", tech: "Technologies" },
    skills: { label: "COMPÉTENCES", title: "Compétences" },
    projects: { label: "PROJETS", title: "Projets" },
    education: { label: "FORMATION", title: "Formation" },
    languages: { label: "LANGUES", title: "Langues" },
    hobbies: { label: "LOISIRS", title: "Loisirs" },
  },
  illustration: {
    meta: {
      title: "Illustration, voxel art et dessin vectoriel par Jérémy Gautrais",
      description:
        "Illustrations voxel, vectorielles et pixel art de Jérémy Gautrais.",
      ogDescription: "Illustrations voxel, vectorielles et pixel art de Jérémy Gautrais.",
    },
    title: "Illustration",
    intro: "Voxel art et dessin vectoriel. Cliquez sur une image pour l'afficher en grand.",
    cta: "Je prends des commandes d'illustration.",
    ctaLink: "Écrivez-moi",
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
    alt: "{title}, illustration {category} par Jérémy Gautrais",
    categories: {
      voxel: "voxel",
      vector: "vectorielle",
      pixel: "pixel art",
    },
  },
  footer: {
    legal: "Mentions légales",
  },
  legal: {
    meta: {
      title: "Mentions légales, Jérémy Gautrais",
      description: "Mentions légales de jeremygautrais.fr : éditeur, hébergeur, données personnelles et propriété intellectuelle.",
      ogDescription: "Mentions légales de jeremygautrais.fr.",
    },
    title: "Mentions légales",
    updated: "Dernière mise à jour : 8 décembre 2026",
    note: "La version française fait foi ; la version anglaise en est une traduction.",
    publisher: {
      title: "Éditeur",
      body: '<p>Ce site personnel, à caractère non professionnel, est édité par Jérémy Gautrais, également directeur de la publication.</p><p>Contact : via le <a href="{{PREFIX}}/#contact">formulaire de contact</a> du site.</p><p>Conformément à l\'article 1-1 de la loi n° 2004-575 du 21 juin 2004 (LCEN), aucune adresse postale ni aucun numéro de téléphone n\'est indiqué.</p>',
    },
    host: {
      title: "Hébergeur",
      body: "<address>OVH SAS<br />2 rue Kellermann<br />59100 Roubaix, France</address>",
    },
    data: {
      title: "Données personnelles",
      body: '<p><strong>Formulaire de contact.</strong> Les informations saisies (nom, e-mail, message) servent uniquement à vous répondre. Elles sont transmises par e-mail via un prestataire de messagerie (Infomaniak) et ne sont ni vendues ni partagées.</p><p><strong>Mesure d\'audience.</strong> Le site utilise un outil auto-hébergé, sans cookie, qui produit des statistiques anonymes de fréquentation. Aucune donnée n\'est transmise à des tiers et elles sont conservées 12 mois au maximum. Pour vous y opposer, activez la protection contre le pistage de votre navigateur ou bloquez les scripts.</p><p><strong>Cookies.</strong> Ce site ne dépose aucun cookie.</p><p><strong>Vos droits.</strong> Vous disposez d\'un droit d\'accès, de rectification, d\'effacement et d\'opposition. Pour l\'exercer, utilisez le <a href="{{PREFIX}}/#contact">formulaire de contact</a>. Vous pouvez aussi introduire une réclamation auprès de la <a href="https://www.cnil.fr" target="_blank" rel="noopener">CNIL</a>.</p>',
    },
    ip: {
      title: "Propriété intellectuelle",
      body: '<p>Les textes, illustrations, photo et CV de ce site sont © Jérémy Gautrais, tous droits réservés. Toute reproduction sans autorisation préalable est interdite.</p><p>Police : Hanken Grotesk (Hanken Design Co.), sous licence SIL Open Font License 1.1.</p>',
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
      sent: "Votre message a été envoyé. Merci.",
      invalid: "Vérifiez votre nom, votre e-mail et votre message (5 caractères minimum).",
      limited: "Trop de messages. Réessayez plus tard.",
      error: "Une erreur est survenue. Réessayez plus tard.",
    },
  },
};
