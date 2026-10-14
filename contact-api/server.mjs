// Contact form endpoint: POST /api/contact -> email to CONTACT_TO over SMTP.
// The destination address only exists in this service's environment, never in
// the static site. Without SMTP_HOST (local dev) messages are logged instead.

import { createServer } from "node:http";
import nodemailer from "nodemailer";

const PORT = Number(process.env.PORT ?? 3000);
const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
const SMTP_PORT = Number(process.env.SMTP_PORT ?? 465);
const CONTACT_FROM = process.env.CONTACT_FROM ?? SMTP_USER;

const MAX_BODY = 10_000;
const LIMIT_PER_IP = 5; // messages per window and per IP
const LIMIT_GLOBAL = 30; // messages per window, all IPs
const WINDOW_MS = 60 * 60 * 1000;

const dryRun = !SMTP_HOST;
if (!dryRun && (!SMTP_USER || !SMTP_PASS || !CONTACT_TO)) {
  console.error("SMTP_USER, SMTP_PASS and CONTACT_TO are required when SMTP_HOST is set.");
  process.exit(1);
}

const transport = dryRun
  ? null
  : nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

// ---- Rate limiting (in memory, fine for a single instance) ----
const hits = [];
function allowed(ip) {
  const now = Date.now();
  while (hits.length && now - hits[0].at > WINDOW_MS) hits.shift();
  if (hits.length >= LIMIT_GLOBAL) return false;
  if (hits.filter((hit) => hit.ip === ip).length >= LIMIT_PER_IP) return false;
  hits.push({ ip, at: now });
  return true;
}

function clientIp(req) {
  return (
    req.headers["cf-connecting-ip"] ||
    String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() ||
    req.socket.remoteAddress
  );
}

// ---- Helpers ----
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error("too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function parse(raw, contentType = "") {
  if (contentType.includes("application/json")) return JSON.parse(raw);
  return Object.fromEntries(new URLSearchParams(raw));
}

function send(res, status, payload) {
  if (status >= 400) console.warn(`[contact] ${status} ${payload.error}`);
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(payload));
}

const oneLine = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---- Server ----
const server = createServer(async (req, res) => {
  if (req.url !== "/api/contact") return send(res, 404, { error: "not found" });
  if (req.method !== "POST") return send(res, 405, { error: "method not allowed" });

  let data;
  try {
    data = parse(await readBody(req), req.headers["content-type"]);
  } catch {
    return send(res, 400, { error: "invalid request" });
  }

  // Honeypot: pretend success so bots move on.
  if (data._gotcha) return send(res, 200, { ok: true });

  const name = oneLine(data.name).slice(0, 100);
  const email = oneLine(data.email).slice(0, 200);
  const message = String(data.message ?? "").trim();
  if (!name || !EMAIL.test(email) || message.length < 5 || message.length > 5000) {
    return send(res, 422, { error: "invalid fields" });
  }

  if (!allowed(clientIp(req))) return send(res, 429, { error: "too many messages" });

  try {
    if (dryRun) {
      console.log(`[contact:dry-run] ${name} <${email}>\n${message}`);
    } else {
      await transport.sendMail({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        replyTo: { name, address: email },
        subject: `Portfolio contact: ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
      });
    }
    send(res, 200, { ok: true });
  } catch (error) {
    console.error("send failed:", error.message);
    send(res, 502, { error: "could not send" });
  }
});

server.listen(PORT, () => console.log(`[contact] listening on :${PORT}${dryRun ? " (dry run)" : ""}`));
