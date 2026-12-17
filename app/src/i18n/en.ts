// English texts, the reference locale: every other locale must have the same
// keys (checked at build time). Templates use them as {{t:path.to.key}}
// (escaped) or {{html:path.to.key}} (inserted as-is, for authored markup).

export const en = {
  person: {
    jobTitle: "Fullstack web developer",
  },
  nav: {
    main: "Main menu",
    projects: "Projects",
    resume: "Résumé",
    illustration: "Illustrations",
    contact: "Contact",
    theme: "Switch theme",
    language: "Language",
  },
  index: {
    meta: {
      title: "Jérémy Gautrais — Fullstack web developer",
      description:
        "Jérémy Gautrais, fullstack web developer in Lyon, France. Vue.js, Node.js, TypeScript. Projects, soft skills and CV.",
      ogDescription: "Fullstack web developer. Vue.js, Node.js, TypeScript. Projects, skills and CV.",
    },
    hero: {
      title: 'Fullstack<br />web <span class="accent">developer</span>',
      photoAlt: "Portrait of Jérémy Gautrais",
      tagline: "Vue.js, Node.js, TypeScript. I ship products end to end. Based in Lyon.",
      cv: "Download my CV",
      cvFile: "/cv/Jeremy_Gautrais_CV.pdf",
      contact: "Contact me",
      stack: "TypeScript · Vue.js · React · Node.js · PHP / Laravel · AWS · Docker · CI/CD · AI agents",
    },
    skills: {
      title: "How I work",
      learn: {
        title: "I learn fast",
        text: "New tool or new field, I get up to speed fast. I like learning on the job.",
      },
      ownership: {
        title: "I take ownership",
        text: "I know what is mine to decide. When it is not, I ask the right person.",
      },
      bigPicture: {
        title: "I see the big picture",
        text: "I keep the whole product in mind, and I still care about the small details.",
      },
      change: {
        title: "I push for change",
        text: "I do not wait to be asked. I suggest changes that make life easier for users and teams.",
      },
      problems: {
        title: "I solve problems",
        text: "When a topic gets complicated, I split it into small steps until it is clear.",
      },
      business: {
        title: "I speak business",
        text: "I explain technical choices by what they bring to the business, not only to the code.",
      },
    },
    projects: {
      title: "Web projects",
      matchpoint:
        "A web app that turns real tennis match-winning rallies into minimalist, customizable posters you can tune and export as images.",
      lesmots: "A word game where you find every French word hidden in nine random letters.",
      aest: "A training tool to practice the visual assessment of plant crop diseases.",
      toutcourt: "A simple tennis-court booking system built in three days as my training project.",
    },
    teaser: {
      title: "Illustration",
      link: "Voxel & vector work →",
    },
  },
  illustration: {
    meta: {
      title: "Illustration — Voxel & vector art by Jérémy Gautrais",
      description:
        "A gallery of voxel, vector and pixel illustrations by Jérémy Gautrais — little 3D worlds, low-poly scenes and flat-design pieces.",
      ogDescription: "Voxel, vector and pixel illustrations — little 3D worlds and flat-design scenes.",
    },
    title: "Illustration",
    intro: "Voxel and vector art. Little worlds, low-poly scenes, flat design. Click an image to view it full size.",
    cta: "Want something drawn for you?",
    ctaLink: "Tell me about your idea ↓",
    instagram: "Follow my latest work on Instagram:",
    filters: {
      label: "Filter by category",
      all: "All",
      voxel: "Voxel",
      vector: "Vector",
      pixel: "Pixel",
    },
    lightbox: {
      label: "Image viewer",
      close: "Close",
      previous: "Previous",
      next: "Next",
    },
    // Image alt texts; {title} and {category} are filled per image.
    alt: "{title} — {category} artwork by Jérémy Gautrais",
    teaserAlt: "{title} — {category} artwork",
    categories: {
      voxel: "voxel",
      vector: "vector",
      pixel: "pixel",
    },
  },
  footer: {
    legal: "Legal notice",
  },
  legal: {
    meta: {
      title: "Legal notice — Jérémy Gautrais",
      description: "Legal notice of jeremygautrais.fr: publisher, hosting, personal data and intellectual property.",
      ogDescription: "Legal notice of jeremygautrais.fr.",
    },
    title: "Legal notice",
    updated: "Last updated: December 8, 2026",
    note: "The French version is the reference text; this English version is a translation of it.",
    publisher: {
      title: "Publisher",
      body: '<p>This personal, non-professional website is published by Jérémy Gautrais, who is also the publication director.</p><p>Contact: via the <a href="{{PREFIX}}/#contact">contact form</a> of the site.</p><p>In accordance with article 1-1 of French law no. 2004-575 of 21 June 2004 (LCEN), no postal address or phone number is given.</p>',
    },
    host: {
      title: "Hosting",
      body: "<address>OVH SAS<br />2 rue Kellermann<br />59100 Roubaix, France</address>",
    },
    data: {
      title: "Personal data",
      body: '<p><strong>Contact form.</strong> The information you enter (name, email, message) is used only to reply to you. It is sent by email through a mail provider (Infomaniak) and is not sold or shared.</p><p><strong>Audience measurement.</strong> The site uses a self-hosted tool, without cookies, that produces anonymous visit statistics. No data is sent to third parties and it is kept for 12 months at most. To object, enable your browser\'s tracking protection or block scripts.</p><p><strong>Cookies.</strong> This site does not set any cookie.</p><p><strong>Your rights.</strong> You have the right to access, rectify, erase your data and to object to its processing. To exercise them, use the <a href="{{PREFIX}}/#contact">contact form</a>. You can also lodge a complaint with the <a href="https://www.cnil.fr" target="_blank" rel="noopener">CNIL</a>.</p>',
    },
    ip: {
      title: "Intellectual property",
      body: '<p>The texts, illustrations, photo and CV on this site are © Jérémy Gautrais, all rights reserved. Any reproduction without prior authorization is prohibited.</p><p>Fonts: Inter (Rasmus Andersson) and JetBrains Mono (JetBrains), under the SIL Open Font License 1.1.</p>',
    },
  },
  contact: {
    title: "Get in touch",
    introIndex: "Hiring, or a question? Send me a message.",
    introIllustration: "An illustration idea? A question? Send me a message.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    // Status texts shown by the contact service client (data-msg-* overrides).
    status: {
      sending: "Sending…",
      sent: "Thanks! Your message is sent.",
      invalid: "Please check your name, email and message (5 characters minimum).",
      limited: "Too many messages. Please try again later.",
      error: "Something went wrong. Please try again later.",
    },
  },
};

export type Messages = typeof en;
