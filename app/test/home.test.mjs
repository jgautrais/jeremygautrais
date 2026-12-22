import assert from "node:assert/strict";
import { before, describe, it } from "node:test";

import { buildSite } from "./helpers.mjs";

const PREFIX = { en: "", fr: "/fr" };
const decode = (text) => text.replaceAll("&#39;", "'").replaceAll("&quot;", '"');

describe("home page", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      let page;
      let intro;
      before(async () => {
        page = await site.page(locale, "index.html");
        [intro] = page.find("section", { class: /\bintro\b/ });
      });

      it("shows the opening, then the projects, then the background and the experience", () => {
        const at = (re) => page.html.search(re);
        const positions = [/class="intro /, /id="projects"/, /id="introduction"/, /id="experience"/, /id="contact"/].map(at);
        assert.ok(positions.every((p, i) => p > (positions[i - 1] ?? 0)), positions.join());
      });

      it("has the portrait, not enlarged, a CV button to the résumé and the social links", () => {
        const [photo] = page.find("img", { src: "/images/profile.jpg" });
        assert.ok(Number(photo.attrs.width) <= 183 && Number(photo.attrs.height) <= 223);
        const links = [...intro.html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g)];
        assert.deepEqual(links.map(([, href, text]) => [href, text]), [
          [`${PREFIX[locale]}/resume.html`, "CV"],
          ["https://www.linkedin.com/in/jgautrais/", "LinkedIn"],
          ["https://github.com/jgautrais", "GitHub"],
        ]);
      });

      it("names no employer in the opening nor in the background", () => {
        const [background] = page.find("section", { id: "introduction" });
        for (const text of [intro.text, background.text]) {
          assert.doesNotMatch(text, /Terascop|Phealing|TheCodingMachine/);
        }
      });

      it("has no bracket nor arrow in its text", () => {
        assert.doesNotMatch(page.text, /[[\]\u2190-\u21ff]/u);
      });

      it("has no skill cards and no illustration preview", () => {
        assert.doesNotMatch(page.html, /class="skills?[ _"]/);
        assert.equal(page.find("section", { id: "illustration" }).length, 0);
        assert.doesNotMatch(page.html, /images\/gallery/);
      });

      it("adds no style attribute", () => {
        assert.doesNotMatch(page.html, /\sstyle="/);
      });

      it("no longer mentions skills in its title, description and social card", () => {
        const metas = page.find("meta").map((m) => m.attrs.content ?? "");
        const text = [page.title, ...metas].join(" | ");
        assert.doesNotMatch(text, /skill|compétence|savoir-être/i);
      });
    });
  }

  it("tells the French background as validated", async () => {
    const page = await site.page("fr", "index.html");
    const [section] = page.find("section", { id: "introduction" });
    const text = decode(section.text);
    assert.match(text, /^Parcours Je suis diplômé en agronomie\./);
    assert.match(text, /je me suis reconverti dans le développement web en 2021, à la Wild Code School\./);
    assert.match(text, /J'aime tout ce qui est rétro, minimaliste et low-poly\. Illustrations$/);
  });

  it("translates the background in English", async () => {
    const page = await site.page("en", "index.html");
    const [section] = page.find("section", { id: "introduction" });
    const text = decode(section.text);
    assert.match(text, /^Background I graduated in agronomy\./);
    assert.match(text, /I like everything low-poly, minimalistic and retro\. Illustrations$/);
  });
});
