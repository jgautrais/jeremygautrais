import assert from "node:assert/strict";
import { before, describe, it } from "node:test";

import { buildSite } from "./helpers.mjs";

const PREFIX = { en: "", fr: "/fr" };

describe("home page", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      let page;
      before(async () => {
        page = await site.page(locale, "index.html");
      });

      it("shows the hero, then the introduction, then the projects", () => {
        const at = (re) => page.html.search(re);
        const hero = at(/<section[^>]*class="[^"]*\bhero\b/);
        const intro = at(/<section[^>]*id="introduction"/);
        const projects = at(/<section[^>]*id="projects"/);
        assert.ok(hero > 0, "hero exists");
        assert.ok(intro > hero, "introduction follows the hero");
        assert.ok(projects > intro, "projects follow the introduction");
      });

      it("has a CV button to the résumé of the current language, and the social links", () => {
        const [hero] = page.find("section", { class: /\bhero\b/ });
        const links = [...hero.html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
        const cv = links.find(([, , text]) => text.trim() === "CV");
        assert.ok(cv, "a CV button exists");
        assert.equal(cv[1], `${PREFIX[locale]}/resume.html`);
        const hrefs = links.map(([, href]) => href);
        assert.ok(hrefs.includes("https://www.linkedin.com/in/jgautrais/"));
        assert.ok(hrefs.includes("https://github.com/jgautrais"));
      });

      it("shows the city label and no stack line", () => {
        const [hero] = page.find("section", { class: /\bhero\b/ });
        assert.match(hero.text, /\[ LYON \]/);
        assert.doesNotMatch(hero.html, /hero__stack|hero__tagline/);
        assert.doesNotMatch(hero.text, /Docker|CI\/CD/);
      });

      it("has no skill cards and no illustration preview", () => {
        assert.doesNotMatch(page.html, /class="skills?[ _"]/);
        assert.doesNotMatch(page.html, /class="teaser/);
        assert.equal(page.find("section", { id: "illustration" }).length, 0);
        assert.doesNotMatch(page.html, /images\/gallery/);
      });

      it("no longer mentions skills in its title, description and social card", () => {
        const metas = page.find("meta").map((m) => m.attrs.content ?? "");
        const text = [page.title, ...metas].join(" | ");
        assert.doesNotMatch(text, /skill|compétence|savoir-être/i);
      });
    });
  }

  it("tells the French introduction as validated", async () => {
    const page = await site.page("fr", "index.html");
    const [section] = page.find("section", { id: "introduction" });
    const intro = { html: section.html, text: section.text.replaceAll("&#39;", "'") };
    assert.match(intro.text, /^\[ INTRODUCTION \] Introduction J'ai découvert l'algorithmique pendant mes études d'ingénieur agronome\./);
    assert.match(intro.text, /À côté, je fais des illustrations en voxel : un peu comme des Lego/);
    assert.match(intro.text, /Je suis aujourd'hui développeur fullstack chez Terascop\.$/);
    assert.equal(intro.html.match(/<p>/g).length, 5);
  });

  it("translates the introduction faithfully in English", async () => {
    const page = await site.page("en", "index.html");
    const [intro] = page.find("section", { id: "introduction" });
    assert.match(intro.text, /agronomy/);
    assert.match(intro.text, /Terascop\.$/);
    assert.equal(intro.html.match(/<p>/g).length, 5);
  });
});
