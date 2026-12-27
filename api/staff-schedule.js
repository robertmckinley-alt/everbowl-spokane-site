// Staff-only crew schedule builder, served at /schedule behind a shared password.
// The page lists crew names and shifts, so it is never shipped as a public static file:
// it lives in /staff (outside /public) and is only returned after sign-in.
// Set STAFF_SCHEDULE_PASSWORD in the Vercel project's environment variables.
import crypto from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

const COOKIE = "eb_staff";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const BASE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

let builderHtml;
function builder() {
  if (!builderHtml) {
    builderHtml = readFileSync(path.join(process.cwd(), "staff", "schedule-builder.html"), "utf8");
  }
  return builderHtml;
}

function secretFor(password) {
  return crypto.createHash("sha256").update("eb-staff-schedule:" + password).digest();
}

function sign(password, expires) {
  return crypto.createHmac("sha256", secretFor(password)).update(String(expires)).digest("hex");
}

function safeEqual(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

function hasSession(request, password) {
  const raw = request.headers.get("cookie") || "";
  const match = raw.split(/;\s*/).find((part) => part.startsWith(COOKIE + "="));
  if (!match) return false;
  const [expires, mac] = match.slice(COOKIE.length + 1).split(".");
  if (!expires || !mac || Number(expires) < Date.now()) return false;
  return safeEqual(mac, sign(password, expires));
}

function page(body, status = 200, extra = {}) {
  return new Response(body, { status, headers: { ...BASE_HEADERS, ...extra } });
}

function loginPage(message = "") {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Everbowl Spokane staff sign-in</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f4f7;color:#221a2b;font:16px/1.5 system-ui,sans-serif}
form{background:#fff;border:1px solid #e2dce8;border-radius:12px;padding:28px;width:min(92vw,360px);display:flex;flex-direction:column;gap:12px}
h1{font-size:20px;margin:0}label{font-size:14px;font-weight:600}
input{font:inherit;padding:10px;border:1px solid #c9c0d2;border-radius:8px}
button{font:600 15px system-ui,sans-serif;padding:10px;border:0;border-radius:8px;background:#6a2c91;color:#fff;cursor:pointer}
p{margin:0;font-size:14px;color:#b3261e}
</style></head><body>
<form method="post" action="/schedule">
<h1>Everbowl Spokane crew schedule</h1>
<label for="password">Staff password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
${message ? `<p>${message}</p>` : ""}
<button type="submit">Sign in</button>
</form></body></html>`;
}

function notConfigured() {
  return page(loginPage("The schedule is not set up yet. An owner needs to add the staff password in Vercel."), 503);
}

export async function GET(request) {
  const password = process.env.STAFF_SCHEDULE_PASSWORD;
  if (!password) return notConfigured();
  if (hasSession(request, password)) return page(builder());
  return page(loginPage(), 401);
}

export async function POST(request) {
  const password = process.env.STAFF_SCHEDULE_PASSWORD;
  if (!password) return notConfigured();
  let given = "";
  try {
    given = String((await request.formData()).get("password") ?? "");
  } catch {
    given = "";
  }
  if (!given || !safeEqual(given, password)) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return page(loginPage("That password is not right. Try again."), 401);
  }
  const expires = Date.now() + MAX_AGE_SECONDS * 1000;
  const cookie = `${COOKIE}=${expires}.${sign(password, expires)}; Path=/; Max-Age=${MAX_AGE_SECONDS}; HttpOnly; Secure; SameSite=Lax`;
  return new Response(null, { status: 303, headers: { Location: "/schedule", "Set-Cookie": cookie, "Cache-Control": "no-store" } });
}
