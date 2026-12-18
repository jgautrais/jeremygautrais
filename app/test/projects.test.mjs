import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";

import { buildSite, projectCopy, runBuild } from "./helpers.mjs";

const ORDER = ["troisfrancs", "matchpoint", "lesmots", "aest", "toutcourt"];
const NAMES = ["Trois Francs", "Match Point", "Les Mots", "Aest", "Tout court"];
const URLS = [
  "https://troisfrancs-demo.jeremygautrais.fr",
  "https://matchpoint.jeremygautrais.fr",
  "https://lesmots.jeremygautrais.fr",
  "https://aest.jeremygautrais.fr",
  "https://github.com/jgautrais/toutcourt",
];
const REPOS = ["troisfrancs", "matchpoint", "lesmots", "aest", "toutcourt"].map((n) => `https://github.com/jgautrais/${n}`);
const LABELS = {
  en: ["Context", "What I did", "Stack", "Challenge"],
  fr: ["Contexte", "Ce que j'ai fait", "Stack", "Défi"],
};

describe("projects on the home page", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      let section;
      let cards;
      before(async () => {
        const page = await site.page(locale, "index.html");
        [section] = page.find("section", { id: "projects" });
        cards = [...section.html.matchAll(/<article\b[^>]*class="project"[^>]*>([\s\S]*?)<\/article>/g)].map((m) => m[0]);
      });

      it("shows the 5 projects, expanded, in order", () => {
        assert.equal(cards.length, 5);
        cards.forEach((card, i) => {
          assert.match(card, new RegExp(`<h3[^>]*>${NAMES[i]}</h3>`));
          assert.match(card, new RegExp(`id="project-${ORDER[i]}"`));
          assert.doesNotMatch(card, /<details|aria-expanded/);
        });
      });

      it("gives each project its pitch, context, what I did, stack, status, years and link", () => {
        for (const [i, card] of cards.entries()) {
          for (const cls of ["pitch", "meta", "status"]) assert.match(card, new RegExp(`class="project__${cls}`));
          const terms = [...card.matchAll(/<dt>([\s\S]*?)<\/dt>/g)].map((m) => m[1]);
          const expected = i === 4 ? LABELS[locale].slice(0, 3) : LABELS[locale];
          assert.deepEqual(terms, expected);
          assert.match(card, new RegExp(`<a [^>]*href="${URLS[i].replace(/[./]/g, "\\$&")}"[^>]*>`));
        }
        assert.match(cards[0], /2026/);
        assert.match(cards[1], /2026/);
        assert.match(cards[2], locale === "fr" ? /depuis 2023/ : /since 2023/);
        assert.match(cards[4], /2022/);
      });

      it("has no challenge for Tout court", () => {
        assert.doesNotMatch(cards[4], new RegExp(`<dt>${LABELS[locale][3]}</dt>`));
      });

      it("links each project to its GitHub code, and to its site (the demo for Trois Francs) except Tout court", () => {
        const code = locale === "fr" ? "Code sur GitHub" : "Code on GitHub";
        const site = locale === "fr" ? "Voir le site" : "View the site";
        const demo = locale === "fr" ? "Essayer la démo" : "Try the demo";
        for (const [i, card] of cards.entries()) {
          const links = [...card.matchAll(/<a ([^>]*)>([^<]*)<\/a>/g)].map((m) => ({ attrs: m[1], text: m[2] }));
          for (const link of links) assert.match(link.attrs, /target="_blank" rel="noopener"/);
          const hrefs = links.map((l) => l.attrs.match(/href="([^"]*)"/)[1]);
          if (i === 4) {
            assert.deepEqual(hrefs, [REPOS[4]]);
            assert.deepEqual(links.map((l) => l.text), [`${code} ↗`]);
          } else {
            assert.deepEqual(hrefs, [URLS[i], REPOS[i]]);
            assert.deepEqual(links.map((l) => l.text), [`${i === 0 ? demo : site} ↗`, `${code} ↗`]);
          }
        }
      });

      it("marks Tout court as archived and the others as online", () => {
        const status = cards.map((c) => c.match(/project__status[^"]*"[^>]*>([^<]*)</)[1]);
        const online = locale === "fr" ? "en ligne" : "online";
        const archived = locale === "fr" ? "archivé" : "archived";
        assert.deepEqual(status, [online, online, online, online, archived]);
      });
    });
  }

  it("presents Trois Francs, online, with its demo", async () => {
    const page = await site.page("fr", "index.html");
    const [section] = page.find("section", { id: "projects" });
    assert.match(section.text, /« Trois Francs » est une application de budget auto-hébergée/);
    assert.match(section.text, /Le solde prévisionnel d(?:'|&#39;)un compte/);
  });

  it("uses the validated French wording", async () => {
    const page = await site.page("fr", "index.html");
    const [section] = page.find("section", { id: "projects" });
    const text = section.text.replaceAll("&#39;", "'");
    assert.match(text, /« Match Point » est une application web qui transforme de vrais points de tennis en affiches/);
    assert.match(text, /J'ai aussi écrit une recherche qui tolère les fautes de frappe\./);
    assert.match(text, /Réalisé en 3 jours pour l'examen final de ma formation à la Wild Code School\./);
    assert.doesNotMatch(text, /Pourquoi/);
    assert.match(text, /2022, réécrit en 2026/);
  });
});

describe("projects data in the build", () => {
  async function broken(language, edit) {
    const root = await projectCopy();
    const file = path.join(root, `src/data/${language}.ts`);
    const source = await readFile(file, "utf8");
    const changed = edit(source);
    assert.notEqual(changed, source, "the fixture edit applies");
    await writeFile(file, changed);
    return runBuild(path.join(root, "out"), { root });
  }

  it("fails, naming the data, when a project exists in one language only", async () => {
    const result = await broken("fr", (s) => s.replace(/\s*\{\s*id: "aest"[\s\S]*?\n {4}\},/, ""));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /missing data fr\.projects\[aest\]/);
  });

  it("fails, naming the field, when a field exists in one language only", async () => {
    const result = await broken("fr", (s) => s.replace("challenge:", "defi:"));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /missing data fr\.projects\[troisfrancs\]\.challenge/);
  });

  it("fails when a language has an extra field", async () => {
    const result = await broken("fr", (s) => s.replace(/(id: "toutcourt",)/, '$1\n      challenge: "x",'));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /unknown data fr\.projects\[toutcourt\]\.challenge/);
  });

  it("fails when projects are in a different order", async () => {
    const result = await broken("fr", (s) => s.replace('id: "matchpoint"', 'id: "tmp"').replace('id: "lesmots"', 'id: "matchpoint"').replace('id: "tmp"', 'id: "lesmots"'));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /data fr\.projects/);
  });

  it("escapes the values coming from the data", async () => {
    const root = await projectCopy();
    const file = path.join(root, "src/data/en.ts");
    const source = await readFile(file, "utf8");
    await writeFile(file, source.replace(/(id: "aest",[\s\S]*?pitch: ')/, '$1<script>alert(1)</script> & '));
    const out = path.join(root, "out");
    const result = await runBuild(out, { root });
    assert.equal(result.code, 0, result.stderr);
    const html = await readFile(path.join(out, "index.html"), "utf8");
    assert.doesNotMatch(html, /<script>alert\(1\)/);
    assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; /);
  });
});
