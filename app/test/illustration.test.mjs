import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";

import { buildSite, projectCopy, runBuild } from "./helpers.mjs";
import { ILLUSTRATIONS_SELECTION } from "../src/data/illustrations.ts";

describe("illustration page", () => {
  let site;
  let manifest;
  before(async () => {
    site = await buildSite();
    manifest = JSON.parse(await site.read("data/illustrations.json"));
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      // The mosaic's items, with the id of the image each one links to.
      const tiles = async () => {
        const page = await site.page(locale, "illustration.html");
        return page.find("li", { "data-category": /./ }).map((li) => ({
          ...li,
          id: li.html.match(/<a href="\/images\/gallery\/(.+)-full\.jpg"/)[1],
        }));
      };

      it("has the category filters, all and one per category", async () => {
        const page = await site.page(locale, "illustration.html");
        const filters = page.find("button", { "data-filter": /./ });
        const categories = [...new Set(manifest.map((item) => item.category))].sort();
        assert.deepEqual(filters.map((f) => f.attrs["data-filter"]).sort(), ["all", ...categories].sort());
        assert.deepEqual(
          filters.filter((f) => f.attrs["aria-pressed"] === "true").map((f) => f.attrs["data-filter"]),
          ["all"],
        );
        assert.ok(filters.every((f) => f.text), "every filter has a label");
      });

      it("lists every illustration once, tagged by category, as a link to its file", async () => {
        const listed = await tiles();
        assert.deepEqual(
          listed.map((t) => `${t.id} ${t.attrs["data-category"]}`).sort(),
          manifest.map((item) => `${item.id} ${item.category}`).sort(),
        );
      });

      it("shows Fourvière then Chenonceau first, then the others newest first", async () => {
        const rest = manifest.map((item) => item.id).filter((id) => !["voxel-029", "voxel-052"].includes(id));
        assert.deepEqual(
          (await tiles()).map((t) => t.id),
          ["voxel-029", "voxel-052", ...rest],
        );
      });

      it("shows the hand-picked images large", async () => {
        const big = (await tiles()).filter((t) => t.attrs.class === "big").map((t) => t.id);
        assert.deepEqual(big.sort(), [...ILLUSTRATIONS_SELECTION.big].sort());
      });

      it("has the image viewer with its controls", async () => {
        const page = await site.page(locale, "illustration.html");
        assert.equal(page.find("dialog", { class: "viewer" }).length, 1);
        for (const cls of ["viewer-close", "viewer-prev", "viewer-next"]) {
          const [button] = page.find("button", { class: cls });
          assert.ok(button?.attrs["aria-label"], `viewer has a named ${cls}`);
        }
      });

      it("links to the contact form and to Instagram, without instructions or arrows", async () => {
        const page = await site.page(locale, "illustration.html");
        const [links] = page.find("div", { class: "ill-links" });
        assert.match(links.html, /href="#contact"/);
        assert.match(page.html, /href="https:\/\/www\.instagram\.com\/jerehoh\/"[^>]*>Instagram @jerehoh</);
        assert.doesNotMatch(page.text, /[↓↗→]|Click an image|Cliquez sur une image/);
      });
    });
  }

  it("hides the filters when scripting is unavailable", async () => {
    assert.match(await site.read("assets/css/gallery.css"), /\.no-js \.ill-filters\s*\{\s*display:\s*none/);
    assert.match((await site.page("en", "illustration.html")).html, /<html[^>]*class="no-js"/);
  });

  it("fails with a clear message when a picked illustration does not exist", async () => {
    const root = await projectCopy();
    const file = path.join(root, "src/data/illustrations.ts");
    const source = await readFile(file, "utf8");
    await writeFile(file, source.replace('"vector-008"', '"vector-999"'));
    const result = await runBuild(path.join(root, "out"), { root });
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /unknown illustration "vector-999" in src\/data\/illustrations\.ts/);
  });
});
