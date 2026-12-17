import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";

import { APP } from "./helpers.mjs";

describe("nginx configuration", () => {
  it("keeps redirects relative: the site is served behind an HTTPS proxy", async () => {
    const conf = await readFile(path.join(APP, "docker/nginx.conf"), "utf8");
    assert.match(conf, /^\s*absolute_redirect\s+off;/m);
  });
});
