// Test helpers: build the site once per test file into a temporary folder
// (no image encoding, fake contact values), then read its pages.
//
//   const site = await buildSite();
//   const page = site.page("fr", "legal.html");
//   page.find("a", { rel: "canonical" })   // elements by tag + attributes
//   page.title, page.text                  // quick accessors
//
// Never touches dist/. Add new checks as test/*.test.mjs files.

import { execFile } from "node:child_process";
import { cp, mkdtemp, readFile, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { rmSync } from "node:fs";

// Temporary folders live until the test process exits.
async function tempDir(prefix) {
  const dir = await mkdtemp(path.join(tmpdir(), prefix));
  process.on("exit", () => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

const run = promisify(execFile);
export const APP = path.resolve(fileURLToPath(import.meta.url), "../..");

export const FAKE_ENV = {
  CONTACT_SITE_KEY: "test-site-key",
  CONTACT_URL: "https://contact.example.test",
};

// Run the build script of `root` (default: this project) into `out`.
// Resolves { code, stdout, stderr } and never rejects on a failing build.
export async function runBuild(out, { root = APP, args = ["--skip-images"] } = {}) {
  try {
    const { stdout, stderr } = await run(
      process.execPath,
      [path.join(root, "scripts/build.mjs"), ...args, "--out", out],
      { env: { ...process.env, ...FAKE_ENV } },
    );
    return { code: 0, stdout, stderr };
  } catch (error) {
    return { code: error.code, stdout: error.stdout, stderr: error.stderr };
  }
}

// A copy of the project (sources and scripts) that a test may break on
// purpose, e.g. to remove an i18n key. Large and read-only parts are linked.
export async function projectCopy() {
  const dir = await tempDir("portfolio-copy-");
  for (const name of ["src", "scripts", "package.json"]) {
    await cp(path.join(APP, name), path.join(dir, name), { recursive: true });
  }
  for (const name of ["public", "node_modules"]) {
    await symlink(path.join(APP, name), path.join(dir, name));
  }
  return dir;
}

const attributes = (source) =>
  Object.fromEntries([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, k, v = ""]) => [k, v]));

const stripTags = (html) => html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

function parsePage(html) {
  const find = (tag, attrs = {}) =>
    [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>(?:([\\s\\S]*?)</${tag}>)?`, "g"))]
      .map(([, source = "", inner = ""]) => ({ tag, attrs: attributes(source), html: inner, text: stripTags(inner) }))
      .filter((el) => Object.entries(attrs).every(([k, v]) => (v instanceof RegExp ? v.test(el.attrs[k] ?? "") : el.attrs[k] === v)));
  return {
    html,
    find,
    get title() {
      return find("title")[0]?.text;
    },
    get text() {
      return stripTags(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ""));
    },
  };
}

export async function buildSite(options) {
  const dir = await tempDir("portfolio-site-");
  const result = await runBuild(dir, options);
  if (result.code !== 0) throw new Error(`build failed:\n${result.stderr}`);
  return {
    dir,
    read: (file) => readFile(path.join(dir, file), "utf8"),
    // Page of a locale code ("en", "fr"), e.g. page("fr", "legal.html").
    async page(locale, name = "index.html") {
      return parsePage(await readFile(path.join(dir, locale === "en" ? "" : locale, name), "utf8"));
    },
  };
}
