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
      title: "Jérémy Gautrais, fullstack web developer",
      description:
        "Jérémy Gautrais, fullstack web developer in Lyon, France.",
      ogDescription: "Jérémy Gautrais, fullstack web developer in Lyon, France.",
    },
    hero: {
      role: "Fullstack web developer in Lyon",
      photoAlt: "Portrait of Jérémy Gautrais",
      cv: "CV",
    },
    introduction: {
      title: "Background",
      p1: "I graduated in agronomy. I discovered programming during my studies, in an algorithms class. After working in agronomy for 8 years, I decided to change careers and retrained as a web developer in 2021, at Wild Code School.",
      p2: "I'm also a voxel artist and I produce vector art occasionally. I like everything low-poly, minimalistic and retro.",
    },
    projects: {
      title: "Projects",
      posters: "Three posters from matches between Roger Federer and Rafael Nadal",
      poster: "Poster of a point between Federer and Nadal, {point}",
      budgets: "Trois Francs: budgets by category, with what is spent and what remains",
      grid: "Letter grid",
      aest: {
        cells: "Grid of 400 cells, partly black",
        ask: "Try to guess the percentage of black squares.",
        guess: "Blackened area in %:",
        submit: "Submit",
        next: "New estimate",
        mine: "Your estimate:",
        real: "Actual is:",
      },
    },
    experience: {
      title: "Experience",
      full: "Full résumé",
      range: "{start} to {end}",
      since: "Since {start}",
    },
  },
  resume: {
    meta: {
      title: "Résumé, Jérémy Gautrais",
      description:
        "Résumé of Jérémy Gautrais, fullstack web developer in Lyon, France.",
      ogDescription: "Résumé of Jérémy Gautrais, fullstack web developer in Lyon, France.",
    },
    title: "Résumé",
    city: "Lyon, France",
    age: "{age} years old",
    present: "present",
    print: "Print / Save as PDF",
    years: '<span data-years-since="{since}">{years}</span> years of experience, including <span data-years-since="{devSince}" data-round="up">{devYears}</span> as a developer',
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
      title: "Illustration, voxel & vector art by Jérémy Gautrais",
      description:
        "Voxel, vector and pixel art by Jérémy Gautrais.",
      ogDescription: "Voxel, vector and pixel art by Jérémy Gautrais.",
    },
    title: "Illustration",
    intro: "Voxel and vector art. Click an image to view it full size.",
    cta: "I take illustration commissions.",
    ctaLink: "Write to me",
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
    alt: "{title}, {category} artwork by Jérémy Gautrais",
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
      title: "Legal notice, Jérémy Gautrais",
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
      body: '<p>The texts, illustrations, photo and CV on this site are © Jérémy Gautrais, all rights reserved. Any reproduction without prior authorization is prohibited.</p><p>Font: Hanken Grotesk (Hanken Design Co.), under the SIL Open Font License 1.1.</p>',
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
      sent: "Your message has been sent. Thank you.",
      invalid: "Please check your name, email and message (5 characters minimum).",
      limited: "Too many messages. Please try again later.",
      error: "Something went wrong. Please try again later.",
    },
  },
};

export type Messages = typeof en;
