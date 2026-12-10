"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/brand/LogoMark";
import { createLiquidGlass, type LiquidGlassController } from "@/lib/liquidGlass.mjs";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navLinksRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const glassRef = useRef<LiquidGlassController | null>(null);

  const isActive = useCallback(
    (href: string) =>
      href !== "/#process" &&
      href !== "/#about" &&
      (pathname === href || (href === "/work" && pathname.startsWith("/work/"))),
    [pathname]
  );

  const activeIndex = NAV_LINKS.findIndex((item) => isActive(item.href));
  const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  const measurePill = useCallback((idx: number) => {
    const pill = pillRef.current;
    if (!pill) return;
    if (idx < 0) {
      pill.style.opacity = "0";
      return;
    }
    const el = linkRefs.current[idx];
    if (!el) return;
    pill.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
    pill.style.width = `${el.offsetWidth}px`;
    pill.style.opacity = "1";
  }, []);

  useEffect(() => {
    measurePill(targetIndex);
  }, [targetIndex, measurePill]);

  useEffect(() => {
    const onResize = () => measurePill(targetIndex);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [targetIndex, measurePill]);

  useEffect(() => {
    const area = headerRef.current;
    if (!area) return;

    let cancelled = false;
    let mounted = false;
    const initGlass = () => {
      if (cancelled || mounted) return;
      mounted = true;
      const glass = createLiquidGlass(area, {
        transparentOutside: true,
        colors: ["#0d0e11", "#1a1b22", "#3a1d14", "#8a3b1e"],
      });
      glassRef.current = glass;
    };

    const events = ["pointermove", "scroll", "keydown", "touchstart"] as const;
    events.forEach((ev) => window.addEventListener(ev, initGlass, { once: true, passive: true }));
    const timer = window.setTimeout(initGlass, 5000);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, initGlass));
      glassRef.current?.destroy();
      glassRef.current = null;
    };
  }, []);

  useEffect(() => {
    glassRef.current?.refresh();
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <header ref={headerRef} className="hz-header">
      <a className="skip-link" href="#top">
        Skip to content
      </a>

      <div className="hz-nav" data-glass="">
        <Link className="hz-nav__logo" href="/#top" onClick={() => setMenuOpen(false)}>
          <LogoMark size={24} />
          <span>Hoizon</span>
        </Link>

        <nav
          ref={navLinksRef}
          className="hz-nav__links"
          aria-label="Main"
          onMouseLeave={() => setHoveredIndex(null)}
          onBlur={(e) => {
            if (!navLinksRef.current?.contains(e.relatedTarget as Node)) {
              setHoveredIndex(null);
            }
          }}
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="hz-nav__pill"
          />
          {NAV_LINKS.map((item, idx) => (
            <Link
              key={item.href}
              ref={(el) => {
                linkRefs.current[idx] = el;
              }}
              className="hz-nav__link"
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onMouseEnter={() => setHoveredIndex(idx)}
              onFocus={() => setHoveredIndex(idx)}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hz-nav__actions">
          <Link
            className="hz-nav__cta"
            href="/#contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </div>

        <button
          className="hz-nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="hz-mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {menuOpen ? (
              <path
                d="M4.5 4.5l9 9M13.5 4.5l-9 9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2.5 5.5h13M2.5 12.5h13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="hz-nav__drawer" id="hz-mobile-menu" data-glass="">
          <nav className="hz-nav__drawer-links" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                className="hz-nav__drawer-link"
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            className="hz-nav__cta hz-nav__drawer-cta"
            href="/#contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
