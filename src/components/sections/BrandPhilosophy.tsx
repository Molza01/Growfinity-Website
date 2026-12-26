"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function BrandPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const clientPathRef = useRef<SVGPathElement>(null);
  const agencyPathRef = useRef<SVGPathElement>(null);
  const nodeRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll("[data-philosophy-line]");
      const support = section.querySelector("[data-philosophy-support]");

      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.18,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            once: true,
          },
        }
      );

      if (clientPathRef.current && agencyPathRef.current) {
        const lenA = clientPathRef.current.getTotalLength();
        const lenB = agencyPathRef.current.getTotalLength();
        gsap.set(clientPathRef.current, {
          strokeDasharray: lenA,
          strokeDashoffset: lenA,
        });
        gsap.set(agencyPathRef.current, {
          strokeDasharray: lenB,
          strokeDashoffset: lenB,
        });

        const pathTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 74%",
            end: "center 55%",
            scrub: 0.45,
          },
        });
        pathTl
          .to(
            clientPathRef.current,
            { strokeDashoffset: 0, ease: "none" },
            0
          )
          .to(
            agencyPathRef.current,
            { strokeDashoffset: 0, ease: "none" },
            0
          );
        if (nodeRef.current) {
          pathTl.fromTo(
            nodeRef.current,
            { scale: 0, opacity: 0, transformOrigin: "center" },
            { scale: 1, opacity: 1, duration: 0.3 },
            0.75
          );
        }
      }

      if (support) {
        gsap.fromTo(
          support,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: support,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="philosophy-section"
      aria-labelledby="philosophy-heading"
    >
      <div className="philosophy-ambient" aria-hidden="true" />
      <div className="section-shell philosophy-centered-shell">
        <p className="eyebrow eyebrow-ivory eyebrow-centered">
          <span /> Our philosophy <span />
        </p>

        <h2 id="philosophy-heading" className="philosophy-statement">
          <span className="headline-mask">
            <span data-philosophy-line>We don&apos;t just work for you.</span>
          </span>

          <span className="philosophy-bridge" aria-hidden="true">
            <svg viewBox="0 0 640 56" fill="none">
              <path
                ref={clientPathRef}
                d="M20 12 C160 12, 220 28, 320 28"
                stroke="rgba(248, 246, 240, 0.55)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                ref={agencyPathRef}
                d="M20 44 C160 44, 220 28, 320 28 L616 28"
                stroke="#ff806b"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                ref={nodeRef}
                cx="320"
                cy="28"
                r="5"
                fill="#ff806b"
              />
            </svg>
          </span>

          <span className="headline-mask">
            <span data-philosophy-line className="philosophy-accent-line">
              <em>We grow with you.</em>
            </span>
          </span>
        </h2>

        <p className="philosophy-lead" data-philosophy-support>
          You know which enquiries turn into good work. We bring the campaign
          numbers. Together, we decide what to keep, what to change and where
          to spend less.
        </p>
      </div>
    </section>
  );
}
