import { ArrowLeft } from "lucide-react";

import { BroadsheetFooter } from "@/components/broadsheet/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/broadsheet/BroadsheetHeader";
import { CrewApplicationForm } from "@/components/broadsheet/CrewApplicationForm";
import { STORE_INFO } from "@/data/everbowl-menu";
import { AppLink } from "@/lib/router";

export function CareersPage() {
  return (
    <div className="bs-page" id="top">
      <BroadsheetHeader />

      <main id="main-content">
        <section aria-labelledby="careers-page-title" className="bs-careers-masthead">
          <div className="bs-careers-masthead-inner">
            <div className="bs-careers-topbar">
              <AppLink className="bs-article-back" to="/">
                <ArrowLeft aria-hidden="true" size={14} strokeWidth={2.2} />
                <span>Back to Spokane Valley Broadsheet</span>
              </AppLink>
              <span className="bs-journal-sync-badge">SPOKANE VALLEY TEAM</span>
            </div>

            <h1 className="bs-careers-h1" id="careers-page-title">
              APPLY TO JOIN THE CREW
            </h1>
            <p className="bs-careers-sub">
              Friendly counter team members preparing cold-blended bowls, smoothies, hot melts,
              and artisan toast daily in Spokane Valley.
            </p>
          </div>
        </section>

        <section aria-label="Store details" className="bs-careers-strip">
          <div className="bs-careers-strip-inner">
            <div className="bs-careers-strip-item">
              <span>{STORE_INFO.fullAddress}</span>
              <span aria-hidden="true">·</span>
              <span>Open daily 7:00 AM - 7:00 PM</span>
              <span aria-hidden="true">·</span>
              <a className="bs-careers-strip-link" href={STORE_INFO.phoneHref}>
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
            <div className="bs-careers-strip-item">
              <span>Applications sent to </span>
              <a className="bs-careers-strip-link" href={`mailto:${STORE_INFO.careersEmail}`}>
                {STORE_INFO.careersEmail}
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Crew application form" className="bs-careers-band">
          <div className="bs-careers-band-inner">
            <CrewApplicationForm />
          </div>
        </section>
      </main>

      <BroadsheetFooter />
    </div>
  );
}
