"use client";

import { MetaMark } from "../hero/MetaMark";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { GoogleSearch } from "./GoogleSearch";
import { ChapterAnchors, CampaignJourney, chapterStart, createJourney, journeyLength, placementTurn, searchStart } from "./CampaignJourney";
import { ServiceTools } from "./ServiceTools";
import styles from "./MetaCampaign.module.css";

const placements = [
  { name: "Instagram Stories", copy: "A first look at the flavour, with a direct link to the shop." },
  { name: "Facebook Feed", copy: "A six-pack offer for returning shoppers. We track orders from the ad." },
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
    // Rotation changes the journey from a stack to a pinned scene. Preserve the
    // chapter the visitor was reading instead of keeping the old pixel offset.
    const landscape = window.matchMedia("(orientation: landscape)");
    const panels = stage.querySelectorAll<HTMLElement>("[data-panel]");
    let chapter = "";
    let isLandscape = landscape.matches;
    let restoring = 0;
    const remember = () => {
      if (restoring || landscape.matches !== isLandscape) return;
      const box = section.getBoundingClientRect();
      const center = window.innerHeight / 2;
      if (box.top > center || box.bottom < center) {
        chapter = "";
      } else if (navigate.current && box.top >= -1) {
        chapter = "meta-campaign";
      } else if (!navigate.current) {
        const target = document.elementFromPoint(innerWidth / 2, center);
        chapter = target?.closest<HTMLElement>("[data-panel]")?.dataset.slug ||
          (target?.closest("[data-search-scene]") ? "google-campaign" : "meta-campaign");
      }
    };
    const onRotate = () => {
      isLandscape = landscape.matches;
      cancelAnimationFrame(restoring);
      restoring = requestAnimationFrame(() => {
        if (chapter) document.getElementById(chapter)?.scrollIntoView({ behavior: "instant", block: "start" });
        restoring = 0;
      });
    };
    const mobile = gsap.matchMedia();
    mobile.add("(width < 900px), (height < 640px), (orientation: portrait), (prefers-reduced-motion: reduce)", () => {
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
    media.add("(min-width: 900px) and (min-height: 640px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)", () => {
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
        if (landscape.matches === isLandscape && !restoring && progress > 0 && progress < journeyLength) {
          const index = Math.round(progress - chapterStart);
          chapter = panels[index]?.dataset.slug || (progress >= searchStart - .4 ? "google-campaign" : "meta-campaign");
        }
        last = progress;
        journey.draw(progress);
        const transition = gsap.utils.clamp(0, 1, (progress - placementTurn - .15) / .8);
        const travel = ease(Math.min(1, transition / 0.84));
        // Derive the complete pose from scroll, never from a previously rotated
        // CSS matrix. A half-turn around Y can otherwise introduce a 180° X tilt.
        const turn = ease(Math.min(1, progress / placementTurn));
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
        search.inert = transition < 0.65 || progress > searchStart + .5;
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
        window.scrollTo({ top: top + index * placementTurn * distance(), behavior: "smooth" });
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
    remember();
    window.addEventListener("scroll", remember, { passive: true });
    landscape.addEventListener("change", onRotate);
    return () => {
      window.removeEventListener("scroll", remember);
      landscape.removeEventListener("change", onRotate);
      cancelAnimationFrame(restoring);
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
    <section ref={scene} style={{"--length": journeyLength*100+"svh", "--search-start": searchStart*100+"svh"} as React.CSSProperties} className={styles.scene} aria-labelledby="campaign-heading">
      <div id="meta-campaign" className={styles.anchor} ref={anchor} aria-hidden="true"><div id="service-meta-ads" /></div>
      <div data-monitor-screen className={styles.stage} data-placement={active}>
        <div data-monitor-layout className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="campaign-heading">
              <span className={styles.badge} data-meta-badge aria-hidden="true"><MetaMark /></span>
              Meta Ads
            </h2>
            <p className={styles.kicker}>for Instagram and Facebook</p>
            <p className={styles.description}>Who can actually buy? For Zest, our fictional soda brand, we start with the Pune neighbourhoods where it delivers.</p>
          </div>
          <div className={styles.art} aria-hidden="true">
            <div ref={rotor} className={styles.rotor}>
              <div className={styles.story}>
                <Image src="/images/campaign/zest.webp" alt="" fill unoptimized />
                <span>Best served cold.</span>
                <b>Shop Zest &rarr;</b>
              </div>
              <div className={styles.feed}>
                <Image src="/images/campaign/zest.webp" alt="" width={621} height={621} unoptimized />
                <div><strong>Blood orange, on ice.</strong><span>Save 10% on a six-pack.</span></div>
              </div>
            </div>
            <small>Growfinity &middot; In-house concept</small>
          </div>
          <div className={styles.controls}>
            <div role="group" aria-label="Ad placement" className={styles.choices}>
              {placements.map(({name}, index) => (
                <button key={name} type="button" aria-pressed={active === index} onClick={() => select(index)}>
                  <i aria-hidden="true" className={index ? styles.facebook : styles.instagram}>{index ? "f" : null}</i>{name}
                </button>
              ))}
            </div>
            <p className={styles.caption} aria-live="polite">{placements[active].copy}</p>
            <div className={styles.links}>
              <a className="button" href="#contact" onClick={() => window.dispatchEvent(new CustomEvent("growfinity:select-service", { detail: {service: "Meta Ads"} }))}>
                Plan your ads <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#services">All services <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <ServiceTools service="meta" />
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
