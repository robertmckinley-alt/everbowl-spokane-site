// Everbowl Spokane — journal & sitemap generator.
// Generates /journal data payloads (public/journal-index.json, public/journal-data/*.json,
// src/data/journal-initial.json) and /journal-only public/sitemap.xml.
// Duplicate public/blog/*.html pages are no longer generated; legacy /blog/* routes 301-redirect
// to /journal/* in vercel.json.
// Run: node scripts/generate-blog.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POSTS as ARCHIVE_POSTS, SITE } from "./posts.mjs";
import { LOCAL_POSTS } from "./local-posts.mjs";
import { enrichPublishedPosts } from "./journal-enrich.mjs";

const POSTS = [...LOCAL_POSTS, ...ARCHIVE_POSTS];

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BLOG_DIR = path.join(ROOT, "public", "blog");

// --- UNIQUE IMAGE GUARD (owner requirement: no photo may be used by two posts) ---
{
  const counts = {};
  for (const p of POSTS) counts[p.image] = (counts[p.image] || 0) + 1;
  const dups = Object.entries(counts).filter(([, n]) => n > 1);
  const AI_BANNED = ["9a971840-0b65-4f07-ab00-54336a4f0f74.jpg", "b5c5a817-5e1e-4b3f-b7c3-61c677f0a7bb.jpg", "b52051c7-b0fd-466d-a0e3-45d75298d6fa.jpg", "ee557844-fb66-41b2-8d32-c78a539eb48b.jpg", "a0f7344d-7ab1-4371-a11e-ba41e440b4dd.jpg"];
  const banned = POSTS.filter((p) => AI_BANNED.includes(p.image));
  if (dups.length || banned.length) {
    console.error("BUILD REFUSED: every post must use a UNIQUE, real image.");
    if (dups.length) console.error("Duplicated images:", dups.map(([i, n]) => n + "x " + i).join("; "));
    if (banned.length) console.error("Banned AI images used by:", banned.map((p) => p.slug).join(", "));
    console.error("Fix: run `node scripts/pick-image.mjs` and use exactly the IMAGE/ALT it prints for the offending post(s).");
    process.exit(1);
  }
}

// Ensure legacy public/blog/ HTML files and stylesheet never leak back into builds.
if (fs.existsSync(BLOG_DIR)) {
  for (const entry of fs.readdirSync(BLOG_DIR)) {
    if (entry.endsWith(".html") || entry === "blog.css") {
      fs.unlinkSync(path.join(BLOG_DIR, entry));
    }
  }
  if (fs.readdirSync(BLOG_DIR).length === 0) {
    fs.rmdirSync(BLOG_DIR);
  }
}

// Date gate: only publish posts whose date has arrived in Pacific time.
// Future-dated posts stay in posts.mjs and go live automatically on the
// first build on/after their date (a scheduled daily rebuild handles this).
const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
const published = POSTS.filter((p) => p.date <= TODAY);
const sorted = [...published].sort((a, b) => b.date.localeCompare(a.date));

// Enrich published posts for the Broadsheet SPA (/journal, /journal/<slug>, and SSR initial payload)
const JOURNAL_DATA_DIR = path.join(ROOT, "public", "journal-data");
const SRC_DATA_DIR = path.join(ROOT, "src", "data");
fs.mkdirSync(JOURNAL_DATA_DIR, { recursive: true });
fs.mkdirSync(SRC_DATA_DIR, { recursive: true });

const { indexPayload, articlePayloads } = enrichPublishedPosts(sorted, TODAY);

fs.writeFileSync(
  path.join(ROOT, "public", "journal-index.json"),
  JSON.stringify(indexPayload),
);

const keepJson = new Set();
for (const { slug, article } of articlePayloads) {
  const filename = `${slug}.json`;
  keepJson.add(filename);
  fs.writeFileSync(path.join(JOURNAL_DATA_DIR, filename), JSON.stringify(article));
}
for (const f of fs.readdirSync(JOURNAL_DATA_DIR)) {
  if (f.endsWith(".json") && !keepJson.has(f)) {
    fs.unlinkSync(path.join(JOURNAL_DATA_DIR, f));
  }
}

const initialPayload = {
  posts: indexPayload.posts.slice(0, 6),
  categories: indexPayload.categories,
  totalCount: indexPayload.totalCount,
  syncedDate: TODAY,
  source: "live",
};
fs.writeFileSync(
  path.join(SRC_DATA_DIR, "journal-initial.json"),
  JSON.stringify(initialPayload, null, 2) + "\n",
);

// sitemap (canonical /journal URLs only)
const SEO_LANDING_SLUGS = [
  "acai-bowls-spokane-valley",
  "pitaya-blue-majic-bowls-spokane",
  "smoothies-spokane-valley",
  "avocado-toast-spokane-valley",
  "breakfast-sandwiches-melts-spokane-valley",
  "matcha-cold-brew-spokane-valley",
  "chia-pudding-overnight-oats-spokane",
  "high-protein-greek-yogurt-everfuel-spokane",
  "acai-pints-take-home-desserts-spokane-valley",
  "healthy-breakfast-spokane-valley",
  "gluten-free-vegan-spokane-valley",
  "build-your-own-kids-bowls-spokane-valley",
  "catering-spokane-valley",
  "visit-spokane-valley-i90",
];

const latestJournalDate = sorted[0]?.updated || sorted[0]?.date || TODAY;

const smUrls = [
  `  <url>\n    <loc>${SITE}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  ...SEO_LANDING_SLUGS.map(
    (slug) =>
      `  <url>\n    <loc>${SITE}/${slug}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  ),
  `  <url>\n    <loc>${SITE}/journal</loc>\n    <lastmod>${latestJournalDate}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.85</priority>\n  </url>`,
  `  <url>\n    <loc>${SITE}/careers</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
  ...sorted.map(
    (p) =>
      `  <url>\n    <loc>${SITE}/journal/${p.slug}</loc>\n    <lastmod>${p.updated || p.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
  ),
];
fs.writeFileSync(
  path.join(ROOT, "public", "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${smUrls.join("\n")}\n</urlset>\n`,
);

console.log(
  `Generated ${sorted.length}/${POSTS.length} posts (date-gated at ${TODAY} Pacific) -> journal-index.json + ${articlePayloads.length} journal-data JSONs + src/data/journal-initial.json + sitemap.xml`,
);
