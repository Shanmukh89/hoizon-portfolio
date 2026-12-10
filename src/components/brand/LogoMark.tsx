import React from "react";

interface LogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Modular inline SVG placeholder for the Hoizon horizon mark.
 * Proportions: semicircle (24x12), horizon line ~1.6x width (38),
 * line thickness 1/12 of semicircle height (1), gap equal to thickness (1).
 */
export function LogoMark({ className = "", size = 36 }: LogoMarkProps) {
  const height = Math.round((size * 16) / 40);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 40 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 12 A12 12 0 0 1 32 12 Z" fill="var(--accent, #FF6A2B)" />
      <line
        x1="1"
        y1="13.5"
        x2="39"
        y2="13.5"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
