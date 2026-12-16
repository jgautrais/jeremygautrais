// Encode the illustration variants into `dist/images/gallery` and nothing else.
//
// The Docker build runs this in its own stage, which depends only on the
// illustrations and the image pipeline, so the slow encoding stays cached when
// unrelated code changes. `build.mjs` then finds the variants already there and
// skips them.

import path from "node:path";
import { fileURLToPath } from "node:url";

import { processImages } from "./lib/images.mjs";

const ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");

await processImages({
  sourceDir: path.join(ROOT, "public/images/illustration"),
  outDir: path.join(ROOT, "dist/images/gallery"),
});
