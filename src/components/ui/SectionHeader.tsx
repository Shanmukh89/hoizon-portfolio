import React from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  heading?: string;
  sticky?: boolean;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  heading,
  sticky = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`${sticky ? "lg:sticky lg:top-28" : ""} ${className}`}>
      <p className="type-mono text-[var(--text-muted)]">
        <span className="text-[var(--accent)]">{index}</span> / {label}
      </p>
      {heading ? <h2 className="type-h2 mt-4 text-[var(--text)]">{heading}</h2> : null}
    </div>
  );
}
