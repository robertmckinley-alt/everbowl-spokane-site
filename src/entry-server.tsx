import { StrictMode } from "react";
import { renderToString } from "react-dom/server";

import App, {
  CAREERS_DESCRIPTION,
  CAREERS_TITLE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  JOURNAL_DESCRIPTION,
  JOURNAL_TITLE,
} from "@/App";
import { BROADSHEET_CANONICAL_URL } from "@/data/everbowl-menu";
import type { JournalArticleDetail, JournalFeedPayload } from "@/data/journal-types";
import {
  buildJournalArchiveJsonLd,
  buildJournalArticleJsonLd,
  buildRootJsonLd,
  buildSeoPageJsonLd,
  buildSimplePageJsonLd,
  SEO_PAGES,
} from "@/data/seo-pages";

export interface PrerenderRouteMeta {
  pathname: string;
  outFile: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  robots?: string;
  expectedH1: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE = `${BROADSHEET_CANONICAL_URL}/assets/brand/two-parfait-cups.jpg`;

export function resolveAbsoluteImage(imagePath: string): string {
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  return `${BROADSHEET_CANONICAL_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

export {
  BROADSHEET_CANONICAL_URL,
  buildJournalArchiveJsonLd,
  buildJournalArticleJsonLd,
  buildRootJsonLd,
};

export const PRERENDER_ROUTES: PrerenderRouteMeta[] = [
  {
    pathname: "/",
    outFile: "index.html",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonicalUrl: `${BROADSHEET_CANONICAL_URL}/`,
    ogImage: DEFAULT_OG_IMAGE,
    expectedH1: "FUEL FOR SPOKANE.",
    jsonLd: buildRootJsonLd(),
  },
  {
    pathname: "/journal",
    outFile: "journal/index.html",
    title: JOURNAL_TITLE,
    description: JOURNAL_DESCRIPTION,
    canonicalUrl: `${BROADSHEET_CANONICAL_URL}/journal`,
    ogImage: DEFAULT_OG_IMAGE,
    expectedH1: "THE SPOKANE JOURNAL",
    jsonLd: buildSimplePageJsonLd({
      pathname: "/journal",
      name: JOURNAL_TITLE,
      description: JOURNAL_DESCRIPTION,
      breadcrumbLabel: "The Spokane Journal",
    }),
  },
  {
    pathname: "/careers",
    outFile: "careers/index.html",
    title: CAREERS_TITLE,
    description: CAREERS_DESCRIPTION,
    canonicalUrl: `${BROADSHEET_CANONICAL_URL}/careers`,
    ogImage: DEFAULT_OG_IMAGE,
    expectedH1: "APPLY TO JOIN THE CREW",
    jsonLd: buildSimplePageJsonLd({
      pathname: "/careers",
      name: CAREERS_TITLE,
      description: CAREERS_DESCRIPTION,
      breadcrumbLabel: "Careers",
    }),
  },
  ...SEO_PAGES.map((page) => ({
    pathname: `/${page.slug}`,
    outFile: `${page.slug}/index.html`,
    title: page.titleTag,
    description: page.metaDescription,
    canonicalUrl: `${BROADSHEET_CANONICAL_URL}/${page.slug}`,
    ogImage: resolveAbsoluteImage(page.heroImage),
    expectedH1: page.h1,
    jsonLd: buildSeoPageJsonLd(page),
  })),
];

export function render(
  pathname = "/",
  options?: {
    initialArticle?: JournalArticleDetail | null;
    initialFeed?: JournalFeedPayload;
  },
) {
  return renderToString(
    <StrictMode>
      <App
        initialArticle={options?.initialArticle}
        initialFeed={options?.initialFeed}
        initialPathname={pathname}
      />
    </StrictMode>,
  );
}
