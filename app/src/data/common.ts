// Facts shared by every language, read at build time only.
// Nothing here is a text: texts live in fr.ts / en.ts.

export const COMMON = {
  // Start of the career, and start as a developer (1 January of the year):
  // the résumé recomputes both counts in the browser. The career is rounded
  // down, the developer years up.
  careerStart: "2013-02-01",
  developerStart: "2022-01-01",
  // Year and month only, on purpose: this source is published. The résumé
  // shows the age computed from it at build time, never this value.
  birthMonth: "1990-05",
};
