import { ArrowUpRight } from "lucide-react";

import { OFFICIAL_ASSETS, STORE_INFO } from "@/data/everbowl-menu";
import { AppLink } from "@/lib/router";

interface BroadsheetHeaderProps {
  activeNav?: "home" | "journal" | "catering";
}

export function BroadsheetHeader({ activeNav = "home" }: BroadsheetHeaderProps) {
  const isJournal = activeNav === "journal";
  const isCatering = activeNav === "catering";

  return (
    <>
      <a className="bs-skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="bs-header">
        <div className="bs-header-inner">
          <AppLink aria-label="Everbowl Spokane Valley home" className="bs-brand-lockup" to="/">
            <img
              alt="Everbowl"
              className="bs-brand-logo"
              height={30}
              src={OFFICIAL_ASSETS.logoBlack}
              width={111}
            />
            <span aria-hidden="true" className="bs-brand-divider" />
            <span className="bs-brand-city">{STORE_INFO.cityLabel}</span>
          </AppLink>

          <nav aria-label="Primary navigation" className="bs-nav">
            <ul className="bs-nav-links">
              <li>
                <AppLink className="bs-nav-link" to="/#menu">
                  Menu
                </AppLink>
              </li>
              <li>
                <AppLink
                  aria-current={isCatering ? "page" : undefined}
                  className={`bs-nav-link${isCatering ? " is-active" : ""}`}
                  to="/catering-spokane-valley"
                >
                  Catering
                </AppLink>
              </li>
              <li>
                <AppLink
                  aria-current={isJournal ? "page" : undefined}
                  className={`bs-nav-link${isJournal ? " is-active" : ""}`}
                  to="/journal"
                >
                  Journal
                </AppLink>
              </li>
              <li>
                <AppLink className="bs-nav-link" to="/#find-us">
                  Find Us
                </AppLink>
              </li>
            </ul>

            <a
              className="bs-cta-stamp"
              href={STORE_INFO.orderUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Order online</span>
              <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
            </a>
          </nav>
        </div>
      </header>

      <nav aria-label="Section jump links" className="bs-mobile-subnav">
        <AppLink to="/#menu">Menu</AppLink>
        <AppLink
          aria-current={isCatering ? "page" : undefined}
          className={isCatering ? "is-active" : undefined}
          to="/catering-spokane-valley"
        >
          Catering
        </AppLink>
        <AppLink
          aria-current={isJournal ? "page" : undefined}
          className={isJournal ? "is-active" : undefined}
          to="/journal"
        >
          Journal
        </AppLink>
        <AppLink to="/#find-us">Find Us</AppLink>
      </nav>
    </>
  );
}
