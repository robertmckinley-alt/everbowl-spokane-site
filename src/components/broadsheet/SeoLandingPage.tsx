import { ArrowLeft, ArrowUpRight, MapPin, Phone } from "lucide-react";

import { BroadsheetFooter } from "@/components/broadsheet/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/broadsheet/BroadsheetHeader";
import { MENU_PRICE_DISCLAIMER, STORE_INFO } from "@/data/everbowl-menu";
import {
  getMenuItemById,
  getSeoPageBySlug,
  type SeoLandingPageData,
} from "@/data/seo-pages";
import { AppLink } from "@/lib/router";

interface SeoLandingPageProps {
  page: SeoLandingPageData;
}

export function SeoLandingPage({ page }: SeoLandingPageProps) {
  const featuredItems = page.featuredItemIds
    .map((id) => getMenuItemById(id))
    .filter((item): item is NonNullable<ReturnType<typeof getMenuItemById>> => Boolean(item));

  const relatedPages = page.relatedSlugs
    .map((slug) => getSeoPageBySlug(slug))
    .filter((item): item is SeoLandingPageData => Boolean(item));

  const isContainHero = page.heroImageFit === "contain";

  return (
    <div className="bs-page" id="top">
      <BroadsheetHeader
        activeNav={page.slug === "catering-spokane-valley" ? "catering" : undefined}
      />

      <main id="main-content">
        {/* 1. Masthead + Hero Split */}
        <section aria-labelledby="seo-page-h1" className="bs-seo-masthead">
          <div className="bs-seo-masthead-inner">
            <nav aria-label="Breadcrumb" className="bs-seo-breadcrumb">
              <AppLink className="bs-seo-crumb-link" to="/">
                <ArrowLeft aria-hidden="true" size={13} strokeWidth={2.2} />
                <span>Home</span>
              </AppLink>
              <span aria-hidden="true" className="bs-seo-crumb-sep">
                /
              </span>
              <span aria-current="page" className="bs-seo-crumb-current">
                {page.navLabel}
              </span>
            </nav>

            <div className="bs-seo-hero-grid">
              <div className="bs-seo-hero-copy-col">
                <span className="bs-craft-eyebrow">{page.kicker}</span>
                <h1 className="bs-seo-h1" id="seo-page-h1">
                  {page.h1}
                </h1>
                <p className="bs-seo-lead">{page.lead}</p>

                <div className="bs-seo-meta-strip">
                  <span>{STORE_INFO.hoursShort}</span>
                  <span aria-hidden="true">·</span>
                  <span>{STORE_INFO.addressLine}</span>
                  <span aria-hidden="true">·</span>
                  <span>{STORE_INFO.landmark}</span>
                </div>

                <div className="bs-seo-action-strip">
                  <a
                    className="bs-cta-stamp"
                    href={STORE_INFO.orderUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>Order online now</span>
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                  </a>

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
                    <span>Call {STORE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className={`bs-seo-hero-media${isContainHero ? " is-contain" : ""}`}>
                <img
                  alt={page.heroImageAlt}
                  className={`bs-seo-hero-img${isContainHero ? " is-contain" : ""}`}
                  decoding="async"
                  src={page.heroImage}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Direct-Order Menu Picks Grid */}
        <section aria-labelledby="seo-picks-heading" className="bs-seo-picks-section">
          <div className="bs-seo-section-inner">
            <div className="bs-seo-section-head">
              <div>
                <div className="bs-locator-label">ORDER DIRECT FROM SPOKANE VALLEY</div>
                <h2 className="bs-section-h2" id="seo-picks-heading">
                  FEATURED MENU PICKS
                </h2>
              </div>
              <p className="bs-ledger-note">
                TAP ANY ITEM TO ORDER DIRECTLY ON INCENTIVIO FOR COUNTER PICKUP
              </p>
            </div>

            <div className="bs-seo-picks-grid">
              {featuredItems.map((item) => (
                <article className="bs-article-pick-card" key={item.id}>
                  <div className="bs-article-pick-media">
                    <img
                      alt={item.imageAlt}
                      className="bs-article-pick-img"
                      loading="lazy"
                      src={item.image}
                    />
                  </div>

                  <div className="bs-article-pick-body">
                    <div>
                      <div className="bs-article-pick-top">
                        <h3 className="bs-article-pick-name">{item.name}</h3>
                        <span className="bs-article-pick-price">{item.price}</span>
                      </div>
                      {item.badge ? (
                        <span className="bs-seo-item-badge">{item.badge}</span>
                      ) : null}
                      <p className="bs-article-pick-ingredients">{item.ingredients}</p>
                    </div>

                    <div className="bs-article-pick-foot">
                      <a
                        className="bs-cta-shear"
                        href={item.orderUrl}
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

            <p className="bs-seo-price-note">{MENU_PRICE_DISCLAIMER}</p>
          </div>
        </section>

        {/* 3. Local Spokane Valley Highlights Grid */}
        <section aria-labelledby="seo-highlights-heading" className="bs-seo-highlights-section">
          <div className="bs-seo-section-inner">
            <div className="bs-seo-section-head">
              <div>
                <div className="bs-locator-label">SPOKANE VALLEY LOCAL ADVANTAGE</div>
                <h2 className="bs-seo-sub-h2" id="seo-highlights-heading">
                  WHY NEIGHBORS STOP AT 13216 E. SPRAGUE AVE
                </h2>
              </div>
            </div>

            <div className="bs-seo-highlights-grid">
              {page.highlights.map((card) => (
                <article className="bs-seo-highlight-card" key={card.label}>
                  <span className="bs-seo-highlight-label">{card.label}</span>
                  <h3 className="bs-seo-highlight-title">{card.title}</h3>
                  <p className="bs-seo-highlight-detail">{card.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. In-Depth Local Editorial Sections */}
        <section aria-label="Local Spokane Valley guide details" className="bs-seo-editorial-section">
          <div className="bs-seo-editorial-inner">
            {page.sections.map((section) => (
              <div className="bs-seo-editorial-block" key={section.heading}>
                <h2 className="bs-article-h2">{section.heading}</h2>
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p className="bs-article-p" key={pIndex}>
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="bs-article-list">
                    {section.bullets.map((bullet, bIndex) => (
                      <li key={bIndex}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            {page.slug === "catering-spokane-valley" ? (
              <aside className="bs-article-callout">
                <div className="bs-article-callout-kicker">BOOK LOCAL GROUP CATERING</div>
                <h3 className="bs-article-callout-title">
                  CALL {STORE_INFO.phoneDisplay} FOR CUSTOM BOWL BARS
                </h3>
                <p className="bs-article-callout-body">
                  Speak directly with our E. Sprague Ave store team for DIY Acai Bowl Bars, labeled
                  individual bowls, hot breakfast melts, and bulk base pints across Spokane Valley,
                  Spokane, Liberty Lake, Post Falls, and Coeur d&apos;Alene.
                </p>
                <div className="bs-seo-callout-actions">
                  <a className="bs-cta-stamp" href={STORE_INFO.phoneHref}>
                    <Phone aria-hidden="true" size={14} strokeWidth={2.2} />
                    <span>Call {STORE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    className="bs-status-btn-secondary"
                    href={STORE_INFO.cateringUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>Corporate Catering Portal</span>
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                  </a>
                </div>
              </aside>
            ) : null}

            {page.slug === "visit-spokane-valley-i90" ? (
              <aside className="bs-article-callout">
                <div className="bs-article-callout-kicker">TRADER JOE&apos;S PLAZA PARKING</div>
                <h3 className="bs-article-callout-title">
                  EXIT 289 (PINES RD) SOUTH TO 13216 E. SPRAGUE AVE
                </h3>
                <p className="bs-article-callout-body">
                  Pull directly into the west side of the Trader Joe&apos;s #296 parking lot beside
                  9Round Fitness and Natural 20 Brewing Co. Open daily 7:00 AM to 7:00 PM with fast
                  surface parking right by our counter door.
                </p>
                <div className="bs-seo-callout-actions">
                  <a
                    className="bs-cta-stamp"
                    href={STORE_INFO.mapsUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MapPin aria-hidden="true" size={14} strokeWidth={2.2} />
                    <span>Open in Google Maps</span>
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                  </a>
                  <a className="bs-status-btn-secondary" href={STORE_INFO.phoneHref}>
                    <Phone aria-hidden="true" size={14} strokeWidth={2.2} />
                    <span>Call {STORE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </aside>
            ) : null}
          </div>
        </section>

        {/* 5. Visible Local FAQ Section */}
        <section aria-labelledby="seo-faq-heading" className="bs-seo-faq-section">
          <div className="bs-seo-editorial-inner">
            <div className="bs-locator-label">LOCAL FREQUENT QUESTIONS</div>
            <h2 className="bs-seo-sub-h2" id="seo-faq-heading">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            <div className="bs-seo-faq-list">
              {page.faqs.map((faq) => (
                <details className="bs-seo-faq-item" key={faq.question} open>
                  <summary className="bs-seo-faq-q">{faq.question}</summary>
                  <p className="bs-seo-faq-a">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Related Spokane Valley Guides Strip */}
        <section aria-labelledby="seo-related-heading" className="bs-seo-related-section">
          <div className="bs-seo-section-inner">
            <div className="bs-seo-section-head">
              <div>
                <div className="bs-locator-label">EXPLORE MORE SPOKANE VALLEY GUIDES</div>
                <h2 className="bs-seo-sub-h2" id="seo-related-heading">
                  RELATED MENUS &amp; LOCAL PAGES
                </h2>
              </div>
              <div className="bs-seo-related-quick">
                <AppLink className="bs-journal-all-link" to="/#menu">
                  Full Interactive Menu
                </AppLink>
                <AppLink className="bs-journal-all-link" to="/journal">
                  The Spokane Journal
                </AppLink>
              </div>
            </div>

            <div className="bs-seo-related-grid">
              {relatedPages.map((rel) => (
                <AppLink className="bs-seo-related-card" key={rel.slug} to={`/${rel.slug}`}>
                  <span className="bs-seo-related-kicker">{rel.kicker}</span>
                  <span className="bs-seo-related-title">{rel.navLabel}</span>
                  <span className="bs-seo-related-cta">
                    <span>Read guide</span>
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                  </span>
                </AppLink>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Local Pickup Footer Bar */}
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
            </div>
          </div>
        </aside>
      </main>

      <BroadsheetFooter />
    </div>
  );
}
