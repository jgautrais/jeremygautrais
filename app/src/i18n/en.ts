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
        "Jérémy Gautrais, fullstack web developer in Lyon, France. Vue.js, Node.js, TypeScript. Introduction, projects and CV.",
      ogDescription: "Fullstack web developer in Lyon. Vue.js, Node.js, TypeScript. Introduction, projects and CV.",
    },
    hero: {
      label: "LYON",
      title: 'Fullstack<br />web <span class="accent">developer</span>',
      photoAlt: "Portrait of Jérémy Gautrais",
      cv: "CV",
    },
    introduction: {
      label: "INTRODUCTION",
      title: "Introduction",
      p1: "I discovered algorithms during my agronomy engineering studies. I liked it right away, but I first followed the path I had chosen and worked in agronomy for several years. In 2021, I decided to make it my career and retrained as a web developer.",
      p2: "What I enjoy is understanding what people really need before writing a line of code. It is also tracing a bug back to its origin, even when it hides well, and automating whatever repeats so that nobody has to redo it by hand. My agronomy background helps: I am used to talking with the people who run the business, and I explain my technical choices by what they bring them.",
      p3: "I learn fast and I can work on my own, going to the right person when a decision is not mine to make. I keep the big picture of the product without letting go of the details. When a topic gets complicated, I split it up until it becomes simple again.",
      p4: "On the side, I make voxel illustrations: a bit like Lego, with endless possibilities. I look for the same thing as in code: a good composition, the right colors and as much simplicity as possible.",
      p5: "Today I am a fullstack developer at Terascop.",
    },
    projects: {
      label: "PROJECTS",
      title: "Projects",
      why: "Why",
      did: "What I did",
      stack: "Stack",
      challenge: "Challenge",
      status: { online: "online", archived: "archived" },
    },
    experience: {
      label: "EXPERIENCE",
      title: "Experience",
      full: "Full résumé →",
    },
  },
  resume: {
    meta: {
      title: "Résumé — Jérémy Gautrais",
      description:
        "Résumé of Jérémy Gautrais, fullstack web developer in Lyon, France: experience, skills, projects, education and languages.",
      ogDescription: "Résumé of a fullstack web developer in Lyon: experience, skills, projects, education.",
    },
    title: "Résumé",
    city: "Lyon, France",
    age: "{age} years old",
    email: "E-mail",
    emailNoScript: "Enable JavaScript to see the address.",
    present: "present",
    print: "Print / Save as PDF",
    years: '<span data-years-since="{since}">{years}</span> years of experience, including as a developer since {devSince}',
    profile: { label: "PROFILE", title: "Profile" },
    experience: { label: "EXPERIENCE", title: "Experience", tech: "Technologies" },
    skills: { label: "SKILLS", title: "Skills" },
    projects: { label: "PROJECTS", title: "Projects" },
    education: { label: "EDUCATION", title: "Education" },
    languages: { label: "LANGUAGES", title: "Languages" },
    hobbies: { label: "INTERESTS", title: "Interests" },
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
    label: "CONTACT",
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
