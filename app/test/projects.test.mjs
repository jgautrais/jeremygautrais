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
];
const REPOS = ORDER.map((n) => `https://github.com/jgautrais/${n}`);

const decode = (text) => text.replaceAll("&#39;", "'").replaceAll("&quot;", '"');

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
        cards = [...section.html.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map((m) => m[0]);
      });

      it("shows the 5 projects, Trois Francs first", () => {
        assert.deepEqual(cards.map((card) => card.match(/id="project-(\w+)"/)[1]), ORDER);
        cards.forEach((card, i) => assert.match(card, new RegExp(`<h3>${NAMES[i]}</h3>`)));
      });

      it("shows the pitch as the sentence itself, with the stack of the four main projects", () => {
        for (const card of cards.slice(0, 4)) {
          assert.doesNotMatch(card, /<p class="lead">(«|&quot;)/);
          assert.match(card, /<p class="lead">\p{Lu}/u);
          assert.match(card, /<p class="tech">[^<]+<\/p>/);
        }
        assert.match(decode(cards[4]), locale === "fr" ? /Reproduit un système .* Réalisé en 3 jours/ : /Reproduces a simplified .* Built in 3 days/);
      });

      it("links each project to its GitHub code, and to its site (the demo for Trois Francs) except Tout court", () => {
        const code = locale === "fr" ? "Code sur GitHub" : "Code on GitHub";
        const view = locale === "fr" ? "Voir le site" : "View the site";
        const demo = locale === "fr" ? "Essayer la démo" : "Try the demo";
        for (const [i, card] of cards.entries()) {
          const links = [...card.matchAll(/<a ([^>]*)>([^<]*)<\/a>/g)].map((m) => ({ attrs: m[1], text: m[2] }));
          for (const link of links) assert.match(link.attrs, /target="_blank" rel="noopener"/);
          const hrefs = links.map((l) => l.attrs.match(/href="([^"]*)"/)[1]);
          assert.deepEqual(hrefs, i === 4 ? [REPOS[4]] : [URLS[i], REPOS[i]]);
          assert.deepEqual(links.map((l) => l.text), i === 4 ? [code] : [i === 0 ? demo : view, code]);
        }
      });

      it("shows the Trois Francs captures of its language, one per theme, loaded on demand", async () => {
        const pictures = [...cards[0].matchAll(/<picture class="shot shot--(\w+)">([\s\S]*?)<\/picture>/g)];
        assert.deepEqual(pictures.map((p) => p[1]), ["light", "dark"]);
        for (const [, theme, html] of pictures) {
          assert.match(html, /<img [^>]*width="\d+" height="\d+" loading="lazy"/);
          const files = [...html.matchAll(/(?:src|srcset)="([^"]+)"/g)].map((m) => m[1]);
          assert.equal(files.length, 2);
          for (const url of files) {
            assert.match(url, new RegExp(`troisfrancs-${locale}-(mobile|desktop)${theme === "dark" ? "-dark" : ""}\\.webp\\?v=\\w{8}$`));
            await readFile(path.join(site.dir, url.split("?")[0]));
          }
        }
        const css = await site.read("assets/css/home.css");
        assert.match(css, /\.shot--dark,\s*:root\[data-theme="dark"\] \.shot--light \{\s*display: none;/);
      });

      it("shows three posters, versioned so that a new one replaces the cached one", async () => {
        const images = [...cards[1].matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
        assert.equal(images.length, 3);
        for (const url of images) {
          assert.match(url, /^\/assets\/img\/matchpoint-\w+\.webp\?v=\w{8}$/);
          await readFile(path.join(site.dir, url.split("?")[0]));
        }
      });

      it("spells ALÉATOIRE on the Les Mots grid", () => {
        const letters = [...cards[2].matchAll(/<li>([^<]*)<\/li>/g)].map((m) => m[1]);
        assert.equal(letters.join(""), "ALÉATOIRE");
      });

      it("draws the Aest grid without script, and only then hides the play panel", async () => {
        const path = cards[3].match(/<path d="([^"]*)"/)[1];
        assert.equal(path.match(/M/g).length, 140);
        const css = await site.read("assets/css/home.css");
        assert.match(css, /:root:not\(\[data-theme\]\) \.ask,\s*:root:not\(\[data-theme\]\) \.panel \{\s*display: none;/);
        assert.equal((await site.page(locale, "index.html")).find("script", { src: /\/assets\/js\/home\.js\?v=/ }).length, 1);
      });
    });
  }

  it("uses the validated French wording", async () => {
    const page = await site.page("fr", "index.html");
    const [section] = page.find("section", { id: "projects" });
    const text = decode(section.text);
    assert.match(text, /Une application de budget auto-hébergée\u00a0: comptes|Une application de budget auto-hébergée : comptes/);
    assert.match(text, /Une application web qui transforme de vrais points de tennis en affiches/);
    assert.match(text, /Réalisé en 3 jours pour l'examen final de ma formation à la Wild Code School\./);
    assert.doesNotMatch(text, /solde prévisionnel/);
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
    const result = await broken("fr", (s) => s.replace('stack: "', 'pile: "'));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /missing data fr\.projects\[troisfrancs\]\.stack/);
  });

  it("fails when a language has an extra field", async () => {
    const result = await broken("fr", (s) => s.replace(/(id: "toutcourt",)/, '$1\n      extra: "x",'));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /unknown data fr\.projects\[toutcourt\]\.extra/);
  });

  it("fails when projects are in a different order", async () => {
    const result = await broken("fr", (s) => s.replace('id: "matchpoint"', 'id: "tmp"').replace('id: "lesmots"', 'id: "matchpoint"').replace('id: "tmp"', 'id: "lesmots"'));
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /data fr\.projects/);
  });

  it("fails when a project has no composition on the home page", async () => {
    const root = await projectCopy();
    for (const language of ["fr", "en"]) {
      const file = path.join(root, `src/data/${language}.ts`);
      const source = await readFile(file, "utf8");
      await writeFile(file, source.replace('id: "aest"', 'id: "newone"'));
    }
    const result = await runBuild(path.join(root, "out"), { root });
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /no composition on the home page for the project "newone"/);
  });

  it("escapes the values coming from the data", async () => {
    const root = await projectCopy();
    const file = path.join(root, "src/data/en.ts");
    const source = await readFile(file, "utf8");
    await writeFile(file, source.replace(/(id: "aest",[\s\S]*?pitch: ")/, '$1<script>alert(1)</script> & '));
    const out = path.join(root, "out");
    const result = await runBuild(out, { root });
    assert.equal(result.code, 0, result.stderr);
    const html = await readFile(path.join(out, "index.html"), "utf8");
    assert.doesNotMatch(html, /<script>alert\(1\)/);
    assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; /);
  });
});
