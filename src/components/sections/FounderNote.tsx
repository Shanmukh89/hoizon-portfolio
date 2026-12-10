import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/content/about";

export function FounderNote() {
  return (
    <section
      aria-label="Founder Leadership"
      className="section-pad border-b border-[var(--hairline)]"
    >
      <div className="container-hoizon grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader index="06" label="Leadership" />
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <p className="type-h2 text-[var(--text)]">
              Direct work with the founder.
            </p>
            <p className="type-body mt-6 text-[var(--text-muted)]">
              You talk directly with the person building your project. No middlemen and no
              confusing handoffs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6">
              <div>
                <p className="text-[0.9375rem] font-medium text-[var(--text)]">
                  {aboutContent.founder.name}
                </p>
                <p className="type-caption">{aboutContent.founder.title}</p>
              </div>
              <Link
                href="/#about"
                className="link-draw inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                <span>About Hoizon</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
