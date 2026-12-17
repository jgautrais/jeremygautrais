// Facts shared by every language, read at build time only.
// Nothing here is a text: texts live in fr.ts / en.ts.

export const COMMON = {
  // Start of the career: the résumé recomputes the years of experience from
  // it in the browser. Developer start: shown as a year.
  careerStart: "2013-02-01",
  developerStartYear: 2022,
  // Year and month only, on purpose: this source is published. The résumé
  // shows the age computed from it at build time, never this value.
  birthMonth: "1990-05",
  // The e-mail address is never written whole: the page joins the parts in
  // the browser (user + "@" + domain + "." + tld).
  email: { user: "contact", domain: "jeremygautrais", tld: "fr" },
};
