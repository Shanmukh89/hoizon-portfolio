import React from "react";
import Image from "next/image";

interface BrowserFrameProps {
  src: string;
  alt: string;
  urlLabel?: string;
  className?: string;
  frameBg?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Renders a real website screenshot inside a minimal browser chrome frame.
 */
export function BrowserFrame({
  src,
  alt,
  urlLabel,
  className = "",
  frameBg = "#141417",
  priority = false,
  sizes = "(max-width: 767px) 92vw, (max-width: 1200px) 60vw, 680px",
}: BrowserFrameProps) {
  return (
    <div
      className={`hz-browser ${className}`.trim()}
      style={{ "--bf-bg": frameBg } as React.CSSProperties}
    >
      <div className="hz-browser__bar" aria-hidden="true">
        <span className="hz-browser__dots">
          <i />
          <i />
          <i />
        </span>
        {urlLabel ? <span className="hz-browser__url">{urlLabel}</span> : null}
      </div>
      <div className="hz-browser__viewport">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={85}
        />
      </div>
    </div>
  );
}
