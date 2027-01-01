"use client";

import { useEffect, useRef, type ReactNode } from "react";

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

    let disposed = false;
    let revert: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        // Leave cards visible if a visitor has already jumped to the section.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.75) return;

        const targets = staggerSelector ? el.querySelectorAll(staggerSelector) : [el];
        if (!targets.length) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(targets, { opacity: 0, y }, {
            opacity: 1,
            y: 0,
            duration,
            stagger: staggerSelector ? 0.08 : 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start, once: true },
          });
        }, el);
        revert = () => ctx.revert();
      }).catch(() => {
        // The section stays readable if the optional animation cannot load.
      });
    }, { rootMargin: "700px 0px" });
    observer.observe(el);

    return () => {
      disposed = true;
      observer.disconnect();
      revert?.();
    };
  }, [duration, staggerSelector, start, y]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
