"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/content/projects";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

export function FeaturedWork() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="grid grid--top work-showcase">
          <div className="span-5">
            <div className="section-head">
              <p className="t-label work-eyebrow">Work</p>
              <h2 id="work-h">Work that works.</h2>
            </div>
            <div className="work-tabs" role="tablist" aria-label="Case studies">
              {projects.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  className="work-tab"
                  onClick={() => setActive(index)}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>
            <div className="work-copy" key={project.slug}>
              <p className="t-label">
                {project.index} &middot; {project.category}
              </p>
              <h3>{project.title}</h3>
              <p>{project.shortProblem}</p>
              <Link className="link work-case-link" href={`/work/${project.slug}`}>
                View case study
              </Link>
            </div>
          </div>

          <div className="span-6 start-7 work-visual work-visual--frame">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="work-frame-wrap"
              >
                <BrowserFrame
                  src={project.heroScreenshot.src}
                  alt={project.heroScreenshot.alt}
                  urlLabel={project.heroScreenshot.urlLabel}
                  frameBg={project.cardTheme.frameBg}
                  priority={active === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
