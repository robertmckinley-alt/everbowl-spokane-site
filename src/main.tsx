import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import App from "@/App";
import "@/components/broadsheet/broadsheet.css";
import type { JournalArticleDetail } from "@/data/journal-types";

function readInitialJournalArticle(): JournalArticleDetail | null {
  const el = document.getElementById("__JOURNAL_ARTICLE__");
  if (!el?.textContent) return null;
  try {
    const parsed = JSON.parse(el.textContent) as Partial<JournalArticleDetail>;
    if (parsed && typeof parsed.slug === "string" && typeof parsed.title === "string") {
      return parsed as JournalArticleDetail;
    }
  } catch {
    // Ignore malformed embedded payload; client will fall back to fetch.
  }
  return null;
}

const root = document.getElementById("root")!;
const initialArticle = readInitialJournalArticle();

// Hydrate prerendered HTML when present on `/` so first paint is instant.
if (root.hasChildNodes() && window.location.pathname === "/") {
  hydrateRoot(
    root,
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  createRoot(root).render(
    <StrictMode>
      <App initialArticle={initialArticle} />
    </StrictMode>,
  );
}
