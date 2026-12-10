import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, getProjectBySlug } from "@/content/projects";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested case study could not be found.",
      path: `/work/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.shortProblem,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="cs-page">
      {/* Hero + Overview */}
      <section className="section" data-screen="free" aria-labelledby="case-h">
        <div className="wrap">
          <div className="cs-topbar">
            <Link className="cs-back" href="/work">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to all work</span>
            </Link>

            <a
              className="cs-live-btn"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit live site</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="section-head">
            <p className="t-label mono muted">
              {project.index} &middot; {project.category}
            </p>
            <h1 id="case-h">{project.title}</h1>
            <p className="t-lead">{project.overview}</p>
          </div>

          <dl className="cs-meta">
            <div>
              <dt className="t-label mono muted">Context</dt>
              <dd>{project.ownershipContext}</dd>
            </div>
            <div>
              <dt className="t-label mono muted">Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="t-label mono muted">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="t-label mono muted">Stack</dt>
              <dd>{project.stack.join(" · ")}</dd>
            </div>
            <div>
              <dt className="t-label mono muted">Live URL</dt>
              <dd>
                <a
                  className="link"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.liveHost}
                </a>
              </dd>
            </div>
          </dl>

          <div className="cs-hero-frame">
            <BrowserFrame
              src={project.heroScreenshot.src}
              alt={project.heroScreenshot.alt}
              urlLabel={project.heroScreenshot.urlLabel}
              frameBg={project.cardTheme.frameBg}
              priority
            />
          </div>
        </div>
      </section>

      {/* Problem & What We Built */}
      <section className="section cs-band" data-screen="free">
        <div className="wrap">
          <div className="cs-two-col">
            <div className="cs-copy-block">
              <p className="t-label mono muted">01 &middot; PROBLEM</p>
              <h2>What needed fixing.</h2>
              <p className="muted">{project.problemStatement}</p>
            </div>
            <div className="cs-copy-block">
              <p className="t-label mono muted">02 &middot; WHAT WE BUILT</p>
              <h2>The system in production.</h2>
              <p>{project.solutionApproach}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features with Screenshots */}
      <section className="section cs-band" data-screen="free">
        <div className="wrap">
          <div className="cs-section-intro">
            <p className="t-label mono muted">03 &middot; KEY FEATURES</p>
            <h2>Inside the live build.</h2>
            <ul className="checks cs-feature-list">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="cs-feature-stack">
            {project.featureScreens.map((screen, idx) => (
              <div
                key={screen.src + idx}
                className={`cs-feature-row${idx % 2 === 1 ? " is-flipped" : ""}`}
              >
                <div className="cs-feature-row__copy">
                  <p className="t-label mono muted">{screen.label}</p>
                  <h3>{screen.title}</h3>
                  {screen.description ? (
                    <p className="muted">{screen.description}</p>
                  ) : null}
                </div>
                <div className="cs-feature-row__media">
                  <BrowserFrame
                    src={screen.src}
                    alt={screen.alt}
                    urlLabel={screen.urlLabel}
                    frameBg={project.cardTheme.frameBg}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer & Admin Views (where they exist) */}
      {(project.customerViews?.length || project.adminViews?.length) && (
        <section className="section cs-band" data-screen="free">
          <div className="wrap">
            <div className="cs-section-intro">
              <p className="t-label mono muted">04 &middot; CUSTOMER &amp; ADMIN VIEWS</p>
              <h2>Two sides of the same workflow.</h2>
            </div>

            {project.customerViews?.length ? (
              <div className="cs-view-group">
                <h3 className="cs-view-group__heading">Customer Ordering App</h3>
                <div className="cs-view-grid">
                  {project.customerViews.map((view) => (
                    <div key={view.src} className="cs-view-card">
                      <p className="t-label mono muted cs-view-card__title">
                        {view.title}
                      </p>
                      <BrowserFrame
                        src={view.src}
                        alt={view.alt}
                        urlLabel={view.urlLabel}
                        frameBg={project.cardTheme.frameBg}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {project.adminViews?.length ? (
              <div className="cs-view-group">
                <h3 className="cs-view-group__heading">Kitchen &amp; Admin Portal</h3>
                <div className="cs-view-grid">
                  {project.adminViews.map((view) => (
                    <div key={view.src} className="cs-view-card">
                      <p className="t-label mono muted cs-view-card__title">
                        {view.title}
                      </p>
                      <BrowserFrame
                        src={view.src}
                        alt={view.alt}
                        urlLabel={view.urlLabel}
                        frameBg={project.cardTheme.frameBg}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* Mobile Views (where they exist — Gelafehaus) */}
      {project.mobileScreens?.length ? (
        <section className="section cs-band" data-screen="free">
          <div className="wrap">
            <div className="cs-section-intro">
              <p className="t-label mono muted">05 &middot; MOBILE VIEWS</p>
              <h2>Built for phone ordering at 390px.</h2>
            </div>

            <div className="cs-mobile-grid">
              {project.mobileScreens.map((shot) => (
                <div key={shot.src} className="cs-phone-card">
                  <p className="t-label mono muted cs-view-card__title">
                    {shot.title}
                  </p>
                  <div className="cs-phone-frame">
                    <div className="cs-phone-frame__notch" aria-hidden="true" />
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Tech Stack, Live Link & Next Project */}
      <section className="section cs-band" data-screen="free">
        <div className="wrap">
          <div className="cs-two-col">
            <div className="cs-copy-block">
              <p className="t-label mono muted">TECH STACK &amp; DELIVERABLES</p>
              <h2>Built with.</h2>
              <ul className="cs-stack-pills" aria-label="Technology stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <ul className="checks" style={{ marginTop: "var(--s-4)" }}>
                {project.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="cs-copy-block">
              <p className="t-label mono muted">OUTCOME &amp; LIVE ACCESS</p>
              <h2>Live deployment.</h2>
              <p className="muted">{project.resultsNote}</p>
              <div style={{ marginTop: "var(--s-2)" }}>
                <a
                  className="cs-live-btn"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open {project.title}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="cs-next">
            <div>
              <p className="t-label mono muted">NEXT PROJECT</p>
              <p className="t-h3" style={{ marginTop: "var(--s-1)" }}>
                {nextProject.index} &middot; {nextProject.title}
              </p>
            </div>
            <Link className="cs-next__btn" href={`/work/${nextProject.slug}`}>
              <span>View {nextProject.title}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
