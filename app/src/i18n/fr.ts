import type { Messages } from "./en.ts";

export const fr: Messages = {
  person: {
    jobTitle: "Développeur web fullstack",
  },
  nav: {
    main: "Menu principal",
    projects: "Projets",
    resume: "Résumé",
    illustration: "Illustrations",
    contact: "Contact",
    theme: "Changer de thème",
    language: "Langue",
  },
  index: {
    meta: {
      title: "Jérémy Gautrais — Développeur web fullstack",
      description:
        "Jérémy Gautrais, développeur web fullstack à Lyon. Vue.js, Node.js, TypeScript. Introduction, projets et CV.",
      ogDescription: "Développeur web fullstack à Lyon. Vue.js, Node.js, TypeScript. Introduction, projets et CV.",
    },
    hero: {
      label: "LYON",
      title: '<span class="accent">Développeur</span><br />web fullstack',
      photoAlt: "Portrait de Jérémy Gautrais",
      cv: "CV",
    },
    introduction: {
      label: "INTRODUCTION",
      title: "Introduction",
      p1: "J'ai découvert l'algorithmique pendant mes études d'ingénieur agronome. Ça m'a tout de suite plu, mais j'ai d'abord suivi la voie que j'avais choisie, et travaillé plusieurs années dans l'agronomie. En 2021, j'ai décidé d'en faire mon métier et je me suis reconverti dans le développement web.",
      p2: "Ce qui me plaît, c'est de comprendre ce dont les gens ont vraiment besoin avant d'écrire une ligne de code. C'est aussi de remonter jusqu'à l'origine d'un bug, même quand il se cache bien, et d'automatiser ce qui se répète pour que personne n'ait à le refaire à la main. Mon passé dans l'agronomie m'y aide : j'ai l'habitude de parler avec les métiers, et j'explique mes choix techniques par ce qu'ils leur apportent.",
      p3: "J'apprends vite et je sais avancer seul, en allant chercher la bonne personne quand une décision ne m'appartient pas. Je garde une vue d'ensemble du produit sans lâcher les détails. Quand un sujet se complique, je le découpe jusqu'à ce qu'il redevienne simple.",
      p4: "À côté, je fais des illustrations en voxel : un peu comme des Lego, avec des possibilités infinies. J'y cherche la même chose que dans le code : une bonne composition, des couleurs justes et le plus de simplicité possible.",
      p5: "Je suis aujourd'hui développeur fullstack chez Terascop.",
    },
    projects: {
      label: "PROJETS",
      title: "Projets",
      why: "Pourquoi",
      did: "Ce que j'ai fait",
      stack: "Stack",
      challenge: "Défi",
      status: { online: "en ligne", archived: "archivé" },
    },
    experience: {
      label: "EXPÉRIENCE",
      title: "Expérience",
      full: "CV complet →",
    },
  },
  resume: {
    meta: {
      title: "Résumé — Jérémy Gautrais",
      description:
        "Résumé de Jérémy Gautrais, développeur web fullstack à Lyon : expérience, compétences, projets, formation et langues.",
      ogDescription: "Résumé d'un développeur web fullstack à Lyon : expérience, compétences, projets, formation.",
    },
    title: "Résumé",
    city: "Lyon, France",
    age: "{age} ans",
    email: "E-mail",
    emailNoScript: "Activez JavaScript pour afficher l'adresse.",
    present: "auj.",
    print: "Imprimer / Enregistrer en PDF",
    years: '<span data-years-since="{since}">{years}</span> ans d\'expérience, dont développeur depuis {devSince}',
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
      title: "Mentions légales — Jérémy Gautrais",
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
      body: '<p>Les textes, illustrations, photo et CV de ce site sont © Jérémy Gautrais, tous droits réservés. Toute reproduction sans autorisation préalable est interdite.</p><p>Polices : Inter (Rasmus Andersson) et JetBrains Mono (JetBrains), sous licence SIL Open Font License 1.1.</p>',
    },
  },
  contact: {
    label: "CONTACT",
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
