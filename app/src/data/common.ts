// Facts shared by every language, read at build time only.
// Nothing here is a text: texts live in fr.ts / en.ts.

export const COMMON = {
  // Start as a developer (1 January of the year): the résumé recomputes the
  // years of experience from it in the browser, rounded up.
  developerStart: "2022-01-01",
  // Year and month only, on purpose: this source is published. The résumé
  // shows the age computed from it at build time, never this value.
  birthMonth: "1990-05",
};
