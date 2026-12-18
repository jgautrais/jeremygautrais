import assert from "node:assert/strict";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";

import { APP, buildSite, projectCopy, runBuild } from "./helpers.mjs";

const cardNames = (html) => [...html.matchAll(/<h3 class="project__title">([^<]*)</g)].map((m) => m[1]);
const entries = (html) => [...html.matchAll(/<li class="exp">([\s\S]*?)<\/li>\s*(?=<li class="exp">|<\/ol>)/g)].map((m) => m[1]);
const expTitles = (html) =>
  [...html.matchAll(/<h3 class="exp__title">([^<]*)<span class="exp__company">· ([^<]*)</g)].map((m) => `${m[1].trim()} / ${m[2]}`);

async function allFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await allFiles(file)));
    else if (/\.(html|js|css|json|xml|txt|svg)$/.test(entry.name)) out.push(file);
  }
  return out;
}

describe("résumé and experience", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      let home, resume;
      before(async () => {
        home = await site.page(locale, "index.html");
        resume = await site.page(locale, "resume.html");
      });

      it("has the résumé sections and no photo", () => {
        const labels = resume.find("p", { class: "label" }).length;
        assert.equal(labels, 8);
        assert.equal(resume.find("img").length, 0);
        assert.equal(resume.find("h1")[0].text, "Jérémy Gautrais");
      });

      it("shows the same projects as the home page", () => {
        const [section] = home.find("section", { id: "projects" });
        const names = cardNames(section.html);
        assert.equal(names.length, 5);
        const rnames = [...resume.html.matchAll(/<h3 class="rproject__name">([^<]*)</g)].map((m) => m[1]);
        assert.deepEqual(rnames, names);
        assert.equal(names[0], "Trois Francs");
        for (const url of ["troisfrancs-demo.jeremygautrais.fr", "matchpoint.jeremygautrais.fr", "lesmots.jeremygautrais.fr", "aest.jeremygautrais.fr", "github.com/jgautrais/toutcourt"]) {
          assert.ok(resume.html.includes(url), url);
        }
      });

      it("has 5 experiences at the résumé, the first 3 being those of the home page", () => {
        const [section] = home.find("section", { id: "experience" });
        const homeList = expTitles(section.html);
        const [experience] = resume.find("section", { id: "experience" });
        const resumeList = expTitles(experience.html);
        assert.equal(homeList.length, 3);
        assert.equal(resumeList.length, 5);
        assert.deepEqual(resumeList.slice(0, 3), homeList);
        assert.equal(entries(section.html).length, 3);
      });

      it("links the home experience to the résumé", () => {
        const prefix = locale === "en" ? "" : "/fr";
        const [section] = home.find("section", { id: "experience" });
        assert.match(section.html, new RegExp(`href="${prefix}/resume\\.html"`));
        assert.match(section.text, locale === "fr" ? /CV complet/ : /Full résumé/);
        assert.ok(home.find("a", { href: `${prefix}/resume.html` }).length >= 3, "menu, hero and section");
      });

      it("states the years of experience, and as a developer rounded up", () => {
        const years = Math.floor((Date.now() - new Date("2013-02-01")) / (365.25 * 86400000));
        const devYears = Math.ceil((Date.now() - new Date("2022-01-01")) / (365.25 * 86400000));
        const text = resume.text;
        const expected = locale === "fr" ? `${years} ans d'expérience, dont ${devYears} en tant que développeur` : `${years} years of experience, including ${devYears} as a developer`;
        assert.ok(text.replaceAll("&#39;", "'").includes(expected), expected);
        assert.match(resume.html, /data-years-since="2013-02-01">/);
        assert.match(resume.html, /data-years-since="2022-01-01" data-round="up"/);
      });

      it("shows the age computed at build time, without recalculating it", () => {
        assert.match(resume.text, locale === "fr" ? /\b\d{2} ans\b/ : /\b\d{2} years old\b/);
        assert.doesNotMatch(resume.html, /data-(age|birth)/);
      });

      it("offers a print button, revealed by script, with a print stylesheet", () => {
        const [button] = resume.find("button", { id: "print-button" });
        assert.ok(button, "print button");
        assert.match(button.text, locale === "fr" ? /Imprimer \/ Enregistrer en PDF/ : /Print \/ Save as PDF/);
        assert.match(resume.html, /id="print-button"[^>]*\bhidden\b/);
        assert.match(resume.html, /href="\/assets\/css\/print\.css(\?[^"]*)?" media="print"/);
      });

      it("shows no e-mail address: the contact form is enough", () => {
        assert.doesNotMatch(resume.html, /mailto:/);
        assert.doesNotMatch(resume.html, /contact@|@jeremygautrais|data-user=/);
      });
    });
  }

  it("tells the profile in each language", async () => {
    const fr = (await site.page("fr", "resume.html")).find("p", { class: /resume__profile/ })[0].text.replaceAll("&#39;", "'");
    assert.match(fr, /^Développeur fullstack basé à Lyon, diplômé en agronomie\./);
    const en = (await site.page("en", "resume.html")).find("p", { class: /resume__profile/ })[0].text;
    assert.match(en, /^Fullstack developer based in Lyon, with a degree in agronomy\./);
  });

  it("leaves no empty summary line on the home page when an experience has none", async () => {
    const root = await projectCopy();
    for (const language of ["fr", "en"]) {
      const file = path.join(root, `src/data/${language}.ts`);
      const source = await readFile(file, "utf8");
      const changed = source.replace(/(id: "syngenta"[\s\S]*?main: )false/, "$1true");
      assert.notEqual(changed, source);
      await writeFile(file, changed);
    }
    const out = path.join(root, "out");
    const result = await runBuild(out, { root });
    assert.equal(result.code, 0, result.stderr);
    const html = await readFile(path.join(out, "index.html"), "utf8");
    assert.match(html, /Syngenta/);
    assert.doesNotMatch(html, /<p class="exp__summary">\s*<\/p>/);
  });

  it("lists the résumé in the sitemap with its language alternatives", async () => {
    const sitemap = await site.read("sitemap.xml");
    const entry = sitemap.split("<url>").find((e) => e.includes("<loc>https://jeremygautrais.fr/resume.html</loc>"));
    assert.ok(entry);
    assert.match(entry, /hreflang="fr" href="https:\/\/jeremygautrais\.fr\/fr\/resume\.html"/);
    assert.ok(sitemap.includes("<loc>https://jeremygautrais.fr/fr/resume.html</loc>"));
  });

  it("keeps the language switch on the résumé", async () => {
    const page = await site.page("en", "resume.html");
    assert.ok(page.find("a", { href: "/fr/resume.html", hreflang: "fr" }).length === 1);
    const fr = await site.page("fr", "resume.html");
    assert.ok(fr.find("a", { href: "/resume.html", hreflang: "en" }).length === 1);
  });

  it("publishes no birth date, e-mail, phone, address or driving licence", async () => {
    const forbidden = [
      [/\b19[89]\d-\d{2}(-\d{2})?\b/, "birth date"],
      [/\b(naissance|née? le|birth ?date|born)\b/i, "birth wording"],
      [/mailto:/i, "mailto"],
      [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "e-mail"],
      [/(?:\+33|\b0[1-9])(?:[ .]?\d{2}){4}\b/, "phone number"],
      [/permis|driving licen[cs]e|véhicul/i, "driving licence"],
      [/avenue|\b\d{5} [A-ZÉ]/, "address"],
    ];
    for (const file of await allFiles(site.dir)) {
      if (/illustrations\.json|legal\.html|\.(js|css)$/.test(file)) continue; // the legal notice names the host (OVH)
      const content = await readFile(file, "utf8");
      for (const [pattern, name] of forbidden) {
        assert.doesNotMatch(content, pattern, `${name} in ${path.relative(site.dir, file)}`);
      }
    }
  });

  it("no longer ships the static PDF résumés", async () => {
    for (const file of await allFiles(site.dir)) {
      const content = await readFile(file, "utf8");
      assert.doesNotMatch(content, /\.pdf\b|\/cv\//i, path.relative(site.dir, file));
    }
    await assert.rejects(readFile(path.join(site.dir, "cv/Jeremy_Gautrais_CV.pdf")));
  });

  it("redirects the old PDF URLs to the résumé of their language", async () => {
    const conf = await readFile(path.join(APP, "docker/nginx.conf"), "utf8");
    assert.match(conf, /location = \/cv\/Jeremy_Gautrais_CV\.pdf \{\s*return 301 \/resume\.html;/);
    assert.match(conf, /location = \/cv\/Jeremy_Gautrais_CV_FR\.pdf \{\s*return 301 \/fr\/resume\.html;/);
  });
});
