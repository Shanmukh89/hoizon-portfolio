import React from "react";

interface BrowserFrameProps {
  src: string;
  alt: string;
  urlLabel?: string;
  className?: string;
  frameBg?: string;
  priority?: boolean;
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
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
        />
      </div>
    </div>
  );
}
