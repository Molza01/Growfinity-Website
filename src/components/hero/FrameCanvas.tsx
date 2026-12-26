"use client";

import { useEffect, useRef } from "react";
import NextImage from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FRAME_COUNT, getFrameUrl } from "@/lib/frame-config";

type FrameCanvasProps = { enabled: boolean };

type ScreenMetrics = {
  insetTop: number;
  insetRight: number;
  insetBottom: number;
  insetLeft: number;
  radius: number;
  centerY: number;
  stageWidth: number;
  stageHeight: number;
  fitScale: number;
  fitOffsetY: number;
};

// Inner screen bounds measured on the 1280x720 frame-0119.webp monitor close-up
// (bezel edges: left 64, right 1217, top 44, bottom 656).
const MONITOR_SCREEN = {
  x: 65,
  y: 45,
  width: 1152,
  height: 611,
  naturalWidth: 1280,
  naturalHeight: 720,
} as const;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function FrameCanvas({ enabled }: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const labelRuleRef = useRef<SpanElementRef>(null);
  const headlineLineOneRef = useRef<HTMLSpanElement>(null);
  const headlineLineTwoRef = useRef<HTMLSpanElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLAnchorElement>(null);

  const metricsRef = useRef<ScreenMetrics | null>(null);
  const progressRef = useRef(0);


  // Approved Phase 1 opening entrance timeline
  useEffect(() => {
    const actionTargets = actionsRef.current
      ? Array.from(actionsRef.current.children)
      : [];
    const labelRule = labelRuleRef.current;
    const chrome = chromeRef.current;
    const targets = [
      labelRef.current,
      headlineLineOneRef.current,
      headlineLineTwoRef.current,
      descriptionRef.current,
      ...actionTargets,
      skipRef.current,
    ];
    const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      entrance.set(targets, { clearProps: "all" });
    } else {
      entrance
        .fromTo(
          labelRef.current,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.32 },
          0.12
        )
        .fromTo(
          labelRule,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.36, ease: "power2.out" },
          0.26
        )
        .fromTo(
          headlineLineOneRef.current,
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.48 },
          0.3
        )
        .fromTo(
          headlineLineTwoRef.current,
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.5 },
          0.43
        )
        .fromTo(
          descriptionRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.38 },
          0.72
        )
        .fromTo(
          actionTargets,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.08 },
          0.9
        )
        .fromTo(
          skipRef.current,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.3 },
          1.1
        )
        .fromTo(
          chrome,
          { autoAlpha: 0, y: 7 },
          { autoAlpha: 1, y: 0, duration: 0.32 },
          1.2
        );
    }
    return () => {
      entrance.kill();
      gsap.set(targets, { clearProps: "all" });
      if (labelRule) gsap.set(labelRule, { clearProps: "all" });
      if (chrome)
        gsap.set(chrome, { clearProps: "opacity,visibility,transform" });
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const mediaLayer = mediaLayerRef.current;
    const stage = stageRef.current;
    const copy = copyRef.current;
    const shade = shadeRef.current;
    const chrome = chromeRef.current;
    const journey = stage?.closest(".home-journey");
    const portal = journey?.querySelector<HTMLElement>("[data-monitor-screen]");
    const portalViewport = portal?.querySelector<HTMLElement>("[data-monitor-layout]");
    const anchor = journey?.querySelector<HTMLElement>("#meta-campaign");
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!canvas || !stage || !enabled || !anchor || !portal) return;

    const context = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });
    if (!context) return;
    let disposed = false;
    let currentFrame = 0;
    let progressFrame = -1;
    let direction = 1;
    let activeLoads = 0;
    let painted: HTMLImageElement | undefined;
    let queue: number[] = [];
    const images = new Map<number, HTMLImageElement>();
    const queued = new Set<number>();
    const active = new Map<number, HTMLImageElement>();
    const maxCache = window.matchMedia("(max-width: 700px)").matches ? 8 : 16;

    const computeMetrics = () => {
      const stageRect = stage.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;
      const zoom =
        Number.parseFloat(
          getComputedStyle(stage).getPropertyValue("--cinematic-frame-zoom")
        ) || 1;
      const cssScale =
        Math.max(
          stageRect.width / MONITOR_SCREEN.naturalWidth,
          stageRect.height / MONITOR_SCREEN.naturalHeight
        ) * zoom;
      const dw = MONITOR_SCREEN.naturalWidth * cssScale;
      const offsetX = (stageRect.width - dw) / 2;

      const left = offsetX + MONITOR_SCREEN.x * cssScale;
      const top = MONITOR_SCREEN.y * cssScale;
      const width = MONITOR_SCREEN.width * cssScale;
      const height = MONITOR_SCREEN.height * cssScale;

      const insetLeft = Math.max(0, left);
      const insetTop = Math.max(0, top);
      const insetRight = Math.max(0, stageRect.width - (left + width));
      const insetBottom = Math.max(0, stageRect.height - (top + height));
      const visibleLeft = insetLeft;
      const visibleRight = stageRect.width - insetRight;
      const visibleTop = insetTop;
      const visibleBottom = stageRect.height - insetBottom;
      const visibleW = Math.max(1, visibleRight - visibleLeft);
      const visibleH = Math.max(1, visibleBottom - visibleTop);

      const headerBottom = header?.getBoundingClientRect().bottom ?? 78;
      // Fit the full-viewport explorer cleanly inside the monitor screen area
      // during Stage 2 so the monitor frame genuinely contains the studio UI.
      const safeTop = Math.max(visibleTop + 14, headerBottom + 8);
      const safeBottom = Math.max(safeTop + 120, visibleBottom - 14);
      const safeH = safeBottom - safeTop;
      const scaleW = Math.min(1, (visibleW * 0.94) / stageRect.width);
      const scaleH = Math.min(1, safeH / stageRect.height);
      const fitScale = Math.max(0.55, Math.min(scaleW, scaleH, 0.92));

      const targetCenterY = (safeTop + safeBottom) / 2;
      const fitOffsetY = targetCenterY - stageRect.height / 2;

      metricsRef.current = {
        insetTop,
        insetRight,
        insetBottom,
        insetLeft,
        radius: Math.max(4, Math.round(7 * cssScale)),
        centerY: top + height / 2,
        stageWidth: stageRect.width,
        stageHeight: stageRect.height,
        fitScale,
        fitOffsetY,
      };
    };

    const applyProgressVisuals = (progress: number) => {
      progressRef.current = progress;

      // The source camera barely moves in the first thirty frames.
      // Spend more of the scroll distance on the faster dolly near the end.
      const travel = clamp01(progress / 0.72);
      const frameProgress = travel * (1.53 - 0.53 * travel);
      const next = Math.min(
        FRAME_COUNT - 1,
        Math.round(frameProgress * (FRAME_COUNT - 1))
      );
      if (next !== currentFrame) direction = next > currentFrame ? 1 : -1;
      currentFrame = next;
      if (next !== progressFrame) {
        progressFrame = next;
        requestAround(next);
        drawNearest(next);
      }

      const exit = easeInOutCubic(clamp01((progress - 0.018) / 0.235));

      if (copy) {
        gsap.set(copy, {
          autoAlpha: 1 - exit,
          y: -exit * 34,
          scale: 1 + exit * 0.12,
        });
      }
      if (shade) {
        gsap.set(shade, {
          autoAlpha: 1 - exit * exit,
        });
      }
      if (chrome) {
        chrome.style.setProperty("--travel", String(0.12 + 0.88 * clamp01(progress / 0.34)));
        gsap.set(chrome, {
          autoAlpha: 1 - clamp01((progress - 0.21) / 0.16),
        });
      }

      // The actual campaign is clipped to the monitor, then released in place.
      const revealProgress = easeInOutCubic(clamp01((progress - 0.69) / 0.14));
      const expandProgress = easeInOutCubic(clamp01((progress - 0.75) / 0.25));
      const m = metricsRef.current;
      const bezelScale = 1 + expandProgress * 0.34;
      if (m) {
        const inv = 1 - expandProgress;
        // Project the screen edges around the same origin as the workspace.
        const edge = (inset: number, origin: number) =>
          Math.max(0, origin + (inset - origin) * bezelScale - 1).toFixed(2);
        const t = edge(m.insetTop, m.centerY);
        const r = edge(m.insetRight, m.stageWidth / 2);
        const b = edge(m.insetBottom, m.stageHeight - m.centerY);
        const l = edge(m.insetLeft, m.stageWidth / 2);
        const rad = (m.radius * inv).toFixed(2);

        portal.style.clipPath = expandProgress === 1 ? "none" : `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
        gsap.set(portal, {
          autoAlpha: revealProgress,
        });

        if (portalViewport) {
          const contentScale = m.fitScale + (1 - m.fitScale) * expandProgress;
          const contentY = m.fitOffsetY * inv;
          portalViewport.style.transform = expandProgress === 1 ? "none" : `translate3d(0, ${contentY.toFixed(2)}px, 0) scale(${contentScale.toFixed(4)})`;
        }
      }

      if (mediaLayer && m) {
        // Gently push the physical monitor bezel past viewport edges during Stage 3.
        // Zero extra zoom during Stages 1 & 2 (expandProgress === 0).
        mediaLayer.style.transformOrigin = `50% ${m.centerY.toFixed(1)}px`;
        mediaLayer.style.transform =
          expandProgress > 0.001
            ? `scale(${bezelScale.toFixed(4)})`
            : "none";
      }

      portal.toggleAttribute("data-ready", progress >= 0.9);
      portal.inert = progress < 0.9;
    };

    const applyFrameZoom = (image: HTMLImageElement) => {
      const configuredZoom =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--cinematic-frame-zoom"
          )
        ) || 1;
      const stageRect = stage.getBoundingClientRect();
      const coverScale = Math.max(
        stageRect.width / image.naturalWidth,
        stageRect.height / image.naturalHeight
      );
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const clearance = Math.min(
        20,
        Math.max(12, Math.round(window.innerHeight * 0.02))
      );
      const brandingTop = image.naturalHeight * 0.129 * coverScale;
      const safeZoom =
        brandingTop > 0 ? (headerBottom + clearance) / brandingTop : 1;
      stage.style.setProperty(
        "--cinematic-frame-zoom",
        String(Math.max(1, configuredZoom, safeZoom))
      );
      computeMetrics();
      if (enabled) applyProgressVisuals(progressRef.current);
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        painted = undefined;
        canvas.width = width;
        canvas.height = height;
        const openingFrame = images.get(0);
        if (openingFrame) applyFrameZoom(openingFrame);
        else computeMetrics();
        drawNearest(currentFrame);
        if (enabled) applyProgressVisuals(progressRef.current);
      }
    };

    const draw = (image: HTMLImageElement) => {
      const w = canvas.width;
      const h = canvas.height;
      const zoom =
        Number.parseFloat(
          getComputedStyle(canvas).getPropertyValue("--cinematic-frame-zoom")
        ) || 1;
      const scale =
        Math.max(w / image.naturalWidth, h / image.naturalHeight) * zoom;
      const dw = image.naturalWidth * scale;
      const dh = image.naturalHeight * scale;
      context.fillStyle = "#e9e1d5";
      context.fillRect(0, 0, w, h);
      context.drawImage(image, (w - dw) / 2, 0, dw, dh);
      canvas.style.visibility = "visible";
    };

    function drawNearest(target: number) {
      let found = images.get(target);
      if (!found) {
        let distance = Infinity;
        for (const [index, candidate] of images) {
          const delta = Math.abs(index - target);
          if (delta < distance) {
            found = candidate;
            distance = delta;
          }
        }
      }
      if (found && found !== painted) {
        draw(found);
        painted = found;
      }
    }

    const trimCache = () => {
      while (images.size > maxCache) {
        let victim = -1;
        let farthest = -1;
        for (const index of images.keys()) {
          if (index === 0 || index === FRAME_COUNT - 1) continue;
          const distance = Math.abs(index - currentFrame);
          if (distance > farthest) {
            victim = index;
            farthest = distance;
          }
        }
        if (victim === -1) break;
        images.delete(victim);
      }
    };

    const pump = () => {
      while (!disposed && activeLoads < 3 && queue.length) {
        const index = queue.shift()!;
        queued.delete(index);
        if (images.has(index) || active.has(index)) continue;
        const image = new Image();
        activeLoads += 1;
        active.set(index, image);
        let attempts = 0;
        const load = () => {
          image.onload = () => {
            activeLoads -= 1;
            active.delete(index);
            if (disposed) return;
            images.set(index, image);
            trimCache();
            drawNearest(currentFrame);
            pump();
          };
          image.onerror = () => {
            if (disposed) return;
            if (attempts < 1) {
              attempts += 1;
              window.setTimeout(() => {
                if (!disposed) {
                  image.src = getFrameUrl(index);
                }
              }, 450);
              return;
            }
            activeLoads -= 1;
            active.delete(index);
            pump();
          };
          image.src = index === FRAME_COUNT - 1 ? "/images/hero/frame-0119.webp" : getFrameUrl(index);
        };
        load();
      }
    };

    const requestAround = (target: number) => {
      const radius = target === 0 ? 4 : Math.floor((maxCache - 1) / 2);
      const priority: number[] = target === 0 ? [FRAME_COUNT - 1] : [target];
      for (let step = 1; step <= radius; step += 1) {
        const near = target + step * direction;
        const far = target - step * direction;
        if (near > 0 && near < FRAME_COUNT) priority.push(near);
        if (far > 0 && far < FRAME_COUNT) priority.push(far);
      }
      // Prioritise the newest scroll position, including direction reversals.
      queue = [];
      queued.clear();
      for (const index of priority) {
        if (
          !images.has(index) &&
          !active.has(index) &&
          !queued.has(index)
        ) {
          queue.push(index);
          queued.add(index);
        }
      }
      pump();
    };

    const opening = new Image();
    opening.onload = () => {
      if (!disposed) {
        images.set(0, opening);
        applyFrameZoom(opening);
        drawNearest(currentFrame);
      }
    };
    opening.onerror = () => {
      if (!disposed && enabled) requestAround(currentFrame);
    };
    opening.src = "/images/hero/frame-0000.webp";
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    gsap.registerPlugin(ScrollTrigger);
    computeMetrics();
    const playhead = { position: 0 };
    const motion = gsap.to(playhead, {
      position: 1,
      ease: "none",
      onUpdate: () => applyProgressVisuals(playhead.position),
      scrollTrigger: {
        trigger: stage.parentElement,
        start: "top top",
        end: () => "+=" + anchor.offsetTop,
        scrub: 0.18,
        invalidateOnRefresh: true,
        onRefresh: () => {
          computeMetrics();
          applyProgressVisuals(playhead.position);
        },
      },
    });
    applyProgressVisuals(motion.scrollTrigger?.progress ?? 0);

    return () => {
      disposed = true;
      motion.scrollTrigger?.kill();
      motion.kill();
      resizeObserver.disconnect();
      mediaLayer?.style.removeProperty("transform");
      mediaLayer?.style.removeProperty("transform-origin");
      stage.style.removeProperty("--cinematic-frame-zoom");
      if (copy) gsap.set(copy, { clearProps: "opacity,visibility,transform" });
      if (shade) gsap.set(shade, { clearProps: "opacity,visibility" });
      if (chrome) gsap.set(chrome, { clearProps: "opacity,visibility" });
      portal.inert = false;
      portal.removeAttribute("data-ready");
      portal.style.removeProperty("clip-path");
      gsap.set(portal, { clearProps: "opacity,visibility" });
      portalViewport?.style.removeProperty("transform");
      canvas.style.visibility = "hidden";
      opening.src = "";
      for (const image of active.values()) image.src = "";
      active.clear();
      queue = [];
      images.clear();
    };
  }, [enabled]);

  return (
    <div className="cinematic-stage" ref={stageRef}>
      <div className="cinematic-media-layer" ref={mediaLayerRef}>
        {/* Server-renderable poster remains visible until first canvas draw. */}
        <div className="hero-poster-frame" aria-hidden="true">
          <NextImage
            className="hero-poster"
            src="/images/hero/frame-0000.webp"
            alt=""
            fill
            sizes="100vw"
            preload
          />
        </div>
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      </div>

      <div className="hero-shade" ref={shadeRef} aria-hidden="true" />

      <div className="hero-copy" ref={copyRef}>
        <p className="eyebrow" ref={labelRef}>
          Growfinity Digital Solutions <span ref={labelRuleRef} />
        </p>
        <h1>
          <span className="headline-mask">
            <span ref={headlineLineOneRef}>How do people</span>
          </span>
          <span className="headline-mask">
            <span ref={headlineLineTwoRef}>
              find you?
            </span>
          </span>
        </h1>
        <p className="hero-description" ref={descriptionRef}>
          We design brands, build websites and run campaigns from our studio in Pune. Follow one from the first ad to the first order.
        </p>
        <div className="hero-actions" ref={actionsRef}>
          <a className="button button-dark" href="#meta-campaign">
            See a campaign{" "}
            <ArrowUpRight className="action-arrow" size={15} aria-hidden="true" />
          </a>
          <a className="text-link" href="#contact">
            Talk to us{" "}
            <ArrowUpRight className="action-arrow" size={15} aria-hidden="true" />
          </a>
        </div>
        <a className="skip-experience" href="#services" ref={skipRef}>
          Skip to services{" "}
          <ArrowDown className="action-arrow" size={13} aria-hidden="true" />
        </a>
      </div>
      <div className="hero-chrome" ref={chromeRef}>
        <a
          className="scroll-cue"
          href="#meta-campaign"
          aria-label="Scroll into the studio"
        >
          <span className="scroll-line" />
          Scroll into the studio
        </a>
        <div className="frame-count" aria-hidden="true">
          THE STUDIO <span>/</span> 01
        </div>
      </div>
    </div>
  );
}

type SpanElementRef = HTMLSpanElement;
