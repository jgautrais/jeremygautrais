// English texts, the reference locale: every other locale must have the same
// keys (checked at build time). Templates use them as {{t:path.to.key}}
// (escaped) or {{html:path.to.key}} (inserted as-is, for authored markup).

export const en = {
  person: {
    jobTitle: "Fullstack web developer",
  },
  nav: {
    illustration: "Illustration",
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
