import assert from "node:assert/strict";
import { before, describe, it } from "node:test";

import { buildSite, FAKE_ENV } from "./helpers.mjs";

describe("contact section", () => {
  let site;
  before(async () => {
    site = await buildSite();
  });

  for (const locale of ["en", "fr"]) {
    describe(locale, () => {
      let page;
      before(async () => {
        page = await site.page(locale, "index.html");
      });

      it("opens with a title and a short sentence", () => {
        const [section] = page.find("section", { id: "contact" });
        assert.ok(section, "a contact section exists");
        assert.match(section.text, locale === "fr" ? /^Écrivez-moi / : /^Get in touch /);
        assert.equal(page.find("h2", { class: /contact__title/ }).length, 1);
        assert.equal(page.find("p", { class: /contact__intro/ }).length, 1);
      });

      it("keeps the form, wired to the site key and the service given at build time", () => {
        const [form] = page.find("form", { "data-contact-form": "" });
        assert.ok(form, "the contact form exists");
        assert.equal(form.attrs["data-site-key"], FAKE_ENV.CONTACT_SITE_KEY);
        const client = page.find("script", { type: "module", src: /\/v1\/client\.js$/ });
        assert.equal(client.length, 1);
        assert.equal(client[0].attrs.src, `${FAKE_ENV.CONTACT_URL}/v1/client.js`);
        for (const field of ["name", "email", "message", "_gotcha"]) {
          assert.match(form.html, new RegExp(`name="${field}"`));
        }
        assert.match(form.html, /name="_gotcha" tabindex="-1"/, "the honeypot stays out of reach");
        assert.match(form.html, /data-contact-status role="status" aria-live="polite"/);
        for (const key of ["sending", "sent", "invalid", "limited", "error"]) {
          assert.ok(form.attrs[`data-msg-${key}`], `status text ${key}`);
        }
      });
    });
  }
});
