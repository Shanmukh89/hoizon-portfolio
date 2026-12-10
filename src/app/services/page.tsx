import type { Metadata } from "next";
import React from "react";
import { services } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Smart websites, customer support chatbots, AI task helpers, custom software, and connected business tools built by Hoizon.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="section services-intro" aria-labelledby="services-page-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label mono muted">SERVICES</p>
            <h1 id="services-page-h">Five ways we help your business.</h1>
            <p className="t-lead">
              We build websites, practical AI helpers, and custom software that save your
              team hours every week.
            </p>
          </div>

          <nav
            aria-label="Jump to service"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "var(--s-2)",
              paddingTop: "var(--s-5)",
              borderTop: "1px solid var(--line)",
            }}
          >
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="pill"
              >
                <span className="mono muted">{service.index}</span>
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {services.map((service) => (
        <section
          key={service.id}
          id={service.id}
          className="section services-block"
          style={{ scrollMarginTop: "var(--nav)" }}
        >
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5" style={{ display: "grid", gap: "var(--s-4)" }}>
                <p className="t-label mono muted">{service.index} &middot; SERVICE</p>
                <h2>{service.title}</h2>
                <p className="muted">{service.summary}</p>
              </div>

              <div
                className="span-6 start-7"
                style={{ display: "grid", gap: "var(--s-6)" }}
              >
                <div
                  className="hz-cols-2"
                  style={{
                    paddingTop: "var(--s-4)",
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  <div>
                    <p className="t-label mono muted" style={{ marginBottom: "var(--s-2)" }}>
                      The problem
                    </p>
                    <p className="muted">{service.problem}</p>
                  </div>
                  <div>
                    <p className="t-label mono muted" style={{ marginBottom: "var(--s-2)" }}>
                      What you get
                    </p>
                    <p>{service.outcome}</p>
                  </div>
                </div>

                <div
                  className="service-included"
                  style={{
                    paddingTop: "var(--s-4)",
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  <div className="service-included__list">
                    <p className="t-label mono muted" style={{ marginBottom: "var(--s-3)" }}>
                      Included
                    </p>
                    <ul className="checks">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

    </>
  );
}
