import { ArrowLeft, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Fragment } from "react";

import { BroadsheetFooter } from "@/components/broadsheet/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/broadsheet/BroadsheetHeader";
import { STORE_INFO } from "@/data/everbowl-menu";
import {
  isContainJournalImage,
  type JournalArticleDetail,
  type JournalBodyBlock,
  type JournalInlinePart,
} from "@/data/journal-types";
import { AppLink } from "@/lib/router";

interface JournalArticlePageProps {
  article: JournalArticleDetail | null;
  loading?: boolean;
}

function isSafeHref(href: string | undefined): href is string {
  if (!href) return false;
  if (href.startsWith("/")) return true;
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function renderInlineParts(parts: JournalInlinePart[]) {
  return parts.map((part, index) => {
    if (part.type === "strong") {
      return <strong key={index}>{part.text}</strong>;
    }

    if (part.type === "link" && isSafeHref(part.href)) {
      const isOrderLink = Boolean(part.isOrderLink);
      const linkClass = isOrderLink ? "bs-article-order-link" : "bs-article-inline-link";
      const orderAriaLabel = isOrderLink ? `Order ${part.text} online` : undefined;

      if (part.href.startsWith("/")) {
        return (
          <AppLink aria-label={orderAriaLabel} className={linkClass} key={index} to={part.href}>
            <span>{part.text}</span>
            {isOrderLink ? <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.3} /> : null}
          </AppLink>
        );
      }
      return (
        <a
          aria-label={orderAriaLabel}
          className={linkClass}
          href={part.href}
          key={index}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span>{part.text}</span>
          {isOrderLink ? <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.3} /> : null}
        </a>
      );
    }

    return <Fragment key={index}>{part.text}</Fragment>;
  });
}

function renderBlock(block: JournalBodyBlock, index: number) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 className="bs-article-h2" key={index}>
          {block.text}
        </h2>
      ) : (
        <h3 className="bs-article-h3" key={index}>
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p className="bs-article-p" key={index}>
          {renderInlineParts(block.parts)}
        </p>
      );
    case "list":
      return (
        <ul className="bs-article-list" key={index}>
          {block.items.map((itemParts, itemIndex) => (
            <li key={itemIndex}>{renderInlineParts(itemParts)}</li>
          ))}
        </ul>
      );
    case "callout": {
      const safeCta = isSafeHref(block.ctaHref) ? block.ctaHref : STORE_INFO.orderUrl;
      const isInternal = safeCta.startsWith("/");
      return (
        <aside className="bs-article-callout" key={index}>
          <div className="bs-article-callout-kicker">SPOKANE VALLEY PAIRING</div>
          <h3 className="bs-article-callout-title">{block.title}</h3>
          <p className="bs-article-callout-body">{block.body}</p>
          {block.ctaLabel ? (
            isInternal ? (
              <AppLink className="bs-cta-stamp" to={safeCta}>
                <span>{block.ctaLabel}</span>
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
              </AppLink>
            ) : (
              <a
                className="bs-cta-stamp"
                href={safeCta}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>{block.ctaLabel}</span>
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
              </a>
            )
          ) : null}
        </aside>
      );
    }
    case "credit":
      return (
        <p className="bs-article-credit" key={index}>
          {renderInlineParts(block.parts)}
        </p>
      );
    case "disclaimer":
      return (
        <p className="bs-article-disclaimer" key={index}>
          {block.text}
        </p>
      );
  }
}

