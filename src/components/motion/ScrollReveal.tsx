"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
  y?: number;
  duration?: number;
  start?: string;
};

export function ScrollReveal({
  children,
  className,
  staggerSelector,
  y = 18,
  duration = 0.65,
  start = "top 86%",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const targets = staggerSelector
        ? el.querySelectorAll(staggerSelector)
        : [el];
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger: staggerSelector ? 0.08 : 0,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [duration, staggerSelector, start, y]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
