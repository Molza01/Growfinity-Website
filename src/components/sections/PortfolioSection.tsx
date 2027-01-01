"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { portfolioProjects } from "@/config/portfolio";
import { PortfolioShowcase } from "./PortfolioShowcase";
import styles from "./Portfolio.module.css";

export function PortfolioSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let disposed = false;
    let motion: ReturnType<typeof gsap.matchMedia> | undefined;
    // Keep the work section readable without loading its animation plugin at startup.
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector("#work-heading");
        gsap.from(section.querySelectorAll("#work-heading span"), {
          yPercent: 32, opacity: 0, stagger: 0.15,
          scrollTrigger: { trigger: heading, start: "top 95%", end: "center 66%", scrub: true },
        });
        section.querySelectorAll("article").forEach((article) => {
          const reveal = gsap.timeline({
            scrollTrigger: { trigger: article, start: "top 98%", end: "top 36%", scrub: true },
            defaults: { ease: "power2.out" },
          });
          reveal.from(article, { clipPath: "inset(0 4% 0 round 40px)" }, 0)
            .from(article.querySelectorAll("h3"), { y: 40, opacity: 0 }, 0.06);
          gsap.from(article.querySelectorAll("figure"), {
            y: 60, scale: 0.91, rotationX: 12, transformPerspective: 1000,
            scrollTrigger: { trigger: article.querySelector("figure"), start: "top bottom", end: "center 60%", scrub: true },
          });
        });
      });
    }, { rootMargin: "1200px 0px" });
    observer.observe(section);
    return () => {
      disposed = true;
      observer.disconnect();
      motion?.revert();
    };
  }, []);

  return (
    <section ref={root} id="work" className={styles.work} aria-labelledby="work-heading">
      <header className={styles.intro}>
        <p className={styles.label}>Our work</p>
        <h1 id="work-heading">
          <span>Websites</span>{" "}
          <span>we’ve built.</span>
        </h1>
        <nav className={styles.projectIndex} aria-label="Jump to a project">
          {portfolioProjects.map(({ id, slug, title, industry }) => (
            <a key={id} href={"#work-" + slug}>
              <div>
                <span>{industry}</span>
                <strong>{title}</strong>
              </div>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>
      {portfolioProjects.map((project) => (
        <article key={project.id} id={"work-" + project.slug}
          className={styles.project} data-theme={project.visualTheme}
          aria-labelledby={project.slug}>
          <div className={styles.layout}>
            <div className={styles.metadata}>
              <span className={styles.label}>{project.industry}</span>
              <span className={styles.label}>{project.category}</span>
            </div>
            <div className={styles.story}>
              <h3 id={project.slug}>{project.title}</h3>
              <p>{project.summary}</p>
              <p>{project.scopeDetails}</p>
            </div>
            <PortfolioShowcase project={project} />
            <div className={styles.actions}>
              <a href="/contact?service=website-design-development">
                Discuss a project <ArrowDown size={16} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
