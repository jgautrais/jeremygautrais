// Gallery manifest built from the list of source illustrations alone, without
// encoding anything. Used by `build.mjs --skip-images` (fast builds, tests):
// same entries as the image pipeline, pointing at the paths the encoded
// variants would have, with no placeholder.

import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

import { parseFilename } from "./slug.mjs";

const variants = (id, size) => ({
  avif: `/images/gallery/${id}-${size}.avif`,
  webp: `/images/gallery/${id}-${size}.webp`,
  jpg: `/images/gallery/${id}-${size}.jpg`,
});

export async function manifestFromSources({ sourceDir }) {
  const files = (await readdir(sourceDir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  const manifest = [];
  for (const file of files) {
    const parsed = parseFilename(file);
    if (!parsed) continue;
    const { width, height } = await sharp(path.join(sourceDir, file)).metadata();
    manifest.push({
      ...parsed,
      width,
      height,
      thumb: variants(parsed.id, "thumb"),
      full: variants(parsed.id, "full"),
      lqip: "",
    });
  }
  manifest.sort((a, b) => b.id.localeCompare(a.id, "en", { numeric: true }));
  return manifest;
}
