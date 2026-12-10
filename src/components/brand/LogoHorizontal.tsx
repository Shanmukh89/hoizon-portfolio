import React from "react";
import { LogoMark } from "./LogoMark";

interface LogoHorizontalProps {
  className?: string;
}

/**
 * Horizontal lockup placeholder (icon left of wordmark) for navigation.
 */
export function LogoHorizontal({ className = "" }: LogoHorizontalProps) {
  return (
    <span className={`inline-flex items-center gap-3 text-[var(--text)] ${className}`}>
      <LogoMark size={34} />
      <span className="font-sans text-[1.125rem] font-medium tracking-[0.03em] leading-none">
        Hoizon
      </span>
    </span>
  );
}
