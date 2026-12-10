import type { Metadata } from "next";
import React from "react";
import { WorkFolderStack } from "@/components/sections/WorkFolderStack";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Work & Case Studies",
  description:
    "Explore Hoizon's software, web development, and AI chatbot builds including Gelafehaus, Portfolio, and Website Support Bot.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section
      className="section work-page-section"
      data-screen="free"
      aria-labelledby="work-page-h"
    >
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: "clamp(28px, 4vw, 48px)" }}>
          <p className="t-label mono muted">OUR WORK</p>
          <h1 id="work-page-h">Projects we have built.</h1>
          <p className="t-lead">
            Software systems, fast company sites, and grounded support assistants built
            for everyday operations.
          </p>
        </div>

        <WorkFolderStack />
      </div>
    </section>
  );
}