export function JournalArticlePage({ article, loading = false }: JournalArticlePageProps) {
  if (loading && !article) {
    return (
      <div className="bs-page" id="top">
        <BroadsheetHeader activeNav="journal" />
        <main className="bs-article-not-found" id="main-content">
          <div aria-live="polite" className="bs-status-card">
            <div className="bs-status-code">THE SPOKANE JOURNAL</div>
            <h1 className="bs-status-title">LOADING DISPATCH</h1>
            <p className="bs-status-copy">
              Fetching this Spokane Valley story and counter pairings...
            </p>
          </div>
        </main>
        <BroadsheetFooter />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="bs-page" id="top">
        <BroadsheetHeader activeNav="journal" />
        <main className="bs-article-not-found" id="main-content">
          <div className="bs-status-card">
            <div className="bs-status-code">404 / DISPATCH NOT FOUND</div>
            <h1 className="bs-status-title">DISPATCH NOT FOUND</h1>
            <p className="bs-status-copy">
              That Spokane Journal dispatch could not be found or has moved. Browse the full daily
              archive or return to the Spokane Valley broadsheet.
            </p>
            <div className="bs-status-actions">
              <AppLink className="bs-cta-stamp" to="/journal">
                Back to The Spokane Journal
              </AppLink>
              <AppLink className="bs-status-btn-secondary" to="/">
                Return home
              </AppLink>
            </div>
          </div>
        </main>
        <BroadsheetFooter />
      </div>
    );
  }

  return (
    <div className="bs-page" id="top">
      <BroadsheetHeader activeNav="journal" />

      <main id="main-content">
        <article className="bs-article-shell">
          <header className="bs-article-header">
            <div className="bs-article-header-inner">
              <AppLink className="bs-article-back" to="/journal">
                <ArrowLeft aria-hidden="true" size={14} strokeWidth={2.2} />
                <span>Back to The Spokane Journal</span>
              </AppLink>

              <div className="bs-article-kicker">{article.category.toUpperCase()}</div>
              <h1 className="bs-article-h1">{article.title}</h1>

              <div className="bs-article-meta">
                <span>{article.author}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.isoDate}>{article.dateLabel}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </div>
          </header>

          <div className="bs-article-hero-wrap">
            <div className="bs-article-hero-media">
              <img
                alt={article.imageAlt}
                className={`bs-article-hero-img${
                  isContainJournalImage(article.image, article.imageFit) ? " is-contain" : ""
                }`}
                decoding="async"
                src={article.image}
              />
            </div>
          </div>

          <div className="bs-article-body">
            {article.blocks.map((block, index) => renderBlock(block, index))}
          </div>

          {article.pairedItems.length > 0 ? (
            <section aria-labelledby="article-picks-heading" className="bs-article-picks">
              <div className="bs-article-picks-inner">
                <div className="bs-article-picks-head">
                  <div className="bs-locator-label">SPOKANE VALLEY PAIRINGS</div>
                  <h2 className="bs-article-picks-h2" id="article-picks-heading">
                    ORDER THIS STORY&apos;S PICKS
                  </h2>
                </div>

                <div className="bs-article-picks-grid">
                  {article.pairedItems.map((pick) => (
                    <article className="bs-article-pick-card" key={pick.id}>
                      <div className="bs-article-pick-media">
                        <img
                          alt={pick.name}
                          className="bs-article-pick-img"
                          loading="lazy"
                          src={pick.image}
                        />
                      </div>

                      <div className="bs-article-pick-body">
                        <div>
                          <div className="bs-article-pick-top">
                            <h3 className="bs-article-pick-name">{pick.name}</h3>
                            <span className="bs-article-pick-price">{pick.price}</span>
                          </div>
                          <p className="bs-article-pick-ingredients">{pick.ingredients}</p>
                        </div>

                        <div className="bs-article-pick-foot">
                          <a
                            className="bs-cta-shear"
                            href={pick.orderUrl}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <span>Order now</span>
                            <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.2} />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          <aside aria-label="Spokane Valley counter pickup" className="bs-article-pickup-strip">
            <div className="bs-article-pickup-inner">
              <div>
                <div className="bs-locator-label">SPOKANE VALLEY COUNTER PICKUP</div>
                <p className="bs-article-pickup-info">
                  {STORE_INFO.addressLine}, {STORE_INFO.cityStateZip} · {STORE_INFO.hoursShort} ·{" "}
                  <a className="bs-locator-phone" href={STORE_INFO.phoneHref}>
                    {STORE_INFO.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="bs-article-pickup-actions">
                <a
                  className="bs-status-btn-secondary"
                  href={STORE_INFO.mapsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MapPin aria-hidden="true" size={14} strokeWidth={2.2} />
                  <span>Get directions</span>
                </a>
                <a className="bs-status-btn-secondary" href={STORE_INFO.phoneHref}>
                  <Phone aria-hidden="true" size={14} strokeWidth={2.2} />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
                <a
                  className="bs-cta-stamp"
                  href={STORE_INFO.orderUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Order online</span>
                  <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                </a>
                <AppLink className="bs-status-btn-secondary" to="/journal">
                  All dispatches
                </AppLink>
              </div>
            </div>
          </aside>
        </article>
      </main>

      <BroadsheetFooter />
    </div>
  );
}
