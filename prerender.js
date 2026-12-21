// Post-build step: inject server-rendered app HTML and route-specific SEO head tags
// into static HTML files for every core route, /journal/<slug> article, and 404.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");
const distIndex = path.join(distDir, "index.html");
const serverEntry = path.join(__dirname, "dist-ssr", "entry-server.js");
const journalIndexPath = path.join(__dirname, "public", "journal-index.json");
const journalDataDir = path.join(__dirname, "public", "journal-data");

const template = fs.readFileSync(distIndex, "utf-8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: could not find empty <div id="root"></div> in dist/index.html');
}

const {
  BROADSHEET_CANONICAL_URL,
  PRERENDER_ROUTES,
  buildJournalArchiveJsonLd,
  buildJournalArticleJsonLd,
  buildRootJsonLd,
  render,
  resolveAbsoluteImage,
} = await import(pathToFileURL(serverEntry).href);

const journalIndex = JSON.parse(fs.readFileSync(journalIndexPath, "utf-8"));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeScriptJson(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function replaceOrThrow(source, regex, replacement, label) {
  if (!regex.test(source)) {
    throw new Error(`prerender: failed to match ${label} in template`);
  }
  return source.replace(regex, () => replacement);
}

const NAMED_ENTITIES = {
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  rsquo: "\u2019",
  lsquo: "\u2018",
  ldquo: "\u201c",
  rdquo: "\u201d",
  mdash: "\u2014",
  ndash: "\u2013",
  nbsp: " ",
};

function decodeHtmlEntities(text) {
  return String(text).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    const lower = entity.toLowerCase();
    if (lower.startsWith("#x")) {
      const code = Number.parseInt(lower.slice(2), 16);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    if (lower.startsWith("#")) {
      const code = Number.parseInt(lower.slice(1), 10);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    return NAMED_ENTITIES[lower] ?? match;
  });
}

function normalizeHeading(text) {
  return decodeHtmlEntities(text).replace(/\s+/g, " ").trim();
}

function renderAndWriteRoute(route, options = {}) {
  const appHtml = render(route.pathname, {
    initialArticle: options.initialArticle,
    initialFeed: options.initialFeed,
  });

  let html = template;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeCanonical = escapeHtml(route.canonicalUrl);
  const safeImage = escapeHtml(route.ogImage);
  const ogType = route.ogType ?? "website";
  const jsonLdString = JSON.stringify(route.jsonLd, null, 2).replace(/<\/script>/gi, "<\\/script>");

  html = replaceOrThrow(html, /<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`, "title");
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*name="description"[^>]*>/,
    `<meta name="description" content="${safeDesc}" />`,
    "meta description",
  );
  if (route.robots) {
    html = replaceOrThrow(
      html,
      /<meta\s[^>]*name="robots"[^>]*>/,
      `<meta name="robots" content="${escapeHtml(route.robots)}" />`,
      "robots meta",
    );
  }
  html = replaceOrThrow(
    html,
    /<link\s[^>]*rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${safeCanonical}" />`,
    "canonical link",
  );

  const ogTypeReplacement = route.publishedTime
    ? `<meta property="og:type" content="${escapeHtml(ogType)}" />\n    <meta property="article:published_time" content="${escapeHtml(route.publishedTime)}" />`
    : `<meta property="og:type" content="${escapeHtml(ogType)}" />`;
  html = replaceOrThrow(
    html,
    /<meta\s[^>]*property="og:type"[^>]*>/,
    ogTypeReplacement,
    "og:type",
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

  const rootReplacement = options.embeddedArticle
    ? `<div id="root">${appHtml}</div>\n    <script id="__JOURNAL_ARTICLE__" type="application/json">${escapeScriptJson(options.embeddedArticle)}</script>`
    : `<div id="root">${appHtml}</div>`;
  html = html.replace('<div id="root"></div>', () => rootReplacement);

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
  const renderedH1 = h1Match ? normalizeHeading(h1Match[1].replace(/<[^>]+>/g, "")) : "";
  const expectedH1 = normalizeHeading(route.expectedH1);
  if (renderedH1 !== expectedH1) {
    throw new Error(
      `prerender: H1 mismatch for ${route.pathname} (expected "${expectedH1}", got "${renderedH1}")`,
    );
  }

  if (ogType === "article") {
    if (!html.includes('<meta property="og:type" content="article" />')) {
      throw new Error(`prerender: missing og:type="article" in ${route.outFile}`);
    }
    if (!html.includes('<article class="bs-article-shell">') || !html.includes('<p class="bs-article-p">')) {
      throw new Error(`prerender: missing semantic article body in ${route.outFile}`);
    }
    const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
    if (headMatch && headMatch[1].includes("https://everbowlspokane.com/blog/")) {
      throw new Error(`prerender: legacy /blog/ reference found in <head> of ${route.outFile}`);
    }
  }

  const outPath = path.join(distDir, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
}

for (const route of PRERENDER_ROUTES) {
  if (route.pathname === "/journal") {
    const latestIsoDate = journalIndex.posts[0]?.isoDate || journalIndex.syncedDate;
    renderAndWriteRoute(
      {
        ...route,
        jsonLd: buildJournalArchiveJsonLd({
          totalCount: journalIndex.totalCount,
          latestIsoDate,
        }),
      },
      { initialFeed: journalIndex },
    );
  } else {
    renderAndWriteRoute(route);
  }
}

for (const post of journalIndex.posts) {
  const articlePath = path.join(journalDataDir, `${post.slug}.json`);
  const article = JSON.parse(fs.readFileSync(articlePath, "utf-8"));
  const articleRoute = {
    pathname: `/journal/${article.slug}`,
    outFile: `journal/${article.slug}/index.html`,
    title: `${article.title} | The Spokane Journal`,
    description: article.excerpt,
    canonicalUrl: `${BROADSHEET_CANONICAL_URL}/journal/${article.slug}`,
    ogType: "article",
    publishedTime: article.isoDate,
    ogImage: resolveAbsoluteImage(article.image),
    expectedH1: article.title,
    jsonLd: buildJournalArticleJsonLd(article),
  };

  renderAndWriteRoute(articleRoute, {
    initialArticle: article,
    embeddedArticle: article,
  });
}

renderAndWriteRoute({
  pathname: "/404",
  outFile: "404.html",
  title: "Page Not Found | Everbowl Spokane Valley",
  description:
    "The page you are looking for does not exist or has moved. Return to the Everbowl Spokane Valley broadsheet.",
  canonicalUrl: `${BROADSHEET_CANONICAL_URL}/404`,
  ogImage: `${BROADSHEET_CANONICAL_URL}/assets/brand/two-parfait-cups.jpg`,
  robots: "noindex, follow",
  expectedH1: "PAGE NOT FOUND",
  jsonLd: buildRootJsonLd(),
});

console.log(
  `Prerendered ${PRERENDER_ROUTES.length} core routes + ${journalIndex.posts.length} journal articles + 404.html successfully.`,
);
