"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { officialServices } from "@/config/services";
import { portfolioProjects } from "@/config/portfolio";
import { StudioServiceExplorer } from "@/components/hero/StudioServiceExplorer";

export function LivingDigitalCanvas() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const nodes = section.querySelectorAll("[data-bridge-reveal]");
      if (!nodes.length) return;
      gsap.fromTo(
        nodes,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="living-canvas-section"
      id="about"
      aria-labelledby="living-title"
    >
      <div className="section-shell">
          <div className="standalone-explorer-wrap" data-bridge-reveal>
            <StudioServiceExplorer interactive headingAs="h2" />
          </div>

        <div className="studio-bridge-block" data-bridge-reveal>
          <div className="studio-bridge-copy">
            <p className="eyebrow eyebrow-dark">
              Why Growfinity <span />
            </p>
            <h2 id="living-title" className="studio-bridge-heading">
              What happens after someone clicks?
            </h2>
            <p className="studio-bridge-text">
              An ad might bring someone to your site, but can they find your
              prices, see your work or ask a question? We follow that path
              with you and fix the places where people get stuck.
            </p>
            <div className="studio-bridge-actions">
              <a className="button button-dark" href="#services">
                Explore All Services <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a className="text-link" href="#contact">
                Let&apos;s Connect <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="studio-bridge-index" aria-label="Official services overview">
            {officialServices.map((service) => (
              <a
                key={service.id}
                href={service.servicesAnchor}
                className="studio-bridge-row"
              >
                <span className="bridge-row-num">{service.index}</span>
                <span className="bridge-row-main">
                  <strong>{service.label}</strong>
                  <span>{service.heading}</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="bridge-row-arrow"
                  aria-hidden="true"
                />
              </a>
            ))}

            <div className="studio-bridge-work">
              <span className="work-strip-label">Selected Work:</span>
              {portfolioProjects.map((project) => (
                <a
                  key={project.id}
                  href={`#work-${project.slug}`}
                  className="work-strip-link"
                >
                  {project.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
