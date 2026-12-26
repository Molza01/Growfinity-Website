"use client";

import { useLayoutEffect, useState } from "react";
import { MetaCampaign } from "../sections/MetaCampaign";
import { FrameCanvas } from "./FrameCanvas";

export function CinematicHero() {
  const [enabled, setEnabled] = useState(false);
  useLayoutEffect(() => {
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 640px)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean; effectiveType?: string } }).connection;
    const shouldAnimate = () => !reduced.matches && !small.matches && !connection?.saveData && !["2g", "slow-2g"].includes(connection?.effectiveType ?? "");
    // Queue the initial media query result before paint to avoid a post-hydration height jump.
    queueMicrotask(() => { if (!disposed) setEnabled(shouldAnimate()); });
    const update = () => { if (!disposed) setEnabled(shouldAnimate()); };
    reduced.addEventListener("change", update);
    small.addEventListener("change", update);
    connection?.addEventListener("change", update);
    return () => { disposed = true; reduced.removeEventListener("change", update); small.removeEventListener("change", update); connection?.removeEventListener("change", update); };
  }, []);
  return (
    <div className={enabled ? "home-journey connected" : "home-journey"}>
      <section id="home" className={enabled ? "cinematic-hero is-animated" : "cinematic-hero is-static"} aria-label="Growfinity introduction">
        <FrameCanvas enabled={enabled} />
      </section>
      <MetaCampaign connected={enabled} />
    </div>
  );
}
