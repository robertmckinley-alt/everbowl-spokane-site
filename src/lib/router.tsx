import {
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from "react";

import { BROADSHEET_CANONICAL_URL } from "@/data/everbowl-menu";
import { getSeoPageBySlug } from "@/data/seo-pages";

export type AppRoute =
  | { name: "home" }
  | { name: "journal" }
  | { name: "journal-article"; slug: string }
  | { name: "careers" }
  | { name: "seo-page"; slug: string }
  | { name: "not-found"; pathname: string };

const NAVIGATE_EVENT = "bs:navigate";

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function parseRoute(pathname: string): AppRoute {
  const clean = normalizePathname(pathname);
  if (clean === "/") return { name: "home" };
  if (clean === "/journal") return { name: "journal" };
  if (clean === "/careers") return { name: "careers" };

  if (clean.startsWith("/journal/")) {
    const rest = clean.slice("/journal/".length);
    if (rest && !rest.includes("/")) {
      try {
        return { name: "journal-article", slug: decodeURIComponent(rest) };
      } catch {
        return { name: "journal-article", slug: rest };
      }
    }
  }

  const candidateSlug = clean.slice(1);
  if (candidateSlug && !candidateSlug.includes("/") && getSeoPageBySlug(candidateSlug)) {
    return { name: "seo-page", slug: candidateSlug };
  }

  return { name: "not-found", pathname: clean };
}

function getCurrentPathname(): string {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}

function scrollToHashOrTop(hash: string) {
  if (typeof window === "undefined") return;
  if (hash && hash.startsWith("#")) {
    const targetId = hash.slice(1);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }, 0);
    });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

export function navigate(to: string) {
  if (typeof window === "undefined") return;

  const hashIndex = to.indexOf("#");
  const rawPath = hashIndex >= 0 ? to.slice(0, hashIndex) : to;
  const hash = hashIndex >= 0 ? to.slice(hashIndex) : "";
  const nextPath = normalizePathname(rawPath || "/");
  const nextUrl = `${nextPath}${hash}`;
  const currentUrl = `${normalizePathname(window.location.pathname)}${window.location.hash}`;

  if (nextUrl !== currentUrl) {
    window.history.pushState({}, "", nextUrl);
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
  }

  scrollToHashOrTop(hash);
}

export function useAppRoute(initialPathname?: string): AppRoute {
  const [pathname, setPathname] = useState<string>(
    () => initialPathname ?? getCurrentPathname(),
  );

  useEffect(() => {
    const syncRoute = () => {
      setPathname(getCurrentPathname());
    };

    const handlePopState = () => {
      syncRoute();
      if (window.location.hash) {
        scrollToHashOrTop(window.location.hash);
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener(NAVIGATE_EVENT, syncRoute);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener(NAVIGATE_EVENT, syncRoute);
    };
  }, []);

  return parseRoute(pathname);
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
}

export function AppLink({ to, onClick, target, ...rest }: AppLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target && target !== "_self") return;
    if (!to.startsWith("/") && !to.startsWith("#")) return;

    event.preventDefault();
    navigate(to);
  }

  return <a href={to} onClick={handleClick} target={target} {...rest} />;
}

interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: "website" | "article";
  ogImage?: string;
}

function upsertMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function usePageMeta({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage,
}: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const cleanPath = canonicalPath === "/" ? "/" : canonicalPath.replace(/\/+$/, "");
    const canonicalUrl = `${BROADSHEET_CANONICAL_URL}${cleanPath}`;
    const resolvedImage = ogImage
      ? ogImage.startsWith("http")
        ? ogImage
        : `${BROADSHEET_CANONICAL_URL}${ogImage}`
      : `${BROADSHEET_CANONICAL_URL}/assets/brand/two-parfait-cups.jpg`;

    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    upsertMetaTag("name", "description", description);
    upsertMetaTag("property", "og:title", title);
    upsertMetaTag("property", "og:description", description);
    upsertMetaTag("property", "og:type", ogType);
    upsertMetaTag("property", "og:url", canonicalUrl);
    upsertMetaTag("property", "og:image", resolvedImage);
    upsertMetaTag("name", "twitter:title", title);
    upsertMetaTag("name", "twitter:description", description);
    upsertMetaTag("name", "twitter:image", resolvedImage);
  }, [title, description, canonicalPath, ogType, ogImage]);
}
