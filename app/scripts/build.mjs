// Build the static site into `dist/`:
//   1. optimize illustrations -> dist/images/gallery + manifest
//      (--skip-images: no encoding, manifest from the source list only)
//   2. inject the gallery into the HTML templates, once per
//      locale (texts in src/i18n/, other locales under their prefix: /fr/)
//   3. copy hand-written assets (css/js/fonts/img)
//   4. emit SEO files (sitemap.xml, robots.txt) + social card
//
// Options: --skip-images, --out <dir> (default: dist/).
//
// No runtime framework: the output is plain HTML/CSS/JS served as-is.

import { createHash } from "node:crypto";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { makeOgImage, processImages, writeManifest } from "./lib/images.mjs";
import { manifestFromSources } from "./lib/sources.mjs";
import { escapeHtml, galleryHtml } from "./lib/gallery-html.mjs";
import { checkDataParity } from "./lib/data-parity.mjs";
import { projectsHtml } from "./lib/projects-html.mjs";
import { homeExperienceHtml, resumeBlocks } from "./lib/resume-html.mjs";
import { COMMON } from "../src/data/common.ts";
import { ILLUSTRATIONS_SELECTION } from "../src/data/illustrations.ts";
import { DATA } from "../src/data/index.ts";
import { LOCALES } from "../src/i18n/index.ts";

const ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");
const SRC = path.join(ROOT, "src");

const { values: options } = parseArgs({
  options: { "skip-images": { type: "boolean", default: false }, out: { type: "string" } },
});
const DIST = options.out ? path.resolve(options.out) : path.join(ROOT, "dist");
const ILLUSTRATIONS = path.join(ROOT, "public/images/illustration");
const PROFILE = path.join(ROOT, "public/images/profile.jpg");

const SITE_URL = "https://jeremygautrais.fr";
const PAGES = ["index.html", "resume.html", "illustration.html", "legal.html"];
const [DEFAULT_LOCALE] = LOCALES;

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
    "    <!-- THEME_HEAD -->\n": await read("theme-head.html"),
    "<!-- CONTACT -->": (await read("contact.html")).replace("{{CONTACT_SITE_KEY}}", CONTACT_SITE_KEY),
    "    <!-- FOOTER -->\n": await read("footer.html"),
  };
}

// ---- i18n ----
// Every locale must have exactly the reference (first) locale's keys.
function checkKeys(reference, other, where) {
  for (const key of new Set([...Object.keys(reference), ...Object.keys(other)])) {
    const at = `${where}.${key}`;
    if (!(key in other)) throw new Error(`missing i18n key ${at}`);
    if (!(key in reference)) throw new Error(`unknown i18n key ${at}`);
    if (typeof reference[key] === "object") checkKeys(reference[key], other[key], at);
  }
}

function message(messages, key) {
  const value = key.split(".").reduce((node, part) => node?.[part], messages);
  if (typeof value !== "string") throw new Error(`no i18n text for "${key}"`);
  return value;
}

// {{t:key}} is escaped, {{html:key}} is authored markup inserted as-is.
function translate(html, messages) {
  return html.replace(/\{\{(t|html):([\w.]+)\}\}/g, (_, mode, key) => {
    const value = message(messages, key);
    return mode === "t" ? escapeHtml(value) : value;
  });
}

// "{title} — {category} artwork" -> filled from `values`.
function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
}

function pageUrl(locale, name) {
  return `${locale.prefix}/${name === "index.html" ? "" : name}`;
}

// Canonical, language alternates and Open Graph locale/url of one page.
function i18nHead(locale, name) {
  const alternates = LOCALES.map(
    (other) => `<link rel="alternate" hreflang="${other.code}" href="${SITE_URL}${pageUrl(other, name)}" />`,
  );
  return [
    `<link rel="canonical" href="${SITE_URL}${pageUrl(locale, name)}" />`,
    ...alternates,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${pageUrl(DEFAULT_LOCALE, name)}" />`,
    `<meta property="og:url" content="${SITE_URL}${pageUrl(locale, name)}" />`,
    `<meta property="og:locale" content="${locale.ogLocale}" />`,
    ...LOCALES.filter((other) => other !== locale).map(
      (other) => `<meta property="og:locale:alternate" content="${other.ogLocale}" />`,
    ),
  ]
    .map((line) => `    ${line}\n`)
    .join("");
}

// The shared header, adjusted to the page it sits on: the home page already
// shows the name, the current page is marked in the menu, and a page with its
// own contact form links to it.
async function headerHtml(name) {
  let html = await readFile(path.join(SRC, "partials/header.html"), "utf8");
  if (name === "index.html") html = html.replace(/ *<a class="top-name".*\n/, "");
  if (name === "illustration.html") html = html.replace('href="{{PREFIX}}/#contact"', 'href="#contact"');
  return html.replace(`href="{{PREFIX}}/${name}"`, (href) => `${href} aria-current="page"`);
}

// Header switcher: links to the same page in every locale (the 404 page only
// exists once, so its links go to the home pages).
function langSwitch(locale, name) {
  const target = name === "404.html" ? "index.html" : name;
  const links = LOCALES.map((other) => {
    const current = other === locale ? ' aria-current="true"' : "";
    return `
          <a href="${pageUrl(other, target)}" hreflang="${other.code}" lang="${other.code}" title="${other.name}"${current}>${other.code.toUpperCase()}</a>`;
  }).join("");
  return `<div class="langs" role="group" aria-label="{{t:nav.language}}">${links}
        </div>`;
}

