export interface JournalPairedItem {
  id: string;
  name: string;
  shortPrice: string;
  price: string;
  ingredients: string;
  image: string;
  orderUrl: string;
}

export interface JournalPostSummary {
  slug: string;
  title: string;
  category: string;
  dateLabel: string;
  isoDate: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  sourceUrl: string;
  source: "everbowlspokane" | "broadsheet" | "fallback";
  pairedItems: JournalPairedItem[];
}

export interface JournalInlinePart {
  type: "text" | "strong" | "link";
  text: string;
  href?: string;
  isOrderLink?: boolean;
}

export type JournalBodyBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; parts: JournalInlinePart[] }
  | { type: "list"; items: JournalInlinePart[][] }
  | { type: "callout"; title: string; body: string; ctaLabel: string; ctaHref: string }
  | { type: "credit"; parts: JournalInlinePart[] }
  | { type: "disclaimer"; text: string };

export interface JournalArticleDetail {
  slug: string;
  title: string;
  category: string;
  author: string;
  dateLabel: string;
  isoDate: string;
  updatedDate?: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  sourceUrl: string;
  keywords?: string[];
  blocks: JournalBodyBlock[];
  pairedItems: JournalPairedItem[];
}

export interface JournalFeedPayload {
  posts: JournalPostSummary[];
  categories: string[];
  totalCount: number;
  syncedDate: string;
  source: "live" | "kv" | "fallback";
}

export interface CareerApplicationResponse {
  ok: boolean;
  message: string;
  applicationId?: string;
  emailDelivered?: boolean;
  resumeDownloadUrl?: string | null;
  mailtoUrl?: string;
  recipientEmail?: string;
}

/**
 * Determines whether a Journal card or hero photo should frame with object-fit: contain
 * (studio product/duo cutouts) vs full-bleed cover.
 */
export function isContainJournalImage(
  image: string,
  imageFit?: "cover" | "contain",
): boolean {
  if (imageFit === "contain") return true;
  if (imageFit === "cover") return false;
  return image.includes("/blog-img/duo-") || image.includes("/assets/menu/");
}
