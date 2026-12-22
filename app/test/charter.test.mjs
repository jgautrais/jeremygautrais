import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";

import { buildSite } from "./helpers.mjs";

const PREFIX = { en: "", fr: "/fr" };
const PAGES = [
  ["en", "index.html"],
  ["fr", "index.html"],
  ["en", "resume.html"],
  ["fr", "resume.html"],
  ["en", "illustration.html"],
  ["fr", "illustration.html"],
  ["en", "legal.html"],
  ["fr", "legal.html"],
  ["en", "404.html"],
];

const hrefs = (html) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(([, href]) => href);

describe("site charter", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const [locale, name] of PAGES) {
    describe(`${locale} ${name}`, () => {
      const main = (p) => [`${p}/#projects`, `${p}/resume.html`, `${p}/illustration.html`, `${p}/#contact`];

      // The illustration page has its own contact form.
      const menu = (p) => [...main(p).slice(0, 3), name === "illustration.html" ? "#contact" : `${p}/#contact`];

      it("has the main menu in its header", async () => {
        const page = await site.page(locale, name);
        const [header] = page.find("header");
        assert.ok(header, "page has a header");
        const [nav] = page.find("nav", { "aria-label": /./ }).filter((n) => header.html.includes(n.html));
        assert.deepEqual(
          hrefs(nav.html),
          menu(PREFIX[locale]),
        );
      });

      it("shows the name in the header, except on the home page", async () => {
        const [header] = (await site.page(locale, name)).find("header");
        assert.equal(header.html.includes(">Jérémy Gautrais</a>"), name !== "index.html");
      });

      it("marks the current page in the menu", async () => {
        const [header] = (await site.page(locale, name)).find("header");
        const current = [...header.html.matchAll(/<a\s[^>]*aria-current="page"[^>]*>/g)].map(([a]) => a.match(/href="([^"]*)"/)[1]);
        assert.deepEqual(current, ["resume.html", "illustration.html"].includes(name) ? [`${PREFIX[locale]}/${name}`] : []);
      });

      it("has the home, legal notice, LinkedIn and GitHub links in its footer", async () => {
        const page = await site.page(locale, name);
        const [footer] = page.find("footer");
        assert.ok(footer, "page has a footer");
        assert.deepEqual(hrefs(footer.html), [
          `${PREFIX[locale]}/`,
          `${PREFIX[locale]}/legal.html`,
          "https://www.linkedin.com/in/jgautrais/",
          "https://github.com/jgautrais",
        ]);
      });

      it("draws the theme toggle icons as SVG, not as text characters", async () => {
        const page = await site.page(locale, name);
        const [button] = page.find("button", { id: "theme-toggle" });
        assert.equal((button.html.match(/<svg[\s>]/g) ?? []).length, 2, "sun and moon SVG");
        assert.equal(button.text, "", "no text glyph in the button");
        assert.doesNotMatch(button.html, /[\u2600-\u27bf\u{1f300}-\u{1faff}]/u);
      });

      it("gives the browser the background of each theme as its colour", async () => {
        const page = await site.page(locale, name);
        const colours = page.find("meta", { name: "theme-color" }).map((m) => m.attrs.content);
        assert.deepEqual(colours, ["#ffffff", "#141517"]);
        const script = await site.read("assets/js/theme.js");
        for (const colour of colours) assert.ok(script.includes(colour), `theme.js follows ${colour}`);
      });

      it("has a theme toggle and applies the saved theme before first paint", async () => {
        const page = await site.page(locale, name);
        assert.equal(page.find("button", { id: "theme-toggle" }).length, 1);
        const head = page.html.slice(0, page.html.indexOf("</head>"));
        assert.match(head, /<script>[^<]*localStorage[^<]*prefers-color-scheme[^<]*<\/script>/);
      });
    });
  }

  it("says CV everywhere in French, and Résumé in English", async () => {
    const menu = async (locale) => {
      const [header] = (await site.page(locale, "resume.html")).find("header");
      return header.text;
    };
    assert.match(await menu("fr"), /\bCV\b/);
    assert.doesNotMatch(await menu("fr"), /Résumé/);
    assert.match(await menu("en"), /Résumé/);
    const resume = await site.page("fr", "resume.html");
    assert.equal(resume.title, "CV Jérémy Gautrais");
    assert.doesNotMatch(resume.html, /Résumé/);
  });

  it("never refers to the www host", async () => {
    for (const locale of ["en", "fr"]) {
      for (const name of ["index.html", "illustration.html", "legal.html", "resume.html"]) {
        assert.doesNotMatch((await site.page(locale, name)).html, /www\.jeremygautrais\.fr/, `${locale} ${name}`);
      }
    }
    assert.doesNotMatch((await site.page("en", "404.html")).html, /www\.jeremygautrais\.fr/);
  });

  it("gives the 404 page the language switch (to the home pages) and no inline style", async () => {
    const page = await site.page("en", "404.html");
    const [header] = page.find("header");
    assert.ok(header.html.includes('href="/" hreflang="en"'));
    assert.ok(header.html.includes('href="/fr/" hreflang="fr"'));
    assert.doesNotMatch(page.html, /\sstyle="/);
  });

  it("loads no font from a third-party service", async () => {
    for (const [locale, name] of PAGES) {
      const page = await site.page(locale, name);
      assert.doesNotMatch(page.html, /fonts\.(googleapis|gstatic)\.com/);
    }
    const css = path.join(site.dir, "assets/css");
    for (const file of await readdir(css)) {
      assert.doesNotMatch(await readFile(path.join(css, file), "utf8"), /https?:\/\//, `${file} loads nothing remote`);
    }
  });

  it("self-hosts Hanken Grotesk in three weights, and no other font", async () => {
    const fonts = await readdir(path.join(site.dir, "assets/fonts"));
    assert.deepEqual(fonts.sort(), [400, 500, 600].map((w) => `hanken-grotesk-${w}.woff2`));
  });

  it("preloads a font that exists", async () => {
    for (const [locale, name] of PAGES.filter(([, n]) => n !== "404.html")) {
      const page = await site.page(locale, name);
      const [preload] = page.find("link", { rel: "preload", as: "font" });
      await readFile(path.join(site.dir, preload.attrs.href));
    }
  });
});
