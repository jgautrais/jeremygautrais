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

  it("lists every illustration in the gallery", async () => {
    const manifest = JSON.parse(await site.read("data/illustrations.json"));
    const page = await site.page("en", "illustration.html");
    assert.ok(manifest.length > 0);
    assert.equal(page.find("figure", { class: "tile" }).length, manifest.length);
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
