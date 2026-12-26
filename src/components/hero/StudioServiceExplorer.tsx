"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Globe,
  Megaphone,
  MessageCircle,
  Monitor,
  Palette,
  Play,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import { gsap } from "gsap";
import {
  officialServices,
  type StudioServiceId,
} from "@/config/services";

const SERVICE_ICONS: Record<StudioServiceId, typeof Megaphone> = {
  "meta-google-ads": Megaphone,
  "youtube-linkedin-boosting": Share2,
  "website-design-development": Monitor,
  "seo-digital-marketing": Search,
  "branding-creative-design": Palette,
};

/* --------------------------------------------------------------------------
   01. Meta & Google Ads - Animated Ad Previews & Audience Constellation
   -------------------------------------------------------------------------- */
function AdsStudioStage() {
  const [focus, setFocus] = useState<"meta" | "whatsapp" | "google">("meta");

  return (
    <div className="se-stage se-ads-stage">
      <div className="se-mini-pills" role="group" aria-label="Ad preview channel">
        <button
          type="button"
          className={`se-mini-pill${focus === "meta" ? " is-active" : ""}`}
          aria-pressed={focus === "meta"}
          onClick={() => setFocus("meta")}
        >
          Facebook &amp; Instagram
        </button>
        <button
          type="button"
          className={`se-mini-pill${focus === "whatsapp" ? " is-active" : ""}`}
          aria-pressed={focus === "whatsapp"}
          onClick={() => setFocus("whatsapp")}
        >
          WhatsApp
        </button>
        <button
          type="button"
          className={`se-mini-pill${focus === "google" ? " is-active" : ""}`}
          aria-pressed={focus === "google"}
          onClick={() => setFocus("google")}
        >
          Google Search &amp; Display
        </button>
      </div>

      <div className="se-ads-canvas">
        {/* Animated SVG audience signal paths */}
        <svg
          className="se-ads-lines"
          viewBox="0 0 540 280"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="56"
            cy="140"
            r="50"
            stroke="rgba(23,23,23,0.12)"
            strokeDasharray="4 5"
          />

          <path
            d="M96 126 C158 94, 186 72, 238 66"
            stroke={focus === "meta" ? "#ff806b" : "rgba(23,23,23,0.16)"}
            strokeWidth={focus === "meta" ? "2.4" : "1.4"}
            className={focus === "meta" ? "se-flow-path" : ""}
          />
          <path
            d="M96 140 C158 140, 186 144, 238 144"
            stroke={focus === "whatsapp" ? "#ff806b" : "rgba(23,23,23,0.16)"}
            strokeWidth={focus === "whatsapp" ? "2.4" : "1.4"}
            className={focus === "whatsapp" ? "se-flow-path" : ""}
          />
          <path
            d="M96 154 C158 186, 186 212, 238 216"
            stroke={focus === "google" ? "#ff806b" : "rgba(23,23,23,0.16)"}
            strokeWidth={focus === "google" ? "2.4" : "1.4"}
            className={focus === "google" ? "se-flow-path" : ""}
          />
        </svg>

        <div className="se-ads-node-label" aria-hidden="true">
          <span>Target</span>
          <strong>Audience</strong>
        </div>

        <div className="se-ads-cards">
          {/* Meta feed preview */}
          <div
            className={`se-ad-layer se-ad-meta${focus === "meta" ? " is-focused" : ""}`}
            onClick={() => setFocus("meta")}
          >
            <div className="se-ad-chip-row">
              <span className="se-ad-badge">Instagram &amp; Facebook</span>
              <span className="se-ad-dot" />
            </div>
            <div className="se-ad-meta-art">
              <span className="se-ad-art-arc" aria-hidden="true" />
              <p>Built for businesses ready to be seen.</p>
            </div>
            <div className="se-ad-meta-foot">
              <span>Creative campaign preview</span>
              <strong>Learn More</strong>
            </div>
          </div>

          {/* WhatsApp campaign preview */}
          <div
            className={`se-ad-layer se-ad-wa${focus === "whatsapp" ? " is-focused" : ""}`}
            onClick={() => setFocus("whatsapp")}
          >
            <div className="se-ad-wa-row">
              <span className="se-wa-icon" aria-hidden="true">
                <MessageCircle size={13} />
              </span>
              <div>
                <strong>WhatsApp Campaign Entry</strong>
                <span>Direct enquiry conversation path</span>
              </div>
            </div>
            <div className="se-wa-bubble">
              Hi! I saw your campaign and would love to discuss growing our
              digital presence.
            </div>
          </div>

          {/* Google Search & Display preview */}
          <div
            className={`se-ad-layer se-ad-google${focus === "google" ? " is-focused" : ""}`}
            onClick={() => setFocus("google")}
          >
            <div className="se-google-bar">
              <Search size={12} aria-hidden="true" />
              <span>digital marketing agency near me</span>
            </div>
            <div className="se-google-hit">
              <span className="se-sponsored">Sponsored</span>
              <strong>Growfinity Digital Solutions - Search &amp; Display</strong>
              <p>Audience-first campaigns built with clarity and optimisation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   02. YouTube & LinkedIn Boosting - Layered Dual-Platform Switcher
   -------------------------------------------------------------------------- */
function BoostingStudioStage() {
  const [platform, setPlatform] = useState<"youtube" | "linkedin">("youtube");

  return (
    <div className="se-stage se-boost-stage">
      <div className="se-mini-pills" role="group" aria-label="Platform preview">
        <button
          type="button"
          className={`se-mini-pill${platform === "youtube" ? " is-active" : ""}`}
          aria-pressed={platform === "youtube"}
          onClick={() => setPlatform("youtube")}
        >
          YouTube Promotion
        </button>
        <button
          type="button"
          className={`se-mini-pill${platform === "linkedin" ? " is-active" : ""}`}
          aria-pressed={platform === "linkedin"}
          onClick={() => setPlatform("linkedin")}
        >
          LinkedIn Visibility
        </button>
      </div>

      <div className="se-boost-deck">
        {/* Subtle radiating authentic reach arcs */}
        <svg
          className="se-boost-arcs"
          viewBox="0 0 540 270"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 230 C160 120, 340 60, 500 32"
            stroke="rgba(255,128,107,0.38)"
            strokeWidth="1.5"
            className="se-flow-path"
          />
          <path
            d="M80 250 C210 155, 360 108, 516 86"
            stroke="rgba(23,23,23,0.12)"
            strokeWidth="1.5"
          />
        </svg>

        {/* YouTube Preview Card */}
        <div
          className={`se-boost-card se-yt-card${platform === "youtube" ? " is-front" : " is-back"}`}
          onClick={() => setPlatform("youtube")}
        >
          <div className="se-yt-thumb">
            <div className="se-yt-wave" aria-hidden="true" />
            <span className="se-yt-label">Video Visibility Preview</span>
            <span className="se-yt-play" aria-hidden="true">
              <Play size={18} fill="currentColor" />
            </span>
            <div className="se-yt-progress" aria-hidden="true">
              <span />
            </div>
          </div>
          <div className="se-yt-meta">
            <span className="se-avatar-g" aria-hidden="true">
              G
            </span>
            <div>
              <strong>Your brand story, seen by the right viewers</strong>
              <span>YouTube content &amp; channel promotion - Authentic reach</span>
            </div>
          </div>
        </div>

        {/* LinkedIn Preview Card */}
        <div
          className={`se-boost-card se-li-card${platform === "linkedin" ? " is-front" : " is-back"}`}
          onClick={() => setPlatform("linkedin")}
        >
          <div className="se-li-head">
            <span className="se-li-mark" aria-hidden="true">
              in
            </span>
            <div>
              <strong>Growfinity Digital Solutions</strong>
              <span>Business Page &amp; Profile Visibility</span>
            </div>
          </div>
          <p className="se-li-post">
            Founders build great products. Strategic visibility helps the right
            decision-makers discover them - thoughtfully, consistently and
            authentically.
          </p>
          <div className="se-li-visual">
            <span className="se-li-pill-tag">Professional Audience Targeting</span>
            <span className="se-li-dots" aria-hidden="true">
              <i className="is-lit" />
              <i />
              <i />
            </span>
          </div>
          <div className="se-li-foot">
            <span>Brand Awareness &amp; Content Promotion</span>
            <span className="se-li-chip">Authentic Growth</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   03. Website Design & Development - Responsive Morphing Preview
   -------------------------------------------------------------------------- */
function WebStudioStage() {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );

  return (
    <div className="se-stage se-web-stage">
      <div className="se-web-toolbar">
        <div className="se-mini-pills" role="group" aria-label="Viewport size">
          <button
            type="button"
            className={`se-mini-pill${viewport === "desktop" ? " is-active" : ""}`}
            aria-pressed={viewport === "desktop"}
            onClick={() => setViewport("desktop")}
          >
            <Monitor size={12} aria-hidden="true" /> Desktop
          </button>
          <button
            type="button"
            className={`se-mini-pill${viewport === "tablet" ? " is-active" : ""}`}
            aria-pressed={viewport === "tablet"}
            onClick={() => setViewport("tablet")}
          >
            <Tablet size={12} aria-hidden="true" /> Tablet
          </button>
          <button
            type="button"
            className={`se-mini-pill${viewport === "mobile" ? " is-active" : ""}`}
            aria-pressed={viewport === "mobile"}
            onClick={() => setViewport("mobile")}
          >
            <Smartphone size={12} aria-hidden="true" /> Mobile
          </button>
        </div>
        <span className="se-spec-note">
          {viewport === "desktop"
            ? "1440px Editorial Layout"
            : viewport === "tablet"
              ? "768px Fluid Grid"
              : "390px Touch-First Flow"}
        </span>
      </div>

      <div className="se-web-frame-wrap">
        <div className={`se-browser is-${viewport}`}>
          <div className="se-browser-top">
            <span className="se-browser-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="se-browser-url">
              <Globe size={10} aria-hidden="true" /> yourbusiness.com
            </span>
            <span className="se-browser-tag">SEO-Ready</span>
          </div>
          <div className="se-browser-nav">
            <span className="se-wire-logo" />
            <span className="se-wire-links" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="se-browser-grid">
            <div className="se-b-copy">
              <span className="se-b-kicker">Custom UI/UX</span>
              <span className="se-b-title" />
              <span className="se-b-title is-short" />
              <span className="se-b-text" />
              <span className="se-b-cta">Start a Project</span>
            </div>
            <div className="se-b-art">
              <span className="se-b-wave" aria-hidden="true" />
              <span className="se-b-pill">Fast &amp; Responsive</span>
            </div>
          </div>
          <div className="se-browser-strip" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   04. SEO & Digital Marketing - Search Interface & Connected Ecosystem
   -------------------------------------------------------------------------- */
const SEO_SCENARIOS = [
  {
    id: "onpage",
    chip: "On-Page & Technical SEO",
    query: "seo services for growing business",
    crumb: "yourbrand.com > services > growth-strategy",
    title: "Clear Structure, Technical Health & Organic Visibility",
    snippet:
      "Clean semantic markup, purposeful page hierarchy and fast performance that help people and search engines understand your business.",
    nodes: ["Technical SEO", "Keyword Research", "Content Optimisation"],
  },
  {
    id: "keywords",
    chip: "Keyword Research",
    query: "how to reach the right customers online",
    crumb: "yourbrand.com > insights > audience-intent",
    title: "Intent-Led Content Built Around Real Customer Questions",
    snippet:
      "Mapping how your audience actually searches so every page and article earns meaningful attention over time.",
    nodes: ["Search Intent", "Topic Structure", "Organic Discovery"],
  },
  {
    id: "strategy",
    chip: "Digital Marketing Strategy",
    query: "digital marketing strategy for startups",
    crumb: "yourbrand.com > digital-marketing",
    title: "Audience Research & Connected Channel Direction",
    snippet:
      "Aligning your website, search presence and promotional touchpoints around competitor context and business priorities.",
    nodes: ["Audience Research", "Competitor Context", "Channel Alignment"],
  },
];

function SeoStudioStage() {
  const [idx, setIdx] = useState(0);
  const current = SEO_SCENARIOS[idx];

  return (
    <div className="se-stage se-seo-stage">
      <div className="se-mini-pills" role="group" aria-label="Search focus">
        {SEO_SCENARIOS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`se-mini-pill${i === idx ? " is-active" : ""}`}
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {item.chip}
          </button>
        ))}
      </div>

      <div className="se-seo-workspace">
        <div className="se-seo-input">
          <Search size={14} aria-hidden="true" />
          <span className="se-seo-typed">{current.query}</span>
          <span className="se-seo-caret" aria-hidden="true" />
          <span className="se-seo-tag">Illustrative</span>
        </div>

        <div className="se-seo-result">
          <span className="se-seo-crumb">{current.crumb}</span>
          <strong>{current.title}</strong>
          <p>{current.snippet}</p>
        </div>

        <div className="se-seo-map" aria-hidden="true">
          <svg viewBox="0 0 500 54" fill="none">
            <path
              d="M72 27 H428"
              stroke="rgba(23,23,23,0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M72 27 H428"
              stroke="#ff806b"
              strokeWidth="2"
              className="se-flow-path"
            />
            <circle cx="72" cy="27" r="5" fill="#171717" />
            <circle cx="250" cy="27" r="6" fill="#ff806b" />
            <circle cx="428" cy="27" r="5" fill="#171717" />
          </svg>
          <div className="se-seo-node-labels">
            {current.nodes.map((node) => (
              <span key={node}>{node}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   05. Branding & Creative Design - Miniature Creative Artboard
   -------------------------------------------------------------------------- */
const PALETTES = [
  {
    name: "Coral",
    bg: "#ff806b",
    fg: "#141413",
    accent: "#b84b36",
    mood: "Warm & Approachable",
  },
  {
    name: "Charcoal",
    bg: "#141413",
    fg: "#f8f6f0",
    accent: "#ff806b",
    mood: "Confident & Modern",
  },
  {
    name: "Ivory",
    bg: "#f8f6f0",
    fg: "#141413",
    accent: "#b84b36",
    mood: "Calm & Editorial",
  },
  {
    name: "Terracotta",
    bg: "#b84b36",
    fg: "#faf8f3",
    accent: "#ff806b",
    mood: "Grounded & Distinctive",
  },
];

function BrandingStudioStage() {
  const [paletteIdx, setPaletteIdx] = useState(0);
  const active = PALETTES[paletteIdx];

  return (
    <div className="se-stage se-brand-stage">
      <div className="se-mini-pills" role="group" aria-label="Brand palette">
        {PALETTES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className={`se-swatch-chip${i === paletteIdx ? " is-active" : ""}`}
            aria-pressed={i === paletteIdx}
            onClick={() => setPaletteIdx(i)}
          >
            <span
              className="se-swatch-dot"
              style={{ background: item.bg }}
              aria-hidden="true"
            />
            {item.name}
          </button>
        ))}
      </div>

      <div className="se-artboard">
        {/* Typography specimen card */}
        <div
          className="se-poster-card se-type-card"
          style={{ background: active.bg, color: active.fg }}
        >
          <span className="se-card-micro">Typography &amp; Voice</span>
          <div className="se-type-pair">
            <span className="se-type-sans">Aa</span>
            <span className="se-type-serif">
              <em>Story</em>
            </span>
          </div>
          <span className="se-mood-label">{active.mood}</span>
        </div>

        {/* Logo construction grid card */}
        <div className="se-poster-card se-mark-card">
          <span className="se-card-micro">Identity Grid</span>
          <svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
            <rect
              x="10"
              y="8"
              width="100"
              height="74"
              stroke="rgba(23,23,23,0.14)"
              strokeDasharray="3 3"
            />
            <circle
              cx="60"
              cy="45"
              r="26"
              stroke="rgba(23,23,23,0.22)"
              strokeWidth="1.2"
            />
            <path
              d="M40 60 C52 57, 62 46, 72 32 M59 32 H73 V46"
              stroke={active.bg === "#f8f6f0" ? "#b84b36" : active.bg}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="se-card-caption">Logo &amp; visual system</span>
        </div>

        {/* Layered marketing poster preview */}
        <div className="se-poster-strip">
          <div className="se-mini-poster">
            <span
              className="se-poster-band"
              style={{ background: active.accent }}
              aria-hidden="true"
            />
            <div>
              <strong>Marketing Posters</strong>
              <span>Promotional &amp; ad creatives</span>
            </div>
          </div>
          <div className="se-mini-poster is-alt">
            <Sparkles size={14} aria-hidden="true" />
            <div>
              <strong>Brand Consistency</strong>
              <span>Unified visual language</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Main Studio Service Explorer Component
   -------------------------------------------------------------------------- */
type StudioServiceExplorerProps = {
  /** When embedded in the cinematic monitor portal, allow parent to manage focusability. */
  interactive?: boolean;
  /** Compact heading level when placed inside the hero vs standalone section. */
  headingAs?: "h2" | "p";
  onStepOut?: () => void;
};

export function StudioServiceExplorer({
  interactive = true,
  headingAs = "h2",
  onStepOut,
}: StudioServiceExplorerProps) {
  const [activeId, setActiveId] =
    useState<StudioServiceId>("meta-google-ads");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  const activeIndex = officialServices.findIndex((s) => s.id === activeId);
  const activeService = officialServices[activeIndex] ?? officialServices[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0.25, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
    return () => {
      tween.kill();
    };
  }, [activeId]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIdx = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (index + 1) % officialServices.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (index - 1 + officialServices.length) % officialServices.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = officialServices.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveId(officialServices[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const pane = paneRef.current;
    if (!pane) return;
    const rect = pane.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    pane.style.setProperty("--px", x.toFixed(3));
    pane.style.setProperty("--py", y.toFixed(3));
  };

  const handlePointerLeave = () => {
    const pane = paneRef.current;
    if (!pane) return;
    pane.style.setProperty("--px", "0");
    pane.style.setProperty("--py", "0");
  };

  const HeadingTag = headingAs;

  return (
    <div className="se-root">
      <div className="se-header">
        <div>
          <p className="eyebrow eyebrow-dark">
            Growfinity Studio <span />
          </p>
          <HeadingTag className="se-title">
            Inside the studio
          </HeadingTag>
          <p className="se-subtitle">
            Pick a service to see what we do and how it works.
          </p>
        </div>

        <div className="se-header-aside">
          <span className="se-counter" aria-hidden="true">
            {activeService.index} / 0{officialServices.length}
          </span>
          <a
            href="#services"
            className="se-jump-link"
            tabIndex={interactive ? 0 : -1}
            onClick={onStepOut}
          >
            Full Services <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Five Official Service Categories */}
      <div
        className="se-tablist"
        role="tablist"
        aria-label="Growfinity official services"
      >
        {officialServices.map((service, index) => {
          const selected = service.id === activeService.id;
          const Icon = SERVICE_ICONS[service.id];
          return (
            <button
              key={service.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`studio-tab-${service.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`studio-panel-${service.id}`}
              tabIndex={interactive ? (selected ? 0 : -1) : -1}
              className={`se-tab${selected ? " is-active" : ""}`}
              onClick={() => setActiveId(service.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
            >
              <Icon size={14} aria-hidden="true" />
              <span className="se-tab-label-full">{service.label}</span>
              <span className="se-tab-label-short">{service.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Creative Stage */}
      <div
        ref={stageRef}
        id={`studio-panel-${activeService.id}`}
        role="tabpanel"
        aria-labelledby={`studio-tab-${activeService.id}`}
        className="se-body"
      >
        <div className="se-copy-col">
          <span className="se-service-badge">
            <ActiveIcon size={13} aria-hidden="true" />
            {activeService.label}
          </span>
          <h3 className="se-service-heading">{activeService.heading}</h3>
          <p className="se-service-summary">{activeService.summary}</p>

          <ul className="se-highlights">
            {activeService.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="se-actions">
            <a
              href={activeService.servicesAnchor}
              className="se-primary-link"
              tabIndex={interactive ? 0 : -1}
            >
              Explore Details <ArrowDown size={14} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="text-link"
              tabIndex={interactive ? 0 : -1}
            >
              Let&apos;s Connect <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          ref={paneRef}
          className="se-visual-col"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {activeService.id === "meta-google-ads" && <AdsStudioStage />}
          {activeService.id === "youtube-linkedin-boosting" && (
            <BoostingStudioStage />
          )}
          {activeService.id === "website-design-development" && (
            <WebStudioStage />
          )}
          {activeService.id === "seo-digital-marketing" && <SeoStudioStage />}
          {activeService.id === "branding-creative-design" && (
            <BrandingStudioStage />
          )}
        </div>
      </div>
    </div>
  );
}
