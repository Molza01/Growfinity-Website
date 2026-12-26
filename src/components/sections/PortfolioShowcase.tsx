"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { Globe, Layers } from "lucide-react";
import type { PortfolioProject, PortfolioScreenshot } from "@/config/portfolio";

type PortfolioShowcaseProps = {
  project: PortfolioProject;
  screenshots: PortfolioScreenshot[];
};

export function PortfolioShowcase({
  project,
  screenshots,
}: PortfolioShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeShot = screenshots[activeIdx] ?? screenshots[0];

  const handleSelect = (idx: number) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIdx = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (index + 1) % screenshots.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (index - 1 + screenshots.length) % screenshots.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = screenshots.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIdx(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--ps-px", x.toFixed(3));
    el.style.setProperty("--ps-py", y.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--ps-px", "0");
    el.style.setProperty("--ps-py", "0");
  };

  return (
    <div
      ref={stageRef}
      className={`ps-showcase ps-theme-${project.visualTheme}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-portfolio-mask
    >
      {/* Subtle project-specific architectural/editorial backdrop texture */}
      <div className="ps-backdrop" aria-hidden="true" />

      {/* Top Switcher Bar */}
      <div className="ps-toolbar">
        <div
          className="ps-tablist"
          role="tablist"
          aria-label={`${project.title} website pages`}
        >
          {screenshots.map((shot, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={shot.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`ps-tab-${project.slug}-${shot.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`ps-panel-${project.slug}-${shot.id}`}
                tabIndex={selected ? 0 : -1}
                className={`ps-tab${selected ? " is-active" : ""}`}
                onClick={() => handleSelect(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span className="ps-tab-num">0{idx + 1}</span>
                <span>{shot.pageLabel}</span>
              </button>
            );
          })}
        </div>

        <span className="ps-layer-badge" aria-hidden="true">
          <Layers size={13} /> {screenshots.length} Live Views
        </span>
      </div>

      {/* Layered Browser Composition (each CDN image mounted once - zero duplicate downloads) */}
      <div className="ps-deck" data-count={screenshots.length}>
        {screenshots.map((shot, idx) => {
          const isPrimary = idx === activeIdx;
          const isLoaded = Boolean(loadedMap[shot.id]);
          const hasError = Boolean(errorMap[shot.id]);

          return (
            <div
              key={shot.id}
              id={`ps-panel-${project.slug}-${shot.id}`}
              role={isPrimary ? "tabpanel" : "presentation"}
              aria-labelledby={
                isPrimary ? `ps-tab-${project.slug}-${shot.id}` : undefined
              }
              className={`ps-browser-layer${isPrimary ? " is-primary" : " is-secondary"}${idx % 2 === 1 ? " is-alt-slot" : ""}`}
              onClick={() => {
                if (!isPrimary) handleSelect(idx);
              }}
              title={
                isPrimary ? undefined : `Preview ${shot.pageLabel} page`
              }
            >
              <div className="ps-browser-chrome">
                <span className="ps-window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ps-chrome-url">
                  <Globe size={11} aria-hidden="true" />
                  <span>{shot.chromeUrl}</span>
                </span>
                <span className="ps-chrome-page">{shot.pageLabel}</span>
              </div>

              <div
                className={`ps-viewport${isLoaded ? " is-loaded" : ""}`}
                style={{
                  aspectRatio: `${shot.width} / ${shot.height}`,
                }}
              >
                {!isLoaded && !hasError && (
                  <div className="ps-skeleton" aria-hidden="true" />
                )}

                {hasError ? (
                  <div className="ps-error-fallback">
                    <strong>{shot.pageLabel} preview unavailable</strong>
                    <span>
                      The screenshot could not be loaded from the CDN right now.
                    </span>
                  </div>
                ) : (
                  <Image
                    src={shot.url}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 900px) 100vw, 56vw"
                    loading="lazy"
                    decoding="async"
                    className="ps-screenshot-img"
                    onLoad={() =>
                      setLoadedMap((prev) =>
                        prev[shot.id] ? prev : { ...prev, [shot.id]: true }
                      )
                    }
                    onError={() =>
                      setErrorMap((prev) =>
                        prev[shot.id] ? prev : { ...prev, [shot.id]: true }
                      )
                    }
                  />
                )}

                {!isPrimary && (
                  <span className="ps-secondary-hint" aria-hidden="true">
                    View {shot.pageLabel}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Caption strip describing the currently focused page */}
      {activeShot?.description && (
        <div className="ps-caption-bar">
          <span className="ps-caption-page">{activeShot.pageLabel}</span>
          <p className="ps-caption-text">{activeShot.description}</p>
        </div>
      )}
    </div>
  );
}
