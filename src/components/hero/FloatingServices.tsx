"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./StudioHero.module.css";

function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function animateCards(nav: HTMLElement, hero: HTMLElement, badge: HTMLElement) {
  const cards = Array.from(nav.querySelectorAll("a"), (link, index) => ({
    link,
    angle: parseFloat(getComputedStyle(link).getPropertyValue("--angle")) || 0,
    phase: index * 2.4,
    x: 0, y: 0, vx: 0, vy: 0,
  }));
  const meta = nav.querySelector<HTMLAnchorElement>(`.${styles.meta}`)!;
  const mark = meta.querySelector<HTMLElement>(`.${styles.mark}`)!;
  const label = meta.querySelector("span:last-child") as HTMLElement;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;
  let elapsed = 0;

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
    const bottom = hero.getBoundingClientRect().bottom;
    const target = badge.getBoundingClientRect();
    const amplitude = Math.min(1, bounds.width / 950);
    const scroll = 1 - bottom / window.innerHeight;
    const progress = ease((scroll - .06) / .52);
    // Crossfade only once the travelling logo has reached the badge.
    const landing = ease((scroll - .58) / .08);
    const morph = ease((progress - .14) / .72);
    const markX = mark.offsetLeft + mark.offsetWidth / 2;
    const markY = mark.offsetTop + mark.offsetHeight / 2;
    const markWidth = mark.offsetWidth;
    const centers = cards.map(({ link }) => ({
      x: bounds.left + link.offsetLeft + link.offsetWidth / 2,
      y: bounds.top + link.offsetTop + link.offsetHeight / 2,
      width: link.offsetWidth,
      height: link.offsetHeight,
    }));

    badge.style.opacity = String(landing);
    cards.forEach((card, i) => {
      const { link, phase, angle } = card;
      const center = centers[i];
      const dx = pointer ? pointer.x - center.x : 0;
      const dy = pointer ? pointer.y - center.y : 0;
      const radius = Math.max(150, center.width * 1.7);
      const pull = ease(1 - Math.hypot(dx, dy) / radius);
      // Damped spring, with a capped timestep for slow frames and tab switches.
      card.vx += (155 * (dx / radius * pull - card.x) - 19 * card.vx) * dt;
      card.vy += (155 * (dy / radius * pull - card.y) - 19 * card.vy) * dt;
      card.x += card.vx * dt;
      card.y += card.vy * dt;

      const drift = Math.sin(elapsed * (1 + i * .035) + phase);
      const free = (1 - progress) * amplitude;
      let x = (card.x * 36 + Math.cos(elapsed * .84 + phase) * 2.4) * free;
      let y = (card.y * 36 + drift * 6.5) * free;
      let roll = angle + drift * 1.7 * free;
      let scale = 1;
      let stretch = 1;
      if (link === meta) {
        // Follow the real heading across breakpoints, including reverse scrolling.
        x += (target.left + target.width / 2 - center.x) * progress;
        y += (target.top + target.height / 2 - center.y) * progress;
        roll *= 1 - progress;
        scale += (target.width / center.width - 1) * progress;
        stretch = 1 + (center.width / center.height - 1) * morph;
        // Counter the rectangular card's stretch so the mark keeps its proportions.
        const zoom = 1 + (.76 * center.width / markWidth - 1) * morph;
        const shiftX = (center.width / 2 - markX) * morph;
        const shiftY = (center.height / 2 - markY) * morph;
        mark.style.transform = `translate(${shiftX}px,${shiftY}px) scale(${zoom},${zoom / stretch})`;
        label.style.opacity = String(1 - ease((progress - .1) / .29));
        link.style.setProperty("--frost", String(morph));
        link.toggleAttribute("data-travel", progress > 0);
        link.style.opacity = String(1 - landing);
        link.style.pointerEvents = progress > .45 ? "none" : "";
      } else {
        const side = (center.x - bounds.left) / bounds.width - .5;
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
      last = performance.now();
      draw(last);
    } else {
      badge.style.opacity = "";
      reset();
    }
  });
  observer.observe(hero);
  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
    delete nav.dataset.moving;
    cards.forEach(({ link }) => link.removeAttribute("style"));
    mark.style.transform = "";
    meta.removeAttribute("data-travel");
    label.style.opacity = "";
    badge.style.opacity = "";
  };
}

export function FloatingServices({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = root.current;
    const hero = nav?.closest("section");
    const badge = document.querySelector<HTMLElement>("[data-meta-badge]");
    if (!nav || !hero || !badge) return;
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
