"use client";

import Link from "next/link";
import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects, type ProjectItem } from "@/content/projects";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

interface FolderCardProps {
  project: ProjectItem;
  index: number;
  cardRef: React.RefObject<HTMLElement | null>;
  nextCardRef?: React.RefObject<HTMLElement | null>;
  onTabClick: (index: number) => void;
}

function FolderCard({
  project,
  index,
  cardRef,
  nextCardRef,
  onTabClick,
}: FolderCardProps) {
  const { cardTheme } = project;
  const fallbackRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: nextCardRef ?? fallbackRef,
    offset: ["start end", "start 104px"],
  });
  const dimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.34]);

  return (
    <article
      ref={cardRef}
      id={`project-${project.slug}`}
      className="wf-card"
      style={
        {
          "--wf-bg": cardTheme.bg,
          "--wf-fg": cardTheme.fg,
          "--wf-muted": cardTheme.muted,
          "--wf-tag-bg": cardTheme.tagBg,
          "--wf-tag-border": cardTheme.tagBorder,
          "--wf-btn-bg": cardTheme.btnBg,
          "--wf-btn-fg": cardTheme.btnFg,
          "--wf-col": index + 1,
          zIndex: index + 1,
        } as React.CSSProperties
      }
    >
      <div className="wf-card__tabs">
        <button
          type="button"
          className="wf-tab"
          onClick={() => onTabClick(index)}
          aria-label={`Jump to ${project.title}`}
        >
          <span className="wf-tab__num">{project.index}</span>
          <span className="wf-tab__label">{project.tabLabel}</span>
        </button>
      </div>

      <div
        className={`wf-card__body${index === 0 ? " is-first" : ""}${
          index === projects.length - 1 ? " is-last" : ""
        }`}
      >
        {nextCardRef ? (
          <motion.div
            className="wf-card__dim"
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
          />
        ) : null}

        <div className="wf-card__grid">
          <div className="wf-card__left">
            <div className="wf-card__meta">
              <span className="wf-card__cat">
                <i aria-hidden="true" />
                {project.category}
              </span>
            </div>

            <h2 className="wf-card__title">{project.title}</h2>
            <p className="wf-card__summary">{project.shortProblem}</p>

            <div className="wf-card__bottom">
              <ul className="wf-card__tags" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <Link href={`/work/${project.slug}`} className="wf-card__cta">
                <span>View case study</span>
                <span className="wf-card__cta-icon" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
          </div>

          <div className="wf-card__right">
            <BrowserFrame
              src={project.heroScreenshot.src}
              alt={project.heroScreenshot.alt}
              urlLabel={project.heroScreenshot.urlLabel}
              frameBg={cardTheme.frameBg}
              className="wf-card__frame"
              priority={index === 0}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function WorkFolderStack() {
  const ref0 = useRef<HTMLElement | null>(null);
  const ref1 = useRef<HTMLElement | null>(null);
  const ref2 = useRef<HTMLElement | null>(null);
  const cardRefs = [ref0, ref1, ref2];

  const scrollToCard = (index: number) => {
    const el = cardRefs[index]?.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="wf-wrap">
      <div className="wf-rail" role="tablist" aria-label="Jump to project">
        {projects.map((project, idx) => (
          <button
            key={project.slug}
            type="button"
            className="wf-rail__tab"
            onClick={() => scrollToCard(idx)}
          >
            <span className="wf-tab__num">{project.index}</span>
            <span className="wf-tab__label">{project.tabLabel}</span>
          </button>
        ))}
      </div>

      <div className="wf-stack">
        {projects.map((project, idx) => (
          <FolderCard
            key={project.slug}
            project={project}
            index={idx}
            cardRef={cardRefs[idx]}
            nextCardRef={idx < projects.length - 1 ? cardRefs[idx + 1] : undefined}
            onTabClick={scrollToCard}
          />
        ))}
      </div>
    </div>
  );
}
