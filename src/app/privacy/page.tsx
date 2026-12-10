import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Hoizon handles contact inquiries, booking details, and privacy-first analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section
      className="section"
      data-screen="free"
      aria-labelledby="privacy-h"
      style={{ paddingTop: "clamp(112px, 12vw, 148px)", paddingBottom: "96px" }}
    >
      <div className="wrap" style={{ maxWidth: "780px" }}>
        <div className="section-head" style={{ marginBottom: "var(--s-7)" }}>
          <p className="t-label mono muted">LEGAL</p>
          <h1 id="privacy-h">Privacy Policy</h1>
          <p className="t-lead">
            Effective 2026. Hoizon collects only the information needed to respond to
            project inquiries and keep this website reliable.
          </p>
        </div>

        <div style={{ display: "grid", gap: "var(--s-6)" }}>
          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>1. Information we collect</h2>
            <p className="muted">
              When you email us at{" "}
              <a className="link" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>{" "}
              or schedule an intro call through Cal.com, we receive the name, email
              address, and project details you choose to share.
            </p>
          </div>

          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>2. Analytics</h2>
            <p className="muted">
              This site uses Vercel Analytics to understand overall page traffic and
              performance without selling personal data or running third-party ad
              trackers.
            </p>
          </div>

          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>3. How we use your information</h2>
            <p className="muted">
              We use your contact details solely to reply to your message, prepare project
              proposals, or deliver agreed work. We do not sell, rent, or trade your
              information.
            </p>
          </div>

          <div style={{ display: "grid", gap: "var(--s-2)" }}>
            <h2>4. Contact &amp; deletion requests</h2>
            <p className="muted">
              To request access to or deletion of any inquiry details you have sent us,
              email{" "}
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
