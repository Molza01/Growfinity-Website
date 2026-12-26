"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { GoogleSearch } from "./GoogleSearch";
import { ChapterAnchors, CampaignJourney, createJourney, journeyLength } from "./CampaignJourney";
import styles from "./MetaCampaign.module.css";

const placements = [
  { name: "Instagram Stories", format: "9:16", copy: "In Stories, we fill the screen with the cold can and put the shop link right under your thumb." },
  { name: "Facebook Feed", format: "4:5", copy: "On Facebook, we show the whole slice and put the 10% offer just below the photo." },
];

export function MetaCampaign({ connected }: { connected: boolean }) {
  const scene = useRef<HTMLElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const searchAnchor = useRef<HTMLDivElement>(null);
  const rotor = useRef<HTMLDivElement>(null);
  const navigate = useRef<((index: number) => void) | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = scene.current;
    const object = rotor.current;
    const start = anchor.current;
    if (!section || !object || !start) return;
    const stage = section.querySelector<HTMLElement>("[data-monitor-screen]")!;
    const mobile = gsap.matchMedia();
    mobile.add("(max-width: 899px), (max-height: 639px), (prefers-reduced-motion: reduce)", () => {
      const panels = stage.querySelectorAll<HTMLElement>("[data-panel]");
      const markers = section.querySelectorAll<HTMLElement>("[data-marker]");
      const google = stage.querySelector<HTMLElement>("[data-search-scene]")!;
      const googleMarker = searchAnchor.current!;
      const alias = googleMarker.firstElementChild!;
      google.prepend(alias);
      googleMarker.id = "";
      google.id = "google-campaign";
      markers.forEach((marker,i)=>panels[i].prepend(marker));
      return ()=>{
        googleMarker.append(alias);
        google.id = "";
        googleMarker.id = "google-campaign";
        markers.forEach(marker=>section.append(marker));
      };
    });
    // Initial fragment scrolling can happen before the hero reserves its space.
    const fragment = window.location.hash;
    const initial = fragment === "#meta-campaign" ? start
      : fragment === "#google-campaign" ? searchAnchor.current : document.getElementById(fragment.slice(1));
    const restore = requestAnimationFrame(() => {
      if (initial && window.location.hash === fragment) {
        const destination = initial === searchAnchor.current && !navigate.current
          ? stage.querySelector("[data-search-scene]") : initial;
        destination?.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    const media = gsap.matchMedia();
    media.add("(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const search = stage.querySelector<HTMLElement>("[data-search-scene]")!;
      const layout = stage.querySelector<HTMLElement>("[data-monitor-layout]")!;
      const thumbnail = search.querySelector<HTMLElement>("[data-search-image]")!;
      const journey = createJourney(stage,thumbnail);
      const artwork = object.parentElement!;
      const text = layout.querySelectorAll(`.${styles.intro}, .${styles.controls}, small`);
      // The image moves between two responsive layouts. Measure the destination
      // before applying transforms, including after a viewport change.
      const measure = () => {
        const from = artwork.getBoundingClientRect();
        const to = thumbnail.getBoundingClientRect();
        return {
          x: to.left + to.width / 2 - from.left - from.width / 2,
          y: to.top + to.height / 2 - from.top - from.height / 2,
          scale: to.width / (object.offsetWidth * 1.2),
        };
      };
      let target = measure();
      const reveal = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } })
        .to(text, { autoAlpha: 0, y: -36, duration: 0.36 }, 0)
        .fromTo(search, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.48 }, 0.12)
        .fromTo(search.querySelector("[data-search-copy]"), { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.38)
        .fromTo(search.querySelector("[data-search-query]"), { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.32 }, 0.42)
        .fromTo(search.querySelector("[data-search-result]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.52)
        .fromTo(thumbnail, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.8)
        .fromTo(search.querySelectorAll("[data-search-note],[data-search-disclosure]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.24 }, 0.76);
      const distance = () => Math.max(1, (section.offsetHeight - start.offsetTop - stage.clientHeight) / journeyLength);
      const ease = gsap.parseEase("power2.inOut");
      let frame = 0;
      let last = -1;
      const update = () => {
        frame = 0;
        const progress = gsap.utils.clamp(0, journeyLength, -start.getBoundingClientRect().top / distance());
        if (progress === last) return;
        last = progress;
        journey.draw(progress);
        const transition = gsap.utils.clamp(0, 1, progress - 1.15);
        const travel = ease(Math.min(1, transition / 0.84));
        // Derive the complete pose from scroll, never from a previously rotated
        // CSS matrix. A half-turn around Y can otherwise introduce a 180° X tilt.
        const turn = ease(Math.min(1, progress));
        const depth = 1 - Math.abs(2 * turn - 1);
        const yaw = -14 + 208 * turn - 14 * travel;
        const tilt = (turn < 0.5 ? -6 : 5) * (1 - depth) * (1 - travel);
        const scale = 1 + (target.scale - 1) * travel;
        object.style.transform = [
          `translate3d(${target.x * travel}px, ${target.y * travel}px, ${-115 * depth}px)`,
          `rotateZ(${tilt}deg) rotateY(${yaw}deg) scale(${scale})`,
        ].join(" ");
        // Fading the rotor itself flattens the two back-to-back faces.
        artwork.style.opacity = String(gsap.utils.clamp(0, 1, (0.92 - transition) / 0.12));
        reveal.progress(transition);
        layout.inert = transition > 0.35;
        search.inert = transition < 0.65 || progress > 2.65;
        setActive(turn >= 0.5 ? 1 : 0);
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
      const observer = new ResizeObserver(() => {
        journey.measure();
        target = measure();
        last = -1;
        schedule();
      });
      observer.observe(document.body);
      observer.observe(section);
      observer.observe(artwork);
      observer.observe(thumbnail);
      window.addEventListener("scroll", schedule, { passive: true });
      navigate.current = (index) => {
        const top = window.scrollY + start.getBoundingClientRect().top;
        window.scrollTo({ top: top + index * distance(), behavior: "smooth" });
      };
      update();
      return () => {
        journey.reset();
        navigate.current = null;
        layout.inert = false;
        search.inert = false;
        object.style.removeProperty("transform");
        artwork.style.removeProperty("opacity");
        observer.disconnect();
        window.removeEventListener("scroll", schedule);
        cancelAnimationFrame(frame);
      };
    });
    return () => {
      cancelAnimationFrame(restore);
      media.revert();
      mobile.revert();
    };
  }, [connected]);

  function select(index: number) {
    if (navigate.current) navigate.current(index);
    else setActive(index);
  }

  return (
    <section ref={scene} style={{"--length": journeyLength*100+"svh"} as React.CSSProperties} className={styles.scene} aria-labelledby="campaign-heading">
      <div id="meta-campaign" className={styles.anchor} ref={anchor} aria-hidden="true"><div id="service-meta-ads" /></div>
      <div data-monitor-screen className={styles.stage} data-placement={active}>
        <div data-monitor-layout className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.kicker}>Meta Ads for Instagram and Facebook</p>
            <h2 id="campaign-heading">How do you sell a flavour online?</h2>
            <p className={styles.description}>You can&rsquo;t taste Zest through a screen. So we start with a slice of blood orange and the beads of water on a cold can.</p>
          </div>
          <div className={styles.art} aria-hidden="true">
            <div ref={rotor} className={styles.rotor}>
              <div className={styles.story}>
                <Image src="/images/campaign/zest.webp" alt="" fill unoptimized />
                <span>Best served cold.</span>
                <b>Shop Zest ↗</b>
              </div>
              <div className={styles.feed}>
                <Image src="/images/campaign/zest.webp" alt="" width={800} height={1000} unoptimized />
                <div><strong>Blood orange, on ice.</strong><span>Save 10% on a six-pack.</span></div>
              </div>
            </div>
            <small>Zest &middot; Sample campaign</small>
          </div>
          <div className={styles.controls}>
            <div role="group" aria-label="Ad placement" className={styles.choices}>
              {placements.map(({name,format}, index) => (
                <button key={name} type="button" aria-pressed={active === index} onClick={() => select(index)}>
                  {name} <span>{format}</span>
                </button>
              ))}
            </div>
            <p className={styles.caption}>{placements[active].copy}</p>
            <div className={styles.links}>
              <a className="button" href="#contact" onClick={() => window.dispatchEvent(new CustomEvent("growfinity:select-service", { detail: {service: "Meta Ads"} }))}>
                Plan your campaign <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#services">All services <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <GoogleSearch />
        <CampaignJourney />
      </div>
      <ChapterAnchors />
      <div id="google-campaign" ref={searchAnchor} className={styles.searchAnchor} aria-hidden="true"><div id="service-google-ads" /></div>
    </section>
  );
}
