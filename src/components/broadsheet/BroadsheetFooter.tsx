import { OFFICIAL_ASSETS, STORE_INFO } from "@/data/everbowl-menu";
import { SEO_PAGES } from "@/data/seo-pages";
import { AppLink } from "@/lib/router";

export function BroadsheetFooter() {
  return (
    <footer className="bs-footer">
      <div className="bs-footer-inner">
        <div className="bs-footer-top">
          <AppLink aria-label="Everbowl Spokane Valley home" to="/">
            <img
              alt="Everbowl"
              className="bs-footer-logo"
              height={36}
              src={OFFICIAL_ASSETS.logoWhite}
              width={133}
            />
          </AppLink>

          <ul className="bs-footer-links">
            <li>
              <a href={STORE_INFO.orderUrl} rel="noopener noreferrer" target="_blank">
                Order online
              </a>
            </li>
            <li>
              <AppLink to="/catering-spokane-valley">Catering</AppLink>
            </li>
            <li>
              <AppLink to="/journal">Journal</AppLink>
            </li>
            <li>
              <AppLink to="/careers">Careers</AppLink>
            </li>
            <li>
              <a href={STORE_INFO.instagramUrl} rel="noopener noreferrer" target="_blank">
                Instagram
              </a>
            </li>
            <li>
              <a href={STORE_INFO.mapsUrl} rel="noopener noreferrer" target="_blank">
                Directions
              </a>
            </li>
            <li>
              <a href={STORE_INFO.phoneHref}>{STORE_INFO.phoneDisplay}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Spokane Valley Menu Guides" className="bs-footer-guides">
          <span className="bs-footer-guides-label">SPOKANE VALLEY MENU GUIDES</span>
          <ul className="bs-footer-guides-list">
            {SEO_PAGES.map((page) => (
              <li key={page.slug}>
                <AppLink to={`/${page.slug}`}>{page.navLabel}</AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="bs-footer-bottom">
          <span>
            {STORE_INFO.storeName} · {STORE_INFO.fullAddress} · {STORE_INFO.landmark}
          </span>
          <span>
            {STORE_INFO.hoursNote}{" "}
            <a className="bs-footer-phone" href={STORE_INFO.phoneHref}>
              {STORE_INFO.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
