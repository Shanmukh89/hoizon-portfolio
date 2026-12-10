import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms governing use of hoizonai.com and project engagements with Hoizon.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section
      className="section"
      data-screen="free"
      aria-labelledby="terms-h"
      style={{ paddingTop: "clamp(112px, 12vw, 148px)", paddingBottom: "96px" }}
    >
      <div className="wrap" style={{ maxWidth: "780px" }}>
        <div className="section-head" style={{ marginBottom: "var(--s-7)" }}>
          <p className="t-label mono muted">LEGAL</p>
          <h1 id="terms-h">Terms of Service</h1>
          <p className="t-lead">
            Effective 2026. These terms apply to your use of hoizonai.com and general
            inquiries submitted through the site.
          </p>
        </div>

        <div style={{ display: "grid", gap: "var(--s-6)" }}>
          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>1. Website use</h2>
            <p className="muted">
              The content, case studies, and visuals on this website are provided for
              informational purposes. You may not scrape, republish, or misrepresent
              Hoizon&apos;s work as your own.
            </p>
          </div>

          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>2. Client engagements</h2>
            <p className="muted">
              Project scope, timelines, pricing, and ownership of deliverables are agreed
              in writing before build work begins. Upon full payment, custom project
              deliverables belong to the client as specified in the project agreement.
            </p>
          </div>

          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>3. Third-party links</h2>
            <p className="muted">
              Case studies link to live external websites and previews. Hoizon is not
              responsible for the availability or third-party terms of external domains.
            </p>
          </div>

          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>4. Contact</h2>
            <p className="muted">
              Questions regarding these terms can be sent to{" "}
              <a className="link" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
