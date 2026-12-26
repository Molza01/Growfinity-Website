"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProjects, type PortfolioProject } from "@/config/portfolio";
import { PortfolioShowcase } from "./PortfolioShowcase";

function SoftberryIllustrativeShowcase({
  project,
}: {
  project: PortfolioProject;
}) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const currentChapter = project.chapters[chapterIdx] ?? project.chapters[0];

  return (
    <div className="project-stage-frame project-stage-3">
      <div className="project-stage-top">
        <div
          className="project-stage-controls"
          role="tablist"
          aria-label={`${project.title} concept chapters`}
        >
          {project.chapters.map((chapter, idx) => (
            <button
              key={chapter.label}
              type="button"
              role="tab"
              aria-selected={idx === chapterIdx}
              className={`project-chapter-btn${idx === chapterIdx ? " is-active" : ""}`}
              onClick={() => setChapterIdx(idx)}
            >
              {chapter.label}
            </button>
          ))}
        </div>

        <span className="project-illustrative-pill">
          Illustrative Preview
        </span>
      </div>

      <div className="stage-campaign-canvas">
        <div className="softberry-back-card" aria-hidden="true">
          <span>Brand Narrative</span>
        </div>
        <div className="softberry-main-card">
          <div className="softberry-card-top">
            <span className="softberry-badge">{currentChapter.meta}</span>
            <span className="softberry-step">
              0{chapterIdx + 1} / 0{project.chapters.length}
            </span>
          </div>
          <div className="softberry-visual-band" aria-hidden="true">
            <span className="softberry-ribbon" />
          </div>
          <h4>{currentChapter.headline}</h4>
          <p>{currentChapter.detail}</p>
          <p className="softberry-disclaimer">
            A sample layout to illustrate the campaign direction.
          </p>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const rows = section.querySelectorAll("[data-work-reveal]");
      rows.forEach((row) => {
        if (row.getBoundingClientRect().top < window.innerHeight * 0.96) return;
        gsap.set(row, { opacity: 0, y: 22 });
        const reveal = () => {
          gsap.to(row, {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            overwrite: "auto",
          });
        };
        ScrollTrigger.create({
          trigger: row,
          start: "top 92%",
          once: true,
          onEnter: reveal,
          onLeave: reveal,
        });
      });

      // Scroll-triggered masked image reveal on real screenshot showcases.
      const masks = section.querySelectorAll("[data-portfolio-mask]");
      masks.forEach((mask) => {
        if (mask.getBoundingClientRect().top < window.innerHeight * 0.96) return;
        gsap.set(mask, {
          clipPath: "inset(6% 0% 0% 0% round 22px)",
          opacity: 0.4,
        });
        const unmask = () => {
          gsap.to(mask, {
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            overwrite: "auto",
          });
        };
        ScrollTrigger.create({
          trigger: mask,
          start: "top 90%",
          once: true,
          onEnter: unmask,
          onLeave: unmask,
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleProjectBrief = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="portfolio-section"
      aria-labelledby="work-heading"
    >
      <div className="section-shell">
        <div className="portfolio-header-bar" data-work-reveal>
          <div>
            <p className="eyebrow eyebrow-dark">
              Selected work <span />
            </p>
            <h2 id="work-heading" className="portfolio-heading">
              Out in the world
            </h2>
          </div>
          <span className="portfolio-count-tag">
            {portfolioProjects.length} projects
          </span>
        </div>

        <div className="portfolio-editorial-list">
          {portfolioProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const isExpanded = expandedSlug === project.slug;
            const hasScreenshots =
              Array.isArray(project.screenshots) &&
              project.screenshots.length > 0;

            return (
              <article
                key={project.id}
                id={`work-${project.slug}`}
                className={`portfolio-row${isReversed ? " is-reversed" : ""}`}
                data-work-reveal
              >
                <div className="portfolio-visual-frame">
                  {hasScreenshots ? (
                    <PortfolioShowcase
                      project={project}
                      screenshots={project.screenshots!}
                    />
                  ) : (
                    <SoftberryIllustrativeShowcase project={project} />
                  )}
                </div>

                <div className="portfolio-copy-column">
                  <div className="portfolio-meta-line">
                    <span className="portfolio-index">{project.index}</span>
                    <span className="portfolio-category">
                      {project.category}
                    </span>
                    {project.industry && (
                      <span className="portfolio-industry">
                        - {project.industry}
                      </span>
                    )}
                  </div>

                  <h3 className="portfolio-title">{project.title}</h3>
                  <p className="portfolio-summary">{project.summary}</p>

                  <ul className="portfolio-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <div className="portfolio-actions">
                    {project.externalLink &&
                      (project.externalLink.kind === "live" ? (
                        <a
                          href={project.externalLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portfolio-external-cta is-live"
                        >
                          <span>{project.externalLink.label}</span>
                          <ArrowUpRight
                            size={15}
                            className="action-arrow"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <a
                          href={project.externalLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portfolio-external-cta is-repo"
                        >
                          <Code2 size={15} aria-hidden="true" />
                          <span>{project.externalLink.label}</span>
                          <ArrowUpRight
                            size={14}
                            className="action-arrow"
                            aria-hidden="true"
                          />
                        </a>
                      ))}

                    <button
                      type="button"
                      className="text-link portfolio-brief-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={`project-brief-${project.slug}`}
                      onClick={() => toggleProjectBrief(project.slug)}
                    >
                      {isExpanded ? "Close Project Brief" : "View Project Brief"}{" "}
                      {isExpanded ? (
                        <ChevronUp size={15} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={15} aria-hidden="true" />
                      )}
                    </button>

                    <a href="#contact" className="portfolio-contact-link">
                      Discuss a Similar Project{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>

                  <div
                    id={`project-brief-${project.slug}`}
                    className={`portfolio-brief-drawer${isExpanded ? " is-open" : ""}`}
                    hidden={!isExpanded}
                  >
                    <p>{project.scopeDetails}</p>
                    {project.externalLink?.kind === "repository" && (
                      <p className="portfolio-repo-note">
                        Project source code is available on GitHub (not a live
                        client website URL).
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
