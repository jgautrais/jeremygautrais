// Build the static site into `dist/`:
//   1. optimize illustrations -> dist/images/gallery + manifest
//   2. inject the gallery + landing teaser into the HTML templates
//   3. copy hand-written assets (css/js/fonts/img)
//   4. emit SEO files (sitemap.xml, robots.txt) + social card
//
// No runtime framework: the output is plain HTML/CSS/JS served as-is.

import { createHash } from "node:crypto";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { makeOgImage, processImages, writeManifest } from "./lib/images.mjs";
import { galleryHtml, teaserHtml } from "./lib/gallery-html.mjs";

const ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");
const SRC = path.join(ROOT, "src");
const DIST = path.join(ROOT, "dist");
const ILLUSTRATIONS = path.join(ROOT, "public/images/illustration");
const PROFILE = path.join(ROOT, "public/images/profile.jpg");

const SITE_URL = "https://jeremygautrais.fr";

// Contact service: its base URL and this site's key in its registry. Public
// values, kept out of the repo so forks and other deployments use their own.
const { CONTACT_SITE_KEY, CONTACT_URL } = process.env;
if (!CONTACT_SITE_KEY || !CONTACT_URL) {
  console.error("CONTACT_SITE_KEY and CONTACT_URL are required (see .env.example).");
  process.exit(1);
}
const CONTACT_BASE = CONTACT_URL.replace(/\/+$/, "");

// Header and footer are shared by every page: edit src/partials/ once.
async function loadPartials() {
  const read = (file) => readFile(path.join(SRC, "partials", file), "utf8");
  return {
    "    <!-- HEADER -->\n": await read("header.html"),
    "<!-- CONTACT -->": (await read("contact.html")).replace("{{CONTACT_SITE_KEY}}", CONTACT_SITE_KEY),
    "    <!-- FOOTER -->\n": (await read("footer.html")).replace("{{YEAR}}", new Date().getFullYear()),
  };
}

async function injectTemplate(name, replacements) {
  replacements = { ...(await loadPartials()), ...replacements };
  let html = await readFile(path.join(SRC, name), "utf8");
  for (const [marker, value] of Object.entries(replacements)) {
    html = html.replace(marker, value);
  }
  html = html.replaceAll("{{CONTACT_URL}}", CONTACT_BASE);
  await writeFile(path.join(DIST, name), html);
}

// Assets are cached for a year by nginx (immutable), so a changed CSS/JS file
// needs a new URL. Append a content hash to every local /assets css/js link.
async function versionAssets(pages) {
  for (const page of pages) {
    const file = path.join(DIST, page);
    let html = await readFile(file, "utf8");
    const links = [...html.matchAll(/(?:href|src)="(\/assets\/(?:css|js)\/[^"?]+)"/g)];
    for (const [, url] of links) {
      const hash = createHash("sha1").update(await readFile(path.join(DIST, url))).digest("hex").slice(0, 8);
      html = html.replaceAll(`"${url}"`, `"${url}?v=${hash}"`);
    }
    await writeFile(file, html);
  }
}

function sitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ["/", "/illustration.html"]
    .map(
      (loc) =>
        `  <url><loc>${SITE_URL}${loc}</loc><lastmod>${today}</lastmod></url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function robotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

async function build() {
  const start = Date.now();
  // No full wipe: outputs are overwritten in place so the image pipeline can
  // skip already-encoded variants (fast incremental rebuilds). Docker builds
  // start from an empty context, so they always produce a clean dist anyway.
  await mkdir(DIST, { recursive: true });

  // 1. Images -> manifest
  const manifest = await processImages({
    sourceDir: ILLUSTRATIONS,
    outDir: path.join(DIST, "images/gallery"),
  });
  await writeManifest(manifest, path.join(DIST, "data/illustrations.json"));

  // 2. HTML templates
  await injectTemplate("illustration.html", {
    "<!-- GALLERY -->": galleryHtml(manifest),
    "{{CONTACT_INTRO}}": "An illustration idea? A question? Send me a message.",
  });
  await injectTemplate("index.html", {
    "<!-- TEASER -->": teaserHtml(manifest),
    "{{CONTACT_INTRO}}": "Hiring, or a question? Send me a message.",
  });

  // 3. Static assets, standalone pages, favicon, profile picture
  await cp(path.join(SRC, "assets"), path.join(DIST, "assets"), { recursive: true });
  await cp(path.join(SRC, "404.html"), path.join(DIST, "404.html"));
  await cp(path.join(ROOT, "public/favicon.ico"), path.join(DIST, "favicon.ico"));
  await mkdir(path.join(DIST, "images"), { recursive: true });
  await cp(PROFILE, path.join(DIST, "images/profile.jpg"));
  await cp(path.join(ROOT, "public/cv"), path.join(DIST, "cv"), { recursive: true });

  await versionAssets(["index.html", "illustration.html", "404.html"]);

  // 4. SEO + social card (profile picture on a branded background)
  await makeOgImage({
    srcPath: PROFILE,
    outPath: path.join(DIST, "assets/img/og.jpg"),
  });
  await writeFile(path.join(DIST, "sitemap.xml"), sitemapXml());
  await writeFile(path.join(DIST, "robots.txt"), robotsTxt());

  console.log(`[build] done in ${((Date.now() - start) / 1000).toFixed(1)}s -> dist/`);
}

build().catch((error) => {
  console.error("[build] failed:", error);
  process.exit(1);
});
