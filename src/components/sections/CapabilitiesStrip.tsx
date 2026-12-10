import React from "react";
import { siteConfig } from "@/content/site";

export function CapabilitiesStrip() {
  return (
    <section
      id="capabilities"
      aria-label="Core capabilities"
      className="border-b border-[var(--hairline)] bg-[var(--surface-1)]"
    >
      <div className="container-hoizon grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {siteConfig.capabilities.map((capability, index) => (
          <div
            key={capability}
            className={`py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 ${
              index >= 2 ? "sm:border-t sm:border-[var(--hairline)] lg:border-t-0" : ""
            } ${index % 2 === 1 ? "sm:border-l sm:border-[var(--hairline)]" : ""}`}
          >
            <span className="type-mono text-[var(--text-faint)] block mb-1.5">
              0{index + 1}
            </span>
            <p className="text-[0.9375rem] font-medium text-[var(--text)]">
              {capability}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
