// Post-build step: inject server-rendered app HTML and route-specific SEO head tags
// into static HTML files for every route so crawlers get complete HTML without JS.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");
const distIndex = path.join(distDir, "index.html");
const serverEntry = path.join(__dirname, "dist-ssr", "entry-server.js");

const template = fs.readFileSync(distIndex, "utf-8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: could not find empty <div id="root"></div> in dist/index.html');
}

const { PRERENDER_ROUTES, render } = await import(pathToFileURL(serverEntry).href);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceOrThrow(source, regex, replacement, label) {
  if (!regex.test(source)) {
    throw new Error(`prerender: failed to match ${label} in template`);
  }
  return source.replace(regex, () => replacement);
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

for (const route of PRERENDER_ROUTES) {
  const appHtml = render(route.pathname);

  let html = template;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeCanonical = escapeHtml(route.canonicalUrl);
  const safeImage = escapeHtml(route.ogImage);
  const jsonLdString = JSON.stringify(route.jsonLd, null, 2).replace(/<\/script>/gi, "<\\/script>");

  html = replaceOrThrow(html, /<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`, "title");
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*name="description"[^>]*>/,
    `<meta name="description" content="${safeDesc}" />`,
    "meta description",
  );
  html = replaceOrThrow(
    html,
    /<link\s[^>]*rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${safeCanonical}" />`,
    "canonical link",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*property="og:url"[^>]*>/,
    `<meta property="og:url" content="${safeCanonical}" />`,
    "og:url",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*property="og:title"[^>]*>/,
    `<meta property="og:title" content="${safeTitle}" />`,
    "og:title",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*property="og:description"[^>]*>/,
    `<meta property="og:description" content="${safeDesc}" />`,
    "og:description",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*property="og:image"[^>]*>/,
    `<meta property="og:image" content="${safeImage}" />`,
    "og:image",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    "twitter:title",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    "twitter:description",
  );
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*name="twitter:image"[^>]*>/,
    `<meta name="twitter:image" content="${safeImage}" />`,
    "twitter:image",
  );
  html = replaceOrThrow(
    html,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${jsonLdString}\n    </script>`,
    "JSON-LD script",
  );
  html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

  // Verify JSON-LD parses cleanly, priceRange "$$" is preserved, canonical matches, and H1 exists in rendered HTML
  const jsonLdMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!jsonLdMatch) {
    throw new Error(`prerender: missing JSON-LD in ${route.outFile}`);
  }
  JSON.parse(jsonLdMatch[1]);

  if (!html.includes('"priceRange": "$$"')) {
    throw new Error(`prerender: missing "priceRange": "$$" in ${route.outFile}`);
  }

  if (!html.includes(`<link rel="canonical" href="${safeCanonical}" />`)) {
    throw new Error(`prerender: canonical mismatch in ${route.outFile}`);
  }

  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const renderedH1 = h1Match ? decodeHtmlEntities(h1Match[1].replace(/<[^>]+>/g, "")).trim() : "";
  if (renderedH1 !== route.expectedH1) {
    throw new Error(
      `prerender: H1 mismatch for ${route.pathname} (expected "${route.expectedH1}", got "${renderedH1}")`,
    );
  }

  const outPath = path.join(distDir, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
  console.log(`Prerendered dist/${route.outFile} (+${appHtml.length} chars)`);
}

console.log(`Prerendered ${PRERENDER_ROUTES.length} routes successfully.`);
