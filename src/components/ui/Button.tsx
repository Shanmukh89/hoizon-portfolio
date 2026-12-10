import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "xl";
  arrow?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const variantClass = variant === "primary" ? "btn--primary" : "btn--secondary";
  const sizeClass =
    size === "sm" ? "btn--sm" : size === "xl" ? "btn--xl" : "";
  const composed = ["btn", variantClass, sizeClass, className]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {children}
      {arrow ? (
        <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path className="m-arrow__stem" d="M1 6h8" />
          <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
        </svg>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={composed} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={composed}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
