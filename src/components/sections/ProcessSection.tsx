"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processStages } from "@/config/process";

function StageMicroVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true">
        <circle cx="32" cy="26" r="16" stroke="#171717" strokeWidth="1.5" />
        <circle cx="54" cy="26" r="16" stroke="#d95f43" strokeWidth="1.5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true">
        <path
          d="M12 40 L36 16 L54 28 L76 10"
          stroke="#171717"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="76" cy="10" r="4" fill="#d95f43" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true">
        <rect
          x="14"
          y="10"
          width="36"
          height="26"
          stroke="#171717"
          strokeWidth="1.5"
        />
        <rect
          x="38"
          y="18"
          width="36"
          height="24"
          fill="rgba(255,128,107,0.22)"
          stroke="#d95f43"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 88 52" fill="none" aria-hidden="true">
      <path
        d="M14 38 C28 38, 36 28, 48 22 C60 16, 68 12, 76 10"
        stroke="#d95f43"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M66 10 H76 V20"
        stroke="#171717"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = journeyPathRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section.querySelector(".journey-canvas"),
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.45,
          },
        });
      }

      const nodes = section.querySelectorAll("[data-journey-stage]");
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top < window.innerHeight * 0.96) return;
        gsap.set(node, { opacity: 0, y: 20 });
        const reveal = () => {
          gsap.to(node, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            overwrite: "auto",
          });
        };
        ScrollTrigger.create({
          trigger: node,
          start: "top 94%",
          once: true,
          onEnter: reveal,
          onLeave: reveal,
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="process-section"
      aria-labelledby="process-heading"
    >
      <div className="section-shell">
        <div className="process-centered-header">
          <p className="eyebrow eyebrow-dark eyebrow-centered">
            <span /> How we work <span />
          </p>
          <h2 id="process-heading" className="process-heading">
            From our first call to launch
          </h2>
          <p className="process-intro-copy">
            Here&rsquo;s where you come in, what we take care of and how we
            decide what to do next.
          </p>
        </div>

        <div className="journey-canvas">
          <svg
            className="journey-svg-rail"
            viewBox="0 0 120 760"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M60 20 C105 140, 15 260, 60 380 C105 500, 15 620, 60 740"
              stroke="rgba(23,23,23,0.14)"
              strokeWidth="2"
            />
            <path
              ref={journeyPathRef}
              d="M60 20 C105 140, 15 260, 60 380 C105 500, 15 620, 60 740"
              stroke="#d95f43"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <ol className="journey-list">
            {processStages.map((stage, index) => {
              const side = index % 2 === 0 ? "is-left" : "is-right";
              return (
                <li
                  key={stage.number}
                  className={`journey-item ${side}`}
                  data-journey-stage
                >
                  <div className="journey-node-dot" aria-hidden="true">
                    <span>{stage.number}</span>
                  </div>
                  <div className="journey-card">
                    <div className="journey-card-top">
                      <span className="journey-step-label">
                        Stage {stage.number}
                      </span>
                      <StageMicroVisual index={index} />
                    </div>
                    <h3 className="journey-title">{stage.title}</h3>
                    <p className="journey-description">{stage.description}</p>
                    <p className="journey-note">{stage.collaborationNote}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
