"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./StudioHero.module.css";

function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// A short acceleration and braking zone keep the middle of the flight steady.
function glide(value: number) {
  const t = Math.max(0, Math.min(1, value));
  const ramp = .18;
  const edge = Math.min(t, 1 - t);
  const distance = edge < ramp ? edge * edge / (2 * ramp) : edge - ramp / 2;
  return t < .5 ? distance / (1 - ramp) : 1 - distance / (1 - ramp);
}

function animateCards(nav: HTMLElement, hero: HTMLElement, badge?: HTMLElement | null) {
  const cards = Array.from(nav.querySelectorAll("a"), (link, index) => ({
    link,
    angle: parseFloat(getComputedStyle(link).getPropertyValue("--angle")) || 0,
    phase: index * 2.4,
    x: 0, y: 0, vx: 0, vy: 0,
  }));
  const meta = nav.querySelector<HTMLAnchorElement>(`.${styles.meta}`)!;
  const metaIndex = cards.findIndex(card => card.link === meta);
  const mark = meta.querySelector<HTMLElement>(`.${styles.mark}`)!;
  const label = meta.querySelector("span:last-child") as HTMLElement;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;
  let elapsed = 0;

  // Cache layout offsets, never the animated bounding boxes.
  function measure() {
    return {
      markX: meta.clientLeft + mark.offsetLeft + mark.offsetWidth / 2,
      markY: meta.clientTop + mark.offsetTop + mark.offsetHeight / 2,
      markWidth: mark.offsetWidth,
      centers: cards.map(({ link }) => ({
        left: link.offsetLeft + link.offsetWidth / 2,
        top: link.offsetTop + link.offsetHeight / 2,
        width: link.offsetWidth,
        height: link.offsetHeight,
      })),
    };
  }

  let layout = measure();
  let filtered: number | undefined;
  const resize = new ResizeObserver(() => {
    layout = measure();
  });
  resize.observe(nav);
  resize.observe(meta);
  resize.observe(mark);
  resize.observe(label);

  const move = (event: PointerEvent) => {
    if (event.pointerType === "mouse") pointer = { x: event.clientX, y: event.clientY };
  };
  const reset = () => { pointer = null; };

  function draw(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    elapsed += dt;

    // Measure untransformed centers so the spring never reacts to its own movement.
    const bounds = nav.getBoundingClientRect();
    const viewport = hero.getBoundingClientRect();
    const target = badge?.getBoundingClientRect();
    const amplitude = Math.min(1, bounds.width / 950);
    const { centers, markX, markY, markWidth } = layout;
    // Use the hero's stable layout height so mobile browser chrome cannot
    // advance the animation. Keep the other cards on their original timing.
    const extent = Math.min(viewport.height, window.innerHeight);
    const scrolled = extent - viewport.bottom;
    const progress = ease((1 - viewport.bottom / window.innerHeight - .06) / .52);

    // A frame-rate independent low-pass filter absorbs discrete wheel ticks.
    // Limit the trailing distance on fast flicks and anchor jumps.
    const lag = Math.min(110, extent * .14);
    filtered = scrolled + Math.max(-lag, Math.min(lag, (filtered ?? scrolled) - scrolled))
      * Math.exp(-dt / .085);
    const travel = Math.min(.87 * extent, Math.max(.68 * extent,
      target ? target.top + target.height / 2 - bounds.top - centers[metaIndex].top : 0));
    const time = (filtered - extent * .025) / travel;
    const flight = glide(time);
    const morph = ease(flight / .75);
    const landing = ease((filtered - travel - extent * .025) / (.09 * extent));
    const arc = Math.sin(Math.PI * flight);
    // Compensate for native scroll during flight, but lock both ends to the page.
    const follow = (scrolled - filtered) * ease(time / .18) * ease((1 - time) / .18);

    if (badge) badge.style.opacity = String(ease(landing * 2));
    cards.forEach((card, i) => {
      const { link, phase, angle } = card;
      const center = centers[i];
      const cx = bounds.left + center.left;
      const cy = bounds.top + center.top;
      const dx = pointer ? pointer.x - cx : 0;
      const dy = pointer ? pointer.y - cy : 0;
      const radius = Math.max(150, center.width * 1.7);
      const pull = ease(1 - Math.hypot(dx, dy) / radius);
      // Damped spring, with a capped timestep for slow frames and tab switches.
      card.vx += (155 * (dx / radius * pull - card.x) - 19 * card.vx) * dt;
      card.vy += (155 * (dy / radius * pull - card.y) - 19 * card.vy) * dt;
      card.x += card.vx * dt;
      card.y += card.vy * dt;

      const drift = Math.sin(elapsed * (1 + i * .035) + phase);
      const free = (1 - (link === meta && target ? flight : progress)) * amplitude;
      let x = (card.x * 36 + Math.cos(elapsed * .84 + phase) * 2.4) * free;
      let y = (card.y * 36 + drift * 6.5) * free;
      let roll = angle + drift * 1.7 * free;
      let scale = 1;
      let stretch = 1;
      if (link === meta && target) {
        // Bow away from the introduction, then ease into the actual badge.
        const bend = Math.min(bounds.width * .065, Math.max(0, cx - center.width / 2 - 10));
        x += (target.left + target.width / 2 - cx) * flight - bend * arc;
        y += (target.top + target.height / 2 - cy) * flight + follow;
        roll = roll * (1 - flight) + 6 * arc;
        const width = center.width + (target.width - center.width) * morph;
        const height = center.height + (target.height - center.height) * morph;
        scale = width / center.width;
        stretch = height / center.height / scale;

        // Interpolate the logo independently so a wide phone tile never
        // stretches the glyph or makes it swell halfway through the turn.
        const zoom = (1 + (.76 * target.width / markWidth - 1) * morph) / scale;
        const shiftX = (center.width / 2 - markX) * morph;
        const shiftY = (center.height / 2 - markY) * morph;
        mark.style.transform = `translate(${shiftX}px,${shiftY}px) scale(${zoom},${zoom / stretch})`;
        label.style.opacity = String(1 - ease(flight / .26));
        link.style.setProperty("--frost", String(morph));
        link.toggleAttribute("data-travel", flight > 0);
        link.style.opacity = String(1 - ease(landing * 2 - 1));
        link.style.pointerEvents = flight > .2 ? "none" : "";
      } else {
        const side = (cx - bounds.left) / bounds.width - .5;
        x += side * progress * amplitude * 90;
        y -= progress * amplitude * (45 + i % 3 * 22);
        roll += side * progress * 14;
        scale -= progress * .12;
      }
      link.style.transform = `translate3d(${x}px,${y}px,0) perspective(800px) rotateX(${-card.y * 32 * free}deg) rotateY(${card.x * 32 * free}deg) rotateZ(${roll}deg) scale(${scale},${scale * stretch})`;
      if (Math.abs(card.vx) + Math.abs(card.vy) > .001) {
        link.style.setProperty("--shine-x", (30 + card.x * 180) + "%");
        link.style.setProperty("--shine-y", (20 + card.y * 150) + "%");
      }
    });
    frame = requestAnimationFrame(draw);
  }

  nav.dataset.moving = "";
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) {
      filtered = undefined;
      last = performance.now();
      draw(last);
    } else {
      // A fast swipe can hide the hero before the filtered motion settles.
      if (badge) {
        meta.style.opacity = "0";
        badge.style.opacity = "";
      }
      reset();
    }
  });
  observer.observe(hero);
  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  return () => {
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
    delete nav.dataset.moving;
    cards.forEach(({ link }) => link.removeAttribute("style"));
    mark.style.transform = "";
    meta.removeAttribute("data-travel");
    label.style.opacity = "";
    if (badge) badge.style.opacity = "";
  };
}

export function FloatingServices({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = root.current;
    const hero = nav?.closest("section");
    const badge = document.querySelector<HTMLElement>("[data-meta-badge]");
    if (!nav || !hero) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      stop = motion.matches ? animateCards(nav, hero, badge) : undefined;
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      stop?.();
    };
  }, []);
  return <nav ref={root} className={styles.display} aria-label="Explore Growfinity services">{children}</nav>;
}
