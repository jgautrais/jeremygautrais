import assert from "node:assert/strict";
import { before, describe, it } from "node:test";

import { buildSite } from "./helpers.mjs";

describe("illustration page", () => {
  let site;
  let manifest;
  before(async () => {
    site = await buildSite();
    manifest = JSON.parse(await site.read("data/illustrations.json"));
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      it("has the category filters, all and one per category", async () => {
        const page = await site.page(locale, "illustration.html");
        const filters = page.find("button", { class: "filter" });
        const categories = [...new Set(manifest.map((item) => item.category))].sort();
        assert.deepEqual(filters.map((f) => f.attrs["data-filter"]).sort(), ["all", ...categories].sort());
        assert.equal(filters.filter((f) => f.attrs["aria-pressed"] === "true").length, 1);
        assert.ok(filters.every((f) => f.text), "every filter has a label");
      });

      it("generates the gallery from the sources, tagged by category", async () => {
        const page = await site.page(locale, "illustration.html");
        const tiles = page.find("figure", { class: "tile" });
        assert.equal(tiles.length, manifest.length);
        for (const category of new Set(manifest.map((item) => item.category))) {
          assert.equal(
            tiles.filter((t) => t.attrs["data-category"] === category).length,
            manifest.filter((item) => item.category === category).length,
          );
        }
      });

      it("has the image viewer with its controls", async () => {
        const page = await site.page(locale, "illustration.html");
        const [dialog] = page.find("dialog", { class: "lightbox" });
        assert.ok(dialog, "page has the viewer");
        for (const cls of ["lightbox__close", "lightbox__btn--prev", "lightbox__btn--next"]) {
          assert.ok(page.find("button", { class: new RegExp(cls) }).length, `viewer has ${cls}`);
        }
      });

      it("uses the site style and the theme", async () => {
        const page = await site.page(locale, "illustration.html");
        assert.ok(page.find("h1", { class: "gallery-intro__title" }).length === 1);
        assert.ok(page.find("span", { class: /label/ }).length >= 1, "has a mono label");
      });
    });
  }
});
