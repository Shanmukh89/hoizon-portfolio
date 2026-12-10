import React from "react";
import { LogoMark } from "./LogoMark";

interface LogoStackedProps {
  className?: string;
  markSize?: number;
}

/**
 * Stacked lockup placeholder (wordmark centered under the horizon line) for footer & social.
 */
export function LogoStacked({ className = "", markSize = 52 }: LogoStackedProps) {
  return (
    <span className={`inline-flex flex-col items-center gap-2.5 text-[var(--text)] ${className}`}>
      <LogoMark size={markSize} />
      <span className="font-sans text-[1.25rem] font-medium tracking-[0.03em] leading-none">
        Hoizon
      </span>
    </span>
  );
}
