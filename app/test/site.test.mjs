import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";

import { buildSite, projectCopy, runBuild } from "./helpers.mjs";

const PAGES = ["index.html", "illustration.html", "legal.html"];
const SITE = "https://jeremygautrais.fr";
const URL_OF = { en: "/", fr: "/fr/" };
const pagePath = (locale, name) => `${URL_OF[locale]}${name === "index.html" ? "" : name}`;

describe("built site", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const locale of ["en", "fr"]) {
    for (const name of PAGES) {
      it(`produces ${locale} ${name}`, async () => {
        const page = await site.page(locale, name);
        assert.ok(page.title, "page has a title");
        assert.equal(page.find("html")[0].attrs.lang, locale);
      });
    }
  }

  it("writes page titles without an em dash and with the metadata descriptions", async () => {
    for (const locale of ["en", "fr"]) {
      for (const name of [...PAGES, "resume.html"]) {
        const html = await site.read(path.join(locale === "en" ? "" : locale, name));
        assert.doesNotMatch(html.match(/<title>[^<]*<\/title>/)[0], /—/, `${locale} ${name} title`);
        assert.doesNotMatch(html.match(/og:title" content="[^"]*"/)[0], /—/, `${locale} ${name} og:title`);
      }
    }
    assert.doesNotMatch(await site.read("404.html"), /<title>[^<]*—/);
    const meta = async (locale, name, key) =>
      (await site.read(path.join(locale === "en" ? "" : locale, name))).match(key)?.[1];
    const desc = /name="description"\s+content="([^"]*)"/;
    assert.equal(await meta("fr", "index.html", desc), "Jérémy Gautrais, développeur web fullstack à Lyon.");
    assert.equal(await meta("en", "index.html", desc), "Jérémy Gautrais, fullstack web developer in Lyon, France.");
    assert.equal(await meta("fr", "resume.html", desc), "CV de Jérémy Gautrais, développeur web fullstack à Lyon.");
    assert.equal(await meta("en", "resume.html", desc), "Résumé of Jérémy Gautrais, fullstack web developer in Lyon, France.");
    assert.match((await site.read("fr/index.html")), /<title>Jérémy Gautrais, développeur web fullstack<\/title>/);
    assert.match((await site.read("index.html")), /<title>Jérémy Gautrais, fullstack web developer<\/title>/);
  });

  it("lists every illustration in the gallery", async () => {
    const manifest = JSON.parse(await site.read("data/illustrations.json"));
    const page = await site.page("en", "illustration.html");
    assert.ok(manifest.length > 0);
    const linked = page.find("li", { "data-category": /./ }).map((li) => li.html.match(/<a href="([^"]*)"/)[1]);
    assert.deepEqual(linked.sort(), manifest.map((item) => item.full.jpg).sort());
  });

  it("lists every page with its language alternatives in the sitemap", async () => {
    const sitemap = await site.read("sitemap.xml");
    for (const locale of ["en", "fr"]) {
      for (const name of PAGES) {
        const entry = sitemap.split("<url>").find((e) => e.includes(`<loc>${SITE}${pagePath(locale, name)}</loc>`));
        assert.ok(entry, `${locale} ${name} is in the sitemap`);
        for (const other of ["en", "fr"]) {
          assert.ok(
            entry.includes(`hreflang="${other}" href="${SITE}${pagePath(other, name)}"`),
            `${locale} ${name} lists its ${other} alternative`,
          );
        }
      }
    }
  });
});

describe("build", () => {
  it("fails with a clear message when an i18n key is missing in one language", async () => {
    const root = await projectCopy();
    const file = path.join(root, "src/i18n/fr.ts");
    const source = await readFile(file, "utf8");
    const stripped = source.replace(/^\s*jobTitle:.*\n/m, "");
    assert.notEqual(stripped, source, "the fixture key exists");
    await writeFile(file, stripped);

    const result = await runBuild(path.join(root, "out"), { root });
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /missing i18n key fr\.person\.jobTitle/);
  });
});
