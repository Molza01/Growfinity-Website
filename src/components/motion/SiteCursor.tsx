"use client";

import { useEffect, useRef } from "react";
import styles from "./SiteCursor.module.css";

const interactive = 'a[href], button:enabled, [role="button"], summary';
const native = 'input, textarea, select, [contenteditable], :disabled, iframe, video, audio';

export function SiteCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current;
    if (!ring) return;
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    let x = 0, y = 0;
    let active = false;
    let frame = 0;
    let idle = 0;

    const hide = () => {
      active = false;
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(idle);
      ring.removeAttribute("data-visible");
      ring.removeAttribute("data-pressed");
    };

    // Hit-test once per frame so a stationary mouse reacts to scrolling links too.
    const paint = () => {
      frame = 0;
      const target = document.elementFromPoint(x, y);
      const visible = target && !target.closest(native) && x < document.documentElement.clientWidth;
      ring.toggleAttribute("data-link", Boolean(target?.closest(interactive)));
      ring.toggleAttribute("data-follow", Boolean(visible) && ring.hasAttribute("data-visible"));
      ring.toggleAttribute("data-visible", Boolean(visible));
      ring.style.transform = `translate3d(${x}px,${y}px,0)`;
    };

    const schedule = () => {
      if (!active || frame) return;
      frame = requestAnimationFrame(paint);
      clearTimeout(idle);
      idle = window.setTimeout(() => ring.removeAttribute("data-visible"), 1800);
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") {
        if (active) hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      active = true;
      ring.toggleAttribute("data-pressed", Boolean(event.buttons & 1));
      schedule();
    };

    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerdown", move, options);
    window.addEventListener("pointerup", move, options);
    window.addEventListener("scroll", schedule, { ...options, capture: true });
    window.addEventListener("blur", hide, options);
    window.addEventListener("keydown", hide, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    window.addEventListener("pointercancel", hide, options);
    media.addEventListener("change", hide, options);
    return () => {
      controller.abort();
      hide();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className={styles.cursor} />;
}
