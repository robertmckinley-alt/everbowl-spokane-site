import { ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import { Fragment, useMemo, useState } from "react";

import { BroadsheetFooter } from "@/components/broadsheet/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/broadsheet/BroadsheetHeader";
import {
  isContainJournalImage,
  type JournalFeedPayload,
  type JournalPairedItem,
} from "@/data/journal-types";
import { AppLink } from "@/lib/router";

interface JournalArchivePageProps {
  feed: JournalFeedPayload;
}

const PAGE_BATCH = 24;

function renderOrderPairings(pairedItems: JournalPairedItem[], fallbackDate: string) {
  if (pairedItems.length === 0) {
    return <span className="bs-journal-pairing">{fallbackDate}</span>;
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

export function JournalArchivePage({ feed }: JournalArchivePageProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH);

  const normalizedQuery = search.trim().toLowerCase();
  const isUnfiltered = normalizedQuery === "" && selectedCategory === "All";

  const filteredPosts = useMemo(() => {
    return feed.posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery) ||
        post.dateLabel.toLowerCase().includes(normalizedQuery) ||
        post.pairedItems.some((item) => item.name.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [feed.posts, normalizedQuery, selectedCategory]);

  const leadPost = isUnfiltered && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPool = leadPost ? filteredPosts.slice(1) : filteredPosts;
  const visibleGridPosts = gridPool.slice(0, visibleCount);
  const remainingCount = Math.max(0, gridPool.length - visibleGridPosts.length);

  function handleSelectCategory(category: string) {
    setSelectedCategory(category);
    setVisibleCount(PAGE_BATCH);
  }

  function handleResetFilters() {
    setSearch("");
    setSelectedCategory("All");
    setVisibleCount(PAGE_BATCH);
  }

  return (
    <div className="bs-page" id="top">
      <BroadsheetHeader activeNav="journal" />

      <main id="main-content">
        <section aria-labelledby="journal-archive-title" className="bs-journal-page-masthead">
          <div className="bs-journal-page-masthead-inner">
            <div className="bs-journal-page-topbar">
              <AppLink className="bs-article-back" to="/">
                <ArrowLeft aria-hidden="true" size={14} strokeWidth={2.2} />
                <span>Back to Spokane Valley Broadsheet</span>
              </AppLink>
              <span className="bs-journal-sync-badge">
                UPDATED DAILY · SYNCED {feed.syncedDate} · {feed.totalCount} DISPATCHES
              </span>
            </div>

            <h1 className="bs-journal-page-h1" id="journal-archive-title">
              THE SPOKANE JOURNAL
            </h1>
            <p className="bs-journal-page-sub">
              Inland Northwest trail guides, Spokane Valley neighborhood stops, seasonal stories,
              and counter pairings from E. Sprague Ave.
            </p>
          </div>
        </section>

        <section aria-label="Filter dispatches" className="bs-journal-controls">
          <div className="bs-journal-controls-inner">
            <div className="bs-journal-search-row">
              <div className="bs-journal-search-wrap">
                <Search
                  aria-hidden="true"
                  className="bs-journal-search-icon"
                  size={16}
                  strokeWidth={2}
                />
                <input
                  aria-label="Search Spokane Journal dispatches"
                  className="bs-journal-search-input"
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(PAGE_BATCH);
                  }}
                  placeholder="Search dispatches, Spokane Valley, trails, bowls..."
                  type="search"
                  value={search}
                />
                {search ? (
                  <button
                    aria-label="Clear search"
                    className="bs-journal-search-clear"
                    onClick={() => {
                      setSearch("");
                      setVisibleCount(PAGE_BATCH);
                    }}
                    type="button"
                  >
                    <X aria-hidden="true" size={14} strokeWidth={2.2} />
                  </button>
                ) : null}
              </div>

              <div className="bs-journal-result-count">
                {filteredPosts.length}{" "}
                {filteredPosts.length === 1 ? "DISPATCH" : "DISPATCHES"}
              </div>
            </div>

            <div aria-label="Dispatch categories" className="bs-journal-pills" role="group">
              <button
                aria-pressed={selectedCategory === "All"}
                className={`bs-journal-pill${selectedCategory === "All" ? " is-active" : ""}`}
                onClick={() => handleSelectCategory("All")}
                type="button"
              >
                All ({feed.posts.length})
              </button>
              {feed.categories.map((category) => (
                <button
                  aria-pressed={selectedCategory === category}
                  className={`bs-journal-pill${selectedCategory === category ? " is-active" : ""}`}
                  key={category}
                  onClick={() => handleSelectCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {leadPost ? (
          <section aria-label="Featured latest dispatch" className="bs-journal-featured-band">
            <article className="bs-journal-featured-card">
              <AppLink
                className="bs-journal-featured-media"
                to={`/journal/${leadPost.slug}`}
              >
                <img
                  alt={leadPost.imageAlt}
                  className={`bs-journal-featured-img${
                    isContainJournalImage(leadPost.image, leadPost.imageFit) ? " is-contain" : ""
                  }`}
                  decoding="async"
                  src={leadPost.image}
                />
              </AppLink>

              <div className="bs-journal-featured-body">
                <div>
                  <div className="bs-journal-issue">
                    LATEST DISPATCH · {leadPost.category.toUpperCase()} ·{" "}
                    {leadPost.dateLabel.toUpperCase()}
                  </div>
                  <h2 className="bs-journal-featured-title">
                    <AppLink
                      className="bs-journal-title-link"
                      to={`/journal/${leadPost.slug}`}
                    >
                      {leadPost.title}
                    </AppLink>
                  </h2>
                  <p className="bs-journal-featured-excerpt">{leadPost.excerpt}</p>
                </div>

                <div className="bs-journal-foot">
                  {renderOrderPairings(leadPost.pairedItems, leadPost.dateLabel)}
                  <AppLink
                    className="bs-journal-read"
                    to={`/journal/${leadPost.slug}`}
                  >
                    Read dispatch
                  </AppLink>
                </div>
              </div>
            </article>
          </section>
        ) : null}

        <section aria-label="Journal archive grid" className="bs-journal-archive-band">
          {filteredPosts.length === 0 ? (
            <div className="bs-journal-empty">
              <h2 className="bs-journal-empty-title">NO MATCHING DISPATCHES</h2>
              <p className="bs-journal-empty-copy">
                No stories matched your current search or category filter.
              </p>
              <button
                className="bs-cta-stamp"
                onClick={handleResetFilters}
                type="button"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="bs-journal-archive-grid">
                {visibleGridPosts.map((post) => (
                  <article className="bs-journal-archive-card" key={post.slug}>
                    <AppLink
                      className="bs-journal-archive-media"
                      to={`/journal/${post.slug}`}
                    >
                      <img
                        alt={post.imageAlt}
                        className={`bs-journal-archive-img${
                          isContainJournalImage(post.image, post.imageFit) ? " is-contain" : ""
                        }`}
                        loading="lazy"
                        src={post.image}
                      />
                    </AppLink>

                    <div className="bs-journal-archive-body">
                      <div>
                        <div className="bs-journal-issue">
                          {post.category.toUpperCase()} · {post.dateLabel.toUpperCase()}
                        </div>
                        <h2 className="bs-journal-archive-title">
                          <AppLink
                            className="bs-journal-title-link"
                            to={`/journal/${post.slug}`}
                          >
                            {post.title}
                          </AppLink>
                        </h2>
                        <p className="bs-journal-archive-excerpt">{post.excerpt}</p>
                      </div>

                      <div className="bs-journal-foot">
                        {renderOrderPairings(post.pairedItems, post.dateLabel)}
                        <AppLink
                          className="bs-journal-read"
                          to={`/journal/${post.slug}`}
                        >
                          <span>Read dispatch</span>
                          <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.2} />
                        </AppLink>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {remainingCount > 0 ? (
                <div className="bs-journal-pagination">
                  <button
                    className="bs-cta-stamp"
                    onClick={() => setVisibleCount((count) => count + PAGE_BATCH)}
                    type="button"
                  >
                    Load {Math.min(PAGE_BATCH, remainingCount)} more
                  </button>
                  <button
                    className="bs-status-btn-secondary"
                    onClick={() => setVisibleCount(gridPool.length)}
                    type="button"
                  >
                    Show all ({remainingCount} remaining)
                  </button>
                </div>
              ) : null}
            </>
          )}
        </section>
      </main>

      <BroadsheetFooter />
    </div>
  );
}