async function injectTemplate(name, locale, replacements) {
  replacements = {
    "    <!-- HEADER -->\n": await headerHtml(name),
    ...(await loadPartials()),
    ...replacements,
    "    <!-- I18N_HEAD -->\n": i18nHead(locale, name),
    "<!-- LANG_SWITCH -->": langSwitch(locale, name),
  };
  let html = await readFile(path.join(SRC, name), "utf8");
  for (const [marker, value] of Object.entries(replacements)) {
    html = html.replace(marker, () => value);
  }
  html = translate(html, locale.messages)
    .replaceAll("{{LANG}}", locale.code)
    .replaceAll("{{PREFIX}}", locale.prefix)
    .replaceAll("{{CONTACT_URL}}", CONTACT_BASE);
  const outDir = path.join(DIST, locale.prefix);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, name), html);
}

// Assets are cached for a year by nginx (immutable), so a changed CSS/JS file
// needs a new URL. Append a content hash to every local /assets css/js/img link.
async function versionAssets(pages) {
  for (const page of pages) {
    const file = path.join(DIST, page);
    let html = await readFile(file, "utf8");
    const links = [...html.matchAll(/(?:href|src|srcset)="(\/assets\/(?:css|js|img)\/[^"?]+)"/g)];
    for (const [, url] of links) {
      const hash = createHash("sha1").update(await readFile(path.join(DIST, url))).digest("hex").slice(0, 8);
      html = html.replaceAll(`"${url}"`, `"${url}?v=${hash}"`);
    }
    await writeFile(file, html);
  }
}

function sitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES.flatMap((name) => {
    const alternates = LOCALES.map(
      (other) =>
        `    <xhtml:link rel="alternate" hreflang="${other.code}" href="${SITE_URL}${pageUrl(other, name)}" />`,
    ).join("\n");
    return LOCALES.map(
      (locale) =>
        `  <url>\n    <loc>${SITE_URL}${pageUrl(locale, name)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`,
    );
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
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
  const manifest = options["skip-images"]
    ? await manifestFromSources({ sourceDir: ILLUSTRATIONS })
    : await processImages({ sourceDir: ILLUSTRATIONS, outDir: path.join(DIST, "images/gallery") });
  await writeManifest(manifest, path.join(DIST, "data/illustrations.json"));

  // 2. HTML templates, one set per locale
  for (const locale of LOCALES.slice(1)) {
    checkKeys(DEFAULT_LOCALE.messages, locale.messages, locale.code);
  }
  // Content data: same ids and structure in every language.
  for (const locale of LOCALES.slice(1)) {
    checkDataParity(DATA[DEFAULT_LOCALE.code], DATA[locale.code], locale.code);
  }
  for (const locale of LOCALES) {
    const { illustration } = locale.messages;
    const altText = (template) => (item) =>
      format(template, { title: item.title, category: illustration.categories[item.category] });
    await injectTemplate("illustration.html", locale, {
      "<!-- GALLERY -->": galleryHtml(manifest, {
        selection: ILLUSTRATIONS_SELECTION,
        altText: altText(illustration.alt),
      }),
      "{{CONTACT_INTRO}}": "{{t:contact.introIllustration}}",
    });
    await injectTemplate("legal.html", locale, {});
    await injectTemplate("resume.html", locale, resumeBlocks(DATA[locale.code], COMMON, locale.messages));
    await injectTemplate("index.html", locale, {
      "<!-- EXPERIENCES -->": homeExperienceHtml(DATA[locale.code].experiences, locale.messages.index.experience),
      "<!-- PROJECTS -->": projectsHtml(DATA[locale.code].projects, {
        lang: locale.code,
        labels: locale.messages.index.projects,
      }),
      "{{CONTACT_INTRO}}": "{{t:contact.introIndex}}",
    });
  }

  // The 404 page is served for any missing path, so it stays in the default locale.
  await injectTemplate("404.html", DEFAULT_LOCALE, {});

  // 3. Static assets, standalone pages, favicon, profile picture
  await cp(path.join(SRC, "assets"), path.join(DIST, "assets"), { recursive: true });
  await cp(path.join(ROOT, "public/favicon.ico"), path.join(DIST, "favicon.ico"));
  await mkdir(path.join(DIST, "images"), { recursive: true });
  await cp(PROFILE, path.join(DIST, "images/profile.jpg"));

  const pages = LOCALES.flatMap((locale) => PAGES.map((name) => path.join(locale.prefix, name)));
  await versionAssets([...pages, "404.html"]);

  // 4. SEO + social card (profile picture on a branded background)
  await makeOgImage({
    srcPath: PROFILE,
    outPath: path.join(DIST, "assets/img/og.jpg"),
  });
  await writeFile(path.join(DIST, "sitemap.xml"), sitemapXml());
  await writeFile(path.join(DIST, "robots.txt"), robotsTxt());

  console.log(`[build] done in ${((Date.now() - start) / 1000).toFixed(1)}s -> ${path.relative(ROOT, DIST) || "."}/`);
}

build().catch((error) => {
  console.error(`[build] failed: ${error.message}`);
  process.exit(1);
});
