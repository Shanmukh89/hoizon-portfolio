"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

const INDUSTRY_COPY: Record<
  string,
  { name: string; description: string; photo?: { src: string; alt: string } }
> = {
  "01": {
    name: "Software & Tech",
    description: "Tools and apps built around your product.",
    photo: {
      src: "/industries/01-software.jpg",
      alt: "Software workstation with desktop display and keyboard",
    },
  },
  "02": {
    name: "Online Stores",
    description: "Help customers shop and track orders.",
    photo: {
      src: "/industries/02-retail.jpg",
      alt: "Shopper browsing garments inside a modern retail boutique",
    },
  },
  "03": {
    name: "Healthcare & Wellness",
    description: "Easier booking, fewer missed calls.",
    photo: {
      src: "/industries/03-healthcare.jpg",
      alt: "Clean modern medical clinic treatment room",
    },
  },
  "04": {
    name: "Education & Training",
    description: "Simple tools for students and teachers.",
    photo: {
      src: "/industries/04-education.jpg",
      alt: "Students studying with laptop and notes at university library desks",
    },
  },
  "05": {
    name: "Real Estate",
    description: "Answer buyer questions and show listings.",
    photo: {
      src: "/industries/05-realestate.jpg",
      alt: "Modern residential home exterior with architectural roofline and palms",
    },
  },
  "06": {
    name: "Professional Services",
    description: "Less admin, happier clients.",
    photo: {
      src: "/industries/06-services.jpg",
      alt: "Modern dual-monitor desk setup in a dark workspace",
    },
  },
  "07": {
    name: "Restaurants",
    description: "Orders go straight to the kitchen.",
  },
};

export function IndustriesIndex() {
  const [activeIndex, setActiveIndex] = useState("01");
  const activeIndustry = INDUSTRY_COPY[activeIndex];

  return (
    <section className="section" id="industries" aria-labelledby="industries-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="industries-h">Who we help.</h2>
        </div>

        <div className="grid grid--top">
          <div className="span-6">
            <ul className="hz-ind-rows" aria-label="Industries we help">
              {siteConfig.industries.map((item) => {
                const copy = INDUSTRY_COPY[item.index];
                const isActive = activeIndex === item.index;
                return (
                  <li key={item.index}>
                    <button
                      className="hz-ind-row"
                      type="button"
                      aria-pressed={isActive}
                      onPointerEnter={() => setActiveIndex(item.index)}
                      onFocus={() => setActiveIndex(item.index)}
                    >
                      <span className="t-label mono muted">{item.index}</span>
                      <span className="hz-ind-row__text">
                        <strong>{copy.name}</strong>
                        <span className="t-small muted">{copy.description}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            className="panel panel--sand span-6 start-7"
            role="region"
            aria-label="Industry preview"
            aria-live="polite"
            style={
              {
                background: "var(--ground-bg, #d9ccb7)",
                "--bg": "var(--ground-bg, #d9ccb7)",
                "--surface": "var(--ground-surface, #e9e0d2)",
                "--card": "var(--ground-surface, #e9e0d2)",
                "--frag": "#ffffff",
                "--ink": "#1a1917",
                "--muted": "#57544f",
              } as React.CSSProperties
            }
          >
            {activeIndex === "07" ? (
              <ProjectVisual
                variant="gelafehaus"
                className="industry-real-work"
              />
            ) : activeIndustry.photo ? (
              <div className="industry-photo-wrap" key={activeIndex}>
                <Image
                  src={activeIndustry.photo.src}
                  alt={activeIndustry.photo.alt}
                  fill
                  sizes="(max-width: 1023px) 92vw, 620px"
                  quality={82}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
