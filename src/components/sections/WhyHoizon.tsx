import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/content/about";

export function WhyHoizon() {
  return (
    <section
      aria-label="Why Hoizon"
      className="section-pad border-b border-[var(--hairline)] bg-[var(--surface-1)]"
    >
      <div className="container-hoizon grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              index="03"
              label="Why Hoizon"
              heading="Built for results, not hype."
            />
            <p className="type-body mt-5 text-[var(--text-muted)]">
              {aboutContent.mission}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
          {aboutContent.whyHoizon.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.05}>
              <div className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6">
                <span className="type-mono text-[var(--accent)] sm:col-span-2 pt-1">
                  {item.index}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="type-h3 text-[var(--text)]">{item.title}</h3>
                  <p className="type-body mt-2 text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
