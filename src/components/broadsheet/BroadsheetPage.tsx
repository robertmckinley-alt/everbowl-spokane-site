import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Fragment } from "react";

import { BroadsheetFooter } from "@/components/broadsheet/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/broadsheet/BroadsheetHeader";
import { MenuLedger } from "@/components/broadsheet/MenuLedger";
import {
  CRAFT_FRAMES,
  JOURNAL_FALLBACK_ENTRIES,
  OFFICIAL_ASSETS,
  STORE_INFO,
} from "@/data/everbowl-menu";
import {
  isContainJournalImage,
  type JournalFeedPayload,
  type JournalPairedItem,
} from "@/data/journal-types";
import { SEO_PAGES } from "@/data/seo-pages";
import { AppLink } from "@/lib/router";

interface BroadsheetPageProps {
  journalFeed: JournalFeedPayload;
}

function renderOrderPairings(pairedItems: JournalPairedItem[]) {
  if (pairedItems.length === 0) {
    return <span className="bs-journal-pairing">Spokane Valley Dispatch</span>;
  }

  return (
    <div className="bs-journal-pairing-list">
      <span className="bs-journal-pairing-label">Order pairing:</span>
      {pairedItems.map((pick, index) => (
        <Fragment key={pick.id}>
          {index > 0 ? (
            <span aria-hidden="true" className="bs-journal-pair-sep">
              +
            </span>
          ) : null}
          <a
            className="bs-journal-pair-link"
            href={pick.orderUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {pick.name} ({pick.shortPrice}) ↗
          </a>
        </Fragment>
      ))}
    </div>
  );
}

export function BroadsheetPage({ journalFeed }: BroadsheetPageProps) {
  const posts =
    journalFeed.posts.length > 0 ? journalFeed.posts : JOURNAL_FALLBACK_ENTRIES;
  const leadJournal = posts[0];
  const secondaryJournal = posts.slice(1, 3);
  const totalCount = journalFeed.totalCount || posts.length;

  return (
    <div className="bs-page" id="top">
      <BroadsheetHeader activeNav="home" />

      <main id="main-content">
        {/* 1. Compact Magazine Cover Hero */}
        <section aria-labelledby="hero-headline" className="bs-hero">
          <div className="bs-hero-masthead">
            <h1 className="bs-hero-h1" id="hero-headline">
              FUEL FOR SPOKANE.
            </h1>
          </div>

          <div className="bs-hero-grid">
            <div className="bs-hero-media">
              <img
                alt="Two chilled Everbowl layered superfood cups topped with berries, banana, granola, and peanut butter drizzle"
                className="bs-hero-img"
                decoding="async"
                src={OFFICIAL_ASSETS.heroBowls}
              />
            </div>

            <aside aria-label="Spokane Valley counter order rail" className="bs-hero-rail">
              <div className="bs-rail-block">
                <div className="bs-rail-meta-row">
                  <span>SPOKANE VALLEY, WA</span>
                  <span>99216</span>
                </div>
                <p className="bs-rail-address">{STORE_INFO.addressLine}</p>
                <p className="bs-rail-landmark">{STORE_INFO.landmark}</p>
                <p className="bs-rail-hours">OPEN DAILY · 7:00 AM - 7:00 PM</p>

                <div className="bs-rail-actions">
                  <a
                    className="bs-rail-action-link"
                    href={STORE_INFO.mapsUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MapPin aria-hidden="true" size={13} strokeWidth={2.2} />
                    <span>Get directions</span>
                    <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.2} />
                  </a>

                  <a className="bs-rail-action-link" href={STORE_INFO.phoneHref}>
                    <Phone aria-hidden="true" size={13} strokeWidth={2.2} />
                    <span>{STORE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="bs-rail-block">
                <h2 className="bs-rail-feature-title">THE EVERBOWL &amp; WHATEVER BOWL</h2>
                <p className="bs-rail-feature-copy">
                  Cold-blended acai, pitaya, blue majic, mango, or cacao wow layered with granola,
                  fresh fruit, hot melts, and take-home pints.
                </p>
                <span className="bs-rail-price-tag">THE EVERBOWL · $11.99 REG / $14.99 LG</span>
              </div>

              <a
                className="bs-cta-ticket"
                href={STORE_INFO.orderUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Order online</span>
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2.2} />
              </a>
            </aside>
          </div>
        </section>

        {/* 2. Behind the Counter 3-Frame Symmetrical Craft Strip */}
        <section aria-labelledby="craft-heading" className="bs-craft-section" id="craft">
          <div className="bs-craft-header">
            <div className="bs-craft-header-left">
              <span className="bs-craft-eyebrow">BEHIND THE COUNTER</span>
              <h2 className="bs-section-h2" id="craft-heading">
                PREPARED COLD. TOPPED FRESH.
              </h2>
            </div>
            <p className="bs-ledger-note">
              REAL FRUIT BASES · UNLIMITED TOPPINGS · LAYERED WHEN YOU ORDER
            </p>
          </div>

          <div className="bs-craft-grid">
            {CRAFT_FRAMES.map((frame) => (
              <article className="bs-craft-card" key={frame.id}>
                <div className="bs-craft-media">
                  <img
                    alt={frame.imageAlt}
                    className="bs-craft-img"
                    loading="lazy"
                    src={frame.image}
                  />
                </div>
                <div className="bs-craft-body">
                  <span className="bs-craft-index">{frame.tag}</span>
                  <h3 className="bs-craft-title">{frame.title}</h3>
                  <p className="bs-craft-copy">{frame.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Interactive Counter Menu */}
        <MenuLedger />

        {/* 4. Full-Bleed Acai Magenta Catering Diptych */}
        <section aria-labelledby="catering-heading" className="bs-catering" id="catering">
          <div className="bs-catering-media">
            <img
              alt="Friends sharing freshly topped Everbowl superfood bowls with bright orange spoons over a tiled table"
              className="bs-catering-img"
              loading="lazy"
              src={OFFICIAL_ASSETS.bowlsTogether}
            />
          </div>

          <div className="bs-catering-panel">
            <div>
              <span className="bs-eyebrow-box">SPOKANE VALLEY CATERING</span>
              <h2 className="bs-catering-h2" id="catering-heading">
                FEED THE WHOLE CREW.
              </h2>
              <p className="bs-catering-copy">
                Office mornings, Valley hospital teams, school athletics, and weekend gatherings
                across Greater Spokane run smoother with cold-blended acai and build-your-own
                topping bars packed fresh on E. Sprague Ave.
              </p>

              <div className="bs-catering-facts">
                <div className="bs-catering-fact">
                  <strong>BUILD-YOUR-OWN BARS</strong>
                  <span>Bases, organic granola, fresh fruit, and nut butter drizzles packed cold.</span>
                </div>
                <div className="bs-catering-fact">
                  <strong>PRE-PACKED BOWLS</strong>
                  <span>Individual lids labeled cleanly for fast team handoffs.</span>
                </div>
              </div>
            </div>

            <AppLink className="bs-cta-viewfinder" to="/catering-spokane-valley">
              <span>Explore catering</span>
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2.2} />
            </AppLink>
          </div>
        </section>

        {/* 5. The Spokane Journal Print Strip */}
        {leadJournal ? (
          <section aria-labelledby="journal-heading" className="bs-journal-section" id="journal">
            <div className="bs-journal-header">
              <div className="bs-journal-header-left">
                <h2 className="bs-section-h2" id="journal-heading">
                  THE SPOKANE JOURNAL
                </h2>
                <span className="bs-journal-kicker">
                  UPDATED DAILY · {totalCount} DISPATCHES
                </span>
              </div>
              <AppLink className="bs-journal-all-link" to="/journal">
                All Spokane stories
              </AppLink>
            </div>

            <div className="bs-journal-grid">
              <article className="bs-journal-lead">
                <AppLink
                  className="bs-journal-lead-media"
                  to={`/journal/${leadJournal.slug}`}
                >
                  <img
                    alt={leadJournal.imageAlt}
                    className={`bs-journal-lead-img${
                      isContainJournalImage(leadJournal.image, leadJournal.imageFit)
                        ? " is-contain"
                        : ""
                    }`}
                    loading="lazy"
                    src={leadJournal.image}
                  />
                </AppLink>
                <div className="bs-journal-card-body">
                  <div>
                    <div className="bs-journal-issue">
                      {leadJournal.category.toUpperCase()} · {leadJournal.dateLabel.toUpperCase()}
                    </div>
                    <h3 className="bs-journal-title">
                      <AppLink
                        className="bs-journal-title-link"
                        to={`/journal/${leadJournal.slug}`}
                      >
                        {leadJournal.title}
                      </AppLink>
                    </h3>
                    <p className="bs-journal-excerpt">{leadJournal.excerpt}</p>
                  </div>
                  <div className="bs-journal-foot">
                    {renderOrderPairings(leadJournal.pairedItems)}
                    <AppLink
                      className="bs-journal-read"
                      to={`/journal/${leadJournal.slug}`}
                    >
                      Read dispatch
                    </AppLink>
                  </div>
                </div>
              </article>

              <div className="bs-journal-stack">
                {secondaryJournal.map((entry) => (
                  <article className="bs-journal-secondary" key={entry.slug}>
                    <AppLink
                      className="bs-journal-secondary-media"
                      to={`/journal/${entry.slug}`}
                    >
                      <img
                        alt={entry.imageAlt}
                        className={`bs-journal-secondary-img${
                          isContainJournalImage(entry.image, entry.imageFit) ? " is-contain" : ""
                        }`}
                        loading="lazy"
                        src={entry.image}
                      />
                    </AppLink>
                    <div className="bs-journal-secondary-body">
                      <div>
                        <div className="bs-journal-issue">
                          {entry.category.toUpperCase()} · {entry.dateLabel.toUpperCase()}
                        </div>
                        <h3 className="bs-journal-title">
                          <AppLink
                            className="bs-journal-title-link"
                            to={`/journal/${entry.slug}`}
                          >
                            {entry.title}
                          </AppLink>
                        </h3>
                        <p className="bs-journal-excerpt">{entry.excerpt}</p>
                      </div>
                      <div className="bs-journal-foot">
                        {renderOrderPairings(entry.pairedItems)}
                        <AppLink
                          className="bs-journal-read"
                          to={`/journal/${entry.slug}`}
                        >
                          Read dispatch
                        </AppLink>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 5B. Spokane Valley Guides & Specialty Menus Hub */}
        <section aria-labelledby="guides-heading" className="bs-guides-band" id="guides">
          <div className="bs-guides-inner">
            <div className="bs-guides-head">
              <div>
                <div className="bs-locator-label">SPOKANE VALLEY LOCAL DIRECTORY</div>
                <h2 className="bs-guides-h2" id="guides-heading">
                  SPOKANE VALLEY GUIDES &amp; SPECIALTY MENUS
                </h2>
              </div>
              <p className="bs-ledger-note">
                14 LOCAL GUIDES · DIRECT MENU PRICING · 1-CLICK PICKUP ORDERING
              </p>
            </div>

            <div className="bs-guides-grid">
              {SEO_PAGES.map((page) => (
                <AppLink className="bs-guides-link" key={page.slug} to={`/${page.slug}`}>
                  <span className="bs-guides-kicker">{page.kicker}</span>
                  <span className="bs-guides-title">{page.navLabel}</span>
                  <span className="bs-guides-arrow">
                    <span>Explore</span>
                    <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.2} />
                  </span>
                </AppLink>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Spokane Valley Locator & Crew Application Link */}
        <section aria-labelledby="locator-heading" className="bs-locator-section" id="find-us">
          <div className="bs-locator-grid">
            <div className="bs-locator-bay">
              <div>
                <div className="bs-locator-label">COUNTER ADDRESS</div>
                <h2 className="bs-locator-h3" id="locator-heading">
                  {STORE_INFO.addressLine}
                </h2>
                <p className="bs-locator-copy">
                  {STORE_INFO.cityStateZip}
                  <br />
                  {STORE_INFO.landmark}
                  <br />
                  <a className="bs-locator-phone" href={STORE_INFO.phoneHref}>
                    {STORE_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
              <a
                className="bs-cta-route"
                href={STORE_INFO.mapsUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="bs-cta-route-label">
                  <MapPin aria-hidden="true" size={14} strokeWidth={2.2} />
                  Get directions
                </span>
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
              </a>
            </div>

            <div className="bs-locator-bay">
              <div>
                <div className="bs-locator-label">HOURS &amp; PHONE</div>
                <h3 className="bs-locator-h3">7:00 AM - 7:00 PM</h3>
                <p className="bs-locator-copy">
                  Open 7 days a week on E. Sprague Ave. Call us directly or order ahead online for
                  counter pickup.
                </p>
              </div>
              <div className="bs-locator-actions">
                <a className="bs-cta-route" href={STORE_INFO.phoneHref}>
                  <span className="bs-cta-route-label">
                    <Phone aria-hidden="true" size={14} strokeWidth={2.2} />
                    Call {STORE_INFO.phoneDisplay}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                </a>
                <a
                  className="bs-cta-route"
                  href={STORE_INFO.instagramUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Instagram @everbowlspokane</span>
                  <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
                </a>
              </div>
            </div>

            <div className="bs-locator-bay">
              <div>
                <div className="bs-locator-label">SPOKANE VALLEY TEAM</div>
                <h3 className="bs-locator-h3">WORK THE COUNTER</h3>
                <p className="bs-locator-copy">
                  We are hiring friendly counter team members at {STORE_INFO.addressLine}. Apply
                  online and send your resume directly to {STORE_INFO.careersEmail}.
                </p>
              </div>
              <AppLink className="bs-cta-route" to="/careers">
                <span>Apply now</span>
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
              </AppLink>
            </div>
          </div>
        </section>
      </main>

      <BroadsheetFooter />
    </div>
  );
}
