"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { servicesList } from "@/config/services";
import { ServiceVisual } from "./ServiceVisuals";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(section);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => observer.disconnect();
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll("[data-bento-card]"),
        { opacity: 0, y: 24, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section.querySelector(".services-bento-grid"),
            start: "top 84%",
            once: true,
          },
        }
      );
    }, section);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--card-mx", `${x.toFixed(1)}%`);
    card.style.setProperty("--card-my", `${y.toFixed(1)}%`);
  };

  const handleDiscussService = (serviceTitle: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("growfinity:select-service", {
          detail: { service: serviceTitle },
        })
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`services-section${inView ? " is-inview" : ""}`}
      aria-labelledby="services-heading"
    >
      {/* Sculptural ambient composition so translucent frosted-glass cards refract real depth */}
      <div className="services-ambient-backdrop" aria-hidden="true">
        <div className="ambient-shape ambient-shape-coral" />
        <div className="ambient-shape ambient-shape-terracotta" />
        <div className="ambient-shape ambient-shape-ink" />
        <div className="ambient-shape ambient-shape-sand" />
      </div>

      <div className="section-shell">
        <div className="services-bento-header">
          <p className="eyebrow eyebrow-dark">
            Our expertise <span />
          </p>
          <h2 id="services-heading" className="services-heading">
            What we can help with
          </h2>
          <p className="services-subcopy">
            Need a new website, more enquiries from Google or a fresh look for
            your brand? Here&rsquo;s what each service includes.
          </p>
        </div>

        <div className="services-bento-grid">
          {servicesList.map((service) => (
            <article
              key={service.id}
              id={`service-${service.slug}`}
              data-bento-card
              onPointerMove={handleCardPointerMove}
              className={`bento-service-card bento-span-${service.id} surface-${service.surfaceVariant}${service.wide ? " is-wide-split" : ""}`}
            >
              <div className="bento-card-sheen" aria-hidden="true" />

              <div className="bento-card-content-col">
                <div className="bento-card-head">
                  <div className="bento-card-meta">
                    <span className="bento-index">{service.number}</span>
                    <span className="bento-short">{service.shortTitle}</span>
                  </div>
                  <a
                    href="#contact"
                    className="bento-discuss-link"
                    aria-label={`Discuss ${service.title} with Growfinity`}
                    onClick={() => handleDiscussService(service.title)}
                  >
                    <span>Discuss</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div className="bento-card-copy">
                  <h3 className="bento-title">{service.title}</h3>
                  <p className="bento-description">{service.description}</p>
                </div>

                {service.wide && (
                  <ul className="bento-wide-highlights">
                    {service.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bento-visual-wrap">
                <ServiceVisual serviceId={service.id} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
