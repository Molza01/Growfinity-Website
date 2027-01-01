"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { aboutJourneyLength, CampaignJourney, ChapterAnchors, createJourney } from "./CampaignJourney";
import styles from "./CampaignJourney.module.css";

const pinnedQuery = "(min-width: 900px) and (min-height: 640px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)";

export function AboutJourney() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current;
    const screen = stage.current;
    if (!section || !screen) return;
    const media = window.matchMedia(pinnedQuery);
    const panels = Array.from(screen.querySelectorAll<HTMLElement>("[data-panel]"));
    const anchors = Array.from(section.querySelectorAll<HTMLElement>("[data-marker]"));
    const journey = createJourney(screen);
    let frame = 0;
    let active = -1;

    function update() {
      if (!section || !screen) return;
      frame = 0;
      const unit = Math.max(1, (section.offsetHeight - screen.offsetHeight) / aboutJourneyLength);
      const progress = Math.max(0, -section.getBoundingClientRect().top / unit);
      active = Math.min(panels.length - 1, Math.round(progress));
      journey.draw(progress);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function sync() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      const panel = panels[active];
      const bounds = section?.getBoundingClientRect();
      const wasReading = bounds && bounds.top < window.innerHeight / 2 && bounds.bottom > window.innerHeight / 2;
      journey.reset();
      if (media.matches) {
        anchors.forEach((anchor) => section?.append(anchor));
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        update();
      } else {
        anchors.forEach((anchor, index) => panels[index]?.prepend(anchor));
        if (wasReading && panel) panel.scrollIntoView({ block: "start", behavior: "instant" });
        active = -1;
      }
    }

    sync();
    const hash = window.location.hash;
    const initial = requestAnimationFrame(() => {
      if (hash && window.location.hash === hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(initial);
      cancelAnimationFrame(frame);
      anchors.forEach(anchor => section.append(anchor));
      journey.reset();
    };
  }, []);

  return (
    <div ref={root} className={styles.aboutJourney} style={{ "--about-distance": `${aboutJourneyLength * 100}svh` } as CSSProperties}>
      <div ref={stage} className={styles.aboutStage}><CampaignJourney mode="about" /></div>
      <ChapterAnchors mode="about" />
    </div>
  );
}
