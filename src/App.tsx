import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import { BroadsheetFooter } from "@/components/broadsheet/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/broadsheet/BroadsheetHeader";
import { BroadsheetPage } from "@/components/broadsheet/BroadsheetPage";
import { CareersPage } from "@/components/broadsheet/CareersPage";
import { JournalArchivePage } from "@/components/broadsheet/JournalArchivePage";
import { JournalArticlePage } from "@/components/broadsheet/JournalArticlePage";
import { SeoLandingPage } from "@/components/broadsheet/SeoLandingPage";
import { JOURNAL_FALLBACK_ENTRIES } from "@/data/everbowl-menu";
import type { JournalArticleDetail, JournalFeedPayload } from "@/data/journal-types";
import { getSeoPageBySlug } from "@/data/seo-pages";
import { AppLink, useAppRoute, usePageMeta } from "@/lib/router";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const HOME_TITLE = "Everbowl Spokane Valley | Superfood Bowls, Smoothies & Hot Melts";
export const HOME_DESCRIPTION =
  "Ancestral superfood bowls, smoothies, hot griddle melts, and take-home pints on E. Sprague Ave in Spokane Valley. Open daily 7:00 AM - 7:00 PM.";
export const JOURNAL_TITLE = "The Spokane Journal | Everbowl Spokane Valley";
export const JOURNAL_DESCRIPTION =
  "Daily local outings, Inland Northwest events, and Everbowl Spokane Valley menu pairings near E. Sprague Ave.";
export const CAREERS_TITLE = "Apply to Join the Crew | Everbowl Spokane Valley";
export const CAREERS_DESCRIPTION =
  "Apply to join the Everbowl Spokane Valley counter team at 13216 E. Sprague Ave. Open daily 7:00 AM - 7:00 PM.";

const initialJsonModules = import.meta.glob("./data/journal-initial.json", {
  eager: true,
  import: "default",
});

function buildInitialFeed(): JournalFeedPayload {
  const candidate = Object.values(initialJsonModules)[0] as Partial<JournalFeedPayload> | undefined;

  if (candidate && Array.isArray(candidate.posts) && candidate.posts.length > 0) {
    const categories =
      Array.isArray(candidate.categories) && candidate.categories.length > 0
        ? candidate.categories
        : Array.from(new Set(candidate.posts.map((post) => post.category)));

    return {
      posts: candidate.posts,
      categories,
      totalCount:
        typeof candidate.totalCount === "number" ? candidate.totalCount : candidate.posts.length,
      syncedDate: typeof candidate.syncedDate === "string" ? candidate.syncedDate : "2026-12-19",
      source: candidate.source ?? "live",
    };
  }

  return {
    posts: JOURNAL_FALLBACK_ENTRIES,
    categories: Array.from(new Set(JOURNAL_FALLBACK_ENTRIES.map((post) => post.category))),
    totalCount: JOURNAL_FALLBACK_ENTRIES.length,
    syncedDate: JOURNAL_FALLBACK_ENTRIES[0]?.isoDate ?? "2026-12-18",
    source: "fallback",
  };
}

const INITIAL_FEED = buildInitialFeed();

function NotFoundView() {
  return (
    <div className="bs-page" id="top">
      <BroadsheetHeader />
      <main className="bs-status-shell" id="main-content">
        <div className="bs-status-card">
          <div className="bs-status-code">404 / NOT FOUND</div>
          <h1 className="bs-status-title">PAGE NOT FOUND</h1>
          <p className="bs-status-copy">
            The page you are looking for does not exist or has moved. Return to the Spokane Valley
            broadsheet for our full counter menu and pickup link.
          </p>
          <div className="bs-status-actions">
            <AppLink className="bs-cta-stamp" to="/">
              Go home
            </AppLink>
            <AppLink className="bs-status-btn-secondary" to="/journal">
              The Spokane Journal
            </AppLink>
          </div>
        </div>
      </main>
      <BroadsheetFooter />
    </div>
  );
}

interface AppProps {
  initialPathname?: string;
  initialArticle?: JournalArticleDetail | null;
  initialFeed?: JournalFeedPayload;
}

