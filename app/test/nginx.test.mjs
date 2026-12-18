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

  it("asks browsers to revalidate HTML, but keeps long caching for versioned assets", async () => {
    const conf = await readFile(path.join(APP, "docker/nginx.conf"), "utf8");
    assert.match(conf, /add_header\s+Cache-Control\s+\$html_cache_control\s+always;/);
    assert.match(conf, /"~\^\(200\|304\|404\):text\/html"\s+"no-cache"/);
    assert.match(conf, /Cache-Control\s+"public, immutable"/);
  });

  it("sends the security headers on assets too, which set their own Cache-Control", async () => {
    const conf = await readFile(path.join(APP, "docker/nginx.conf"), "utf8");
    const headers = await readFile(path.join(APP, "docker/security-headers.conf"), "utf8");
    for (const name of ["X-Frame-Options", "X-Content-Type-Options", "X-XSS-Protection"]) {
      assert.match(headers, new RegExp(`add_header\\s+${name}\\s`));
    }
    const assets = conf.match(/location ~\* [^{]*\{[^}]*\}/)[0];
    assert.match(assets, /include\s+\/etc\/nginx\/security-headers\.conf;/);
    assert.match(conf, /^\s*include\s+\/etc\/nginx\/security-headers\.conf;/m);
  });
});
