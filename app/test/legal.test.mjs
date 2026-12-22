import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";

import { buildSite } from "./helpers.mjs";

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
};
const UPDATED = {
  en: /Last updated: (?<month>\p{L}+) (?<day>\d{1,2}), (?<year>\d{4})/u,
  fr: /Dernière mise à jour : (?<day>\d{1,2})(?:er)? (?<month>\p{L}+) (?<year>\d{4})/u,
};

describe("legal notice", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  it("credits the font the site ships, and no other", async () => {
    // "hanken-grotesk-600.woff2" -> "Hanken Grotesk"
    const files = await readdir(path.join(site.dir, "assets/fonts"));
    const families = [...new Set(files.map((file) => file.replace(/-\d+\.woff2$/, "")))].map((slug) =>
      slug.replace(/(^|-)(\w)/g, (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase()),
    );
    for (const locale of ["en", "fr"]) {
      const { text } = await site.page(locale, "legal.html");
      assert.equal(families.length, 1);
      assert.ok(text.includes(`${families[0]} (`), `${locale} names ${families[0]}`);
      assert.equal(text.match(/SIL Open Font License 1\.1/g)?.length, 1, `${locale} names one font licence`);
      assert.doesNotMatch(text, /\bInter\b|JetBrains/);
    }
  });

  it("gives the same date of last update in both languages", async () => {
    const dates = {};
    for (const locale of ["en", "fr"]) {
      const found = (await site.page(locale, "legal.html")).text.match(UPDATED[locale]);
      assert.ok(found, `${locale} states the date`);
      const { day, month, year } = found.groups;
      dates[locale] = [Number(year), MONTHS[locale].indexOf(month) + 1, Number(day)];
    }
    assert.deepEqual(dates.fr, dates.en);
    assert.ok(dates.en[1] > 0, "the month is a real one");
  });
});
