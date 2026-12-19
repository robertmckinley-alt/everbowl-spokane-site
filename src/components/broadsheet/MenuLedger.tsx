import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { MENU_CATEGORIES, MENU_PRICE_DISCLAIMER } from "@/data/everbowl-menu";

export function MenuLedger() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const [previewItemId, setPreviewItemId] = useState(MENU_CATEGORIES[0].items[0].id);

  const activeCategory =
    MENU_CATEGORIES.find((category) => category.id === activeId) ?? MENU_CATEGORIES[0];

  const activePreviewItem =
    activeCategory.items.find((item) => item.id === previewItemId) ?? activeCategory.items[0];

  const previewCaption = `${activePreviewItem.name.toUpperCase()} · ${activePreviewItem.price}`;

  return (
    <section aria-labelledby="menu-heading" className="bs-ledger-section" id="menu">
      <div className="bs-ledger-header">
        <h2 className="bs-section-h2" id="menu-heading">
          THE MENU
        </h2>
        <p className="bs-ledger-note">
          SPOKANE VALLEY PRICING · {activeCategory.priceNote} · ORDER AHEAD FOR COUNTER PICKUP
        </p>
      </div>

      <div aria-label="Menu categories" className="bs-tabs-bar" role="tablist">
        {MENU_CATEGORIES.map((category) => {
          const isSelected = category.id === activeCategory.id;
          return (
            <button
              aria-controls={`panel-${category.id}`}
              aria-selected={isSelected}
              className="bs-tab-btn"
              id={`tab-${category.id}`}
              key={category.id}
              onClick={() => {
                setActiveId(category.id);
                setPreviewItemId(category.items[0].id);
              }}
              role="tab"
              type="button"
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        aria-labelledby={`tab-${activeCategory.id}`}
        className="bs-ledger-grid"
        id={`panel-${activeCategory.id}`}
        role="tabpanel"
      >
        <div className="bs-ledger-preview-col">
          <div className="bs-ledger-sticky">
            <div className="bs-ledger-photo-wrap">
              <img
                alt={activePreviewItem.imageAlt}
                className="bs-ledger-photo"
                loading="lazy"
                src={activePreviewItem.image}
              />
            </div>
            <div className="bs-ledger-caption">
              <div className="bs-ledger-caption-kicker">{previewCaption}</div>
              <p className="bs-ledger-caption-summary">{activePreviewItem.ingredients}</p>
              <div className="bs-ledger-caption-meta">
                <span>{activeCategory.items.length} ITEMS LISTED</span>
                <span>{activeCategory.priceNote}</span>
              </div>
              <a
                className="bs-ledger-preview-cta"
                href={activePreviewItem.orderUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Order {activePreviewItem.name}</span>
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </div>

        <div className="bs-ledger-rows">
          {activeCategory.items.map((item) => {
            const isActivePreview = activePreviewItem.id === item.id;

            return (
              <article
                className={`bs-ledger-row${isActivePreview ? " is-active" : ""}`}
                key={item.id}
              >
                <button
                  aria-pressed={isActivePreview}
                  className="bs-item-trigger"
                  onClick={() => setPreviewItemId(item.id)}
                  onFocus={() => setPreviewItemId(item.id)}
                  onMouseEnter={() => setPreviewItemId(item.id)}
                  type="button"
                >
                  <span className="bs-item-row-main">
                    <img
                      alt={item.imageAlt}
                      className="bs-mobile-item-thumb"
                      height={64}
                      loading="lazy"
                      src={item.image}
                      width={64}
                    />
                    <span className="bs-item-copy">
                      <span className="bs-item-head">
                        <span className="bs-item-name">{item.name}</span>
                        {item.badge ? <span className="bs-item-badge">{item.badge}</span> : null}
                      </span>
                      <span className="bs-item-ingredients">{item.ingredients}</span>
                    </span>
                  </span>
                </button>

                <div className="bs-row-actions">
                  <span className="bs-item-price">{item.price}</span>

                  <a
                    aria-label={`Order online: ${item.name}`}
                    className="bs-cta-shear"
                    href={item.orderUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>Order online</span>
                    <ArrowUpRight aria-hidden="true" size={13} strokeWidth={2.2} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="bs-menu-disclaimer-wrap">
        <p className="bs-menu-disclaimer">{MENU_PRICE_DISCLAIMER}</p>
      </div>
    </section>
  );
}