export default function App({
  initialPathname,
  initialArticle = null,
  initialFeed,
}: AppProps = {}) {
  const route = useAppRoute(initialPathname);
  const [journalFeed, setJournalFeed] = useState<JournalFeedPayload>(
    () => initialFeed ?? INITIAL_FEED,
  );
  const preloadedArticleRef = useRef<JournalArticleDetail | null>(initialArticle);
  const [article, setArticle] = useState<JournalArticleDetail | null>(() =>
    initialArticle && route.name === "journal-article" && initialArticle.slug === route.slug
      ? initialArticle
      : null,
  );
  const [articleLoading, setArticleLoading] = useState(false);

  // Passive click tracking for outbound Incentivio order links (never modifies URLs or blocks navigation).
  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target;
      const anchor = target instanceof Element ? target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;

      try {
        const parsed = new URL(anchor.href, window.location.origin);
        if (
          parsed.hostname === "order.incentivio.com" ||
          parsed.hostname.endsWith(".incentivio.com")
        ) {
          const mik = parsed.searchParams.get("mik") ?? "";
          const label =
            (anchor.getAttribute("aria-label") || anchor.textContent || "")
              .trim()
              .replace(/\s+/g, " ")
              .slice(0, 80) || "Order online";
          const sourcePage = window.location.pathname || "/";
          track("incentivio_item_click", {
            link_type: mik ? "item" : "menu",
            mik: mik || "menu",
            label,
            source_page: sourcePage,
          });
          if (typeof window.gtag === "function") {
            window.gtag("event", "incentivio_item_click", {
              link_type: mik ? "item" : "menu",
              mik: mik || "menu",
              item_label: label,
              source_page: sourcePage,
              link_url: parsed.toString(),
            });
          }
        }
      } catch {
        // Ignore malformed hrefs.
      }
    }

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  // Hydrate full 184+ post archive from /journal-index.json on client mount.
  useEffect(() => {
    const controller = new AbortController();

    fetch("/journal-index.json", { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<JournalFeedPayload>) : null))
      .then((payload) => {
        if (payload && Array.isArray(payload.posts) && payload.posts.length > 0) {
          setJournalFeed(payload);
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
      });

    return () => controller.abort();
  }, []);

  const articleSlug = route.name === "journal-article" ? route.slug : null;

  // Fetch per-article detail JSON when viewing /journal/:slug.
  useEffect(() => {
    if (!articleSlug) {
      setArticle(null);
      setArticleLoading(false);
      return;
    }

    if (preloadedArticleRef.current && preloadedArticleRef.current.slug === articleSlug) {
      setArticle(preloadedArticleRef.current);
      setArticleLoading(false);
      return;
    }

    if (!/^[a-z0-9-]+$/i.test(articleSlug) || articleSlug.length > 180) {
      setArticle(null);
      setArticleLoading(false);
      return;
    }

    const controller = new AbortController();
    setArticle(null);
    setArticleLoading(true);

    fetch(`/journal-data/${encodeURIComponent(articleSlug)}.json`, { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<JournalArticleDetail>) : null))
      .then((detail) => {
        if (!controller.signal.aborted) {
          setArticle(detail);
          setArticleLoading(false);
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        if (!controller.signal.aborted) {
          setArticle(null);
          setArticleLoading(false);
        }
      });

    return () => controller.abort();
  }, [articleSlug]);

  const metaConfig = (() => {
    switch (route.name) {
      case "home":
        return {
          title: HOME_TITLE,
          description: HOME_DESCRIPTION,
          canonicalPath: "/",
          ogType: "website" as const,
        };
      case "journal":
        return {
          title: JOURNAL_TITLE,
          description: JOURNAL_DESCRIPTION,
          canonicalPath: "/journal",
          ogType: "website" as const,
        };
      case "careers":
        return {
          title: CAREERS_TITLE,
          description: CAREERS_DESCRIPTION,
          canonicalPath: "/careers",
          ogType: "website" as const,
        };
      case "seo-page": {
        const seoPage = getSeoPageBySlug(route.slug);
        if (seoPage) {
          return {
            title: seoPage.titleTag,
            description: seoPage.metaDescription,
            canonicalPath: `/${seoPage.slug}`,
            ogType: "website" as const,
            ogImage: seoPage.heroImage,
          };
        }
        return {
          title: "Page Not Found | Everbowl Spokane Valley",
          description: HOME_DESCRIPTION,
          canonicalPath: `/${route.slug}`,
          ogType: "website" as const,
        };
      }
      case "journal-article":
        if (article) {
          return {
            title: `${article.title} | The Spokane Journal`,
            description: article.excerpt,
            canonicalPath: `/journal/${route.slug}`,
            ogType: "article" as const,
            ogImage: article.image,
          };
        }
        return {
          title: articleLoading ? JOURNAL_TITLE : "Story Not Found | The Spokane Journal",
          description: JOURNAL_DESCRIPTION,
          canonicalPath: `/journal/${route.slug}`,
          ogType: "article" as const,
        };
      case "not-found":
        return {
          title: "Page Not Found | Everbowl Spokane Valley",
          description: HOME_DESCRIPTION,
          canonicalPath: route.pathname,
          ogType: "website" as const,
        };
    }
  })();

  usePageMeta(metaConfig);

  const routePattern = (() => {
    switch (route.name) {
      case "home":
        return "/";
      case "journal":
        return "/journal";
      case "journal-article":
        return "/journal/[slug]";
      case "careers":
        return "/careers";
      case "seo-page":
        return `/${route.slug}`;
      case "not-found":
        return "/404";
    }
  })();

  const page = (() => {
    switch (route.name) {
      case "home":
        return <BroadsheetPage journalFeed={journalFeed} />;
      case "journal":
        return <JournalArchivePage feed={journalFeed} />;
      case "journal-article":
        return <JournalArticlePage article={article} loading={articleLoading} />;
      case "careers":
        return <CareersPage />;
      case "seo-page": {
        const seoPage = getSeoPageBySlug(route.slug);
        return seoPage ? <SeoLandingPage page={seoPage} /> : <NotFoundView />;
      }
      case "not-found":
        return <NotFoundView />;
    }
  })();

  return (
    <>
      {page}
      <Analytics />
      <SpeedInsights route={routePattern} />
    </>
  );
}
