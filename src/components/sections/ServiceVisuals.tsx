"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Globe,
  MessageCircle,
  Monitor,
  Play,
  Search,
  Smartphone,
} from "lucide-react";
import type { ServiceId } from "@/config/services";

/* --------------------------------------------------------------------------
   01. Meta Ads: Layered Facebook, Instagram & WhatsApp Creative Stack
   -------------------------------------------------------------------------- */
const META_PLACEMENTS = [
  {
    id: "instagram",
    label: "Instagram",
    placement: "Instagram Feed Creative",
    headline: "Built for people who value clarity.",
    body: "Visual storytelling tailored for mobile attention, paired with a clear next step.",
    cta: "Learn More",
  },
  {
    id: "facebook",
    label: "Facebook",
    placement: "Facebook Discovery Card",
    headline: "Strategy and craft under one roof.",
    body: "Thoughtfully paced audience creative designed to introduce your business with confidence.",
    cta: "Explore Work",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    placement: "WhatsApp-Focused Campaign",
    headline: "Start a direct conversation.",
    body: "Connect interested visitors directly to a responsive WhatsApp conversation where applicable.",
    cta: "Message Us",
  },
];

function MetaAdsVisual() {
  const [idx, setIdx] = useState(0);
  const current = META_PLACEMENTS[idx];

  return (
    <div className="sv-visual sv-meta">
      <div className="sv-meta-tabs" role="group" aria-label="Meta placements">
        {META_PLACEMENTS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`sv-pill${i === idx ? " is-active" : ""}`}
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="sv-meta-stack">
        <div className="sv-meta-backcard" aria-hidden="true" />
        <div className="sv-meta-frontcard">
          <div className="sv-meta-header">
            <span className="sv-meta-avatar" aria-hidden="true">
              G
            </span>
            <div>
              <strong>{current.placement}</strong>
              <span>Sponsored Placement Preview</span>
            </div>
          </div>
          <div className="sv-meta-artwork">
            <span className="sv-meta-wave" aria-hidden="true" />
            <p className="sv-meta-art-title">{current.headline}</p>
          </div>
          <p className="sv-meta-copy">{current.body}</p>
          <div className="sv-meta-footer">
            <span className="sv-meta-cta-pill">
              {current.id === "whatsapp" && (
                <MessageCircle size={12} aria-hidden="true" />
              )}
              {current.cta}
            </span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   02. Google Ads: Search & Display Campaign Alignment Visual
   -------------------------------------------------------------------------- */
const GOOGLE_INTENTS = [
  {
    id: "search",
    label: "Search Ads",
    keyword: "website design and development company",
    adHeadline: "Custom Websites Built to Grow With You | Growfinity",
    adCopy:
      "Responsive web design and UI/UX engineering focused on clarity, speed and enquiries.",
    landingNote: "Aligned search intent, copy & landing experience",
  },
  {
    id: "display",
    label: "Display Ads",
    keyword: "audience interest & remarketing reach",
    adHeadline: "Stay Visible Where Your Audience Browses",
    adCopy:
      "Consistent visual display placements that keep your brand top-of-mind across relevant sites.",
    landingNote: "Paired with ongoing monitoring & optimisation",
  },
  {
    id: "campaign",
    label: "Strategy",
    keyword: "google ads management services",
    adHeadline: "Intent-Focused Google Ads Management | Growfinity",
    adCopy:
      "Disciplined keyword structuring and campaign refinement for relevant buyer discovery.",
    landingNote: "Clear campaign structure without wasted clicks",
  },
];

function GoogleAdsVisual() {
  const [idx, setIdx] = useState(0);
  const current = GOOGLE_INTENTS[idx];

  return (
    <div className="sv-visual sv-gads">
      <div className="sv-gads-tabs" role="group" aria-label="Google Ads formats">
        {GOOGLE_INTENTS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`sv-pill${i === idx ? " is-active" : ""}`}
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="sv-gads-card">
        <div className="sv-gads-query">
          <Search size={13} aria-hidden="true" />
          <span>{current.keyword}</span>
        </div>
        <div className="sv-gads-ad">
          <span className="sv-gads-sponsored">
            {current.id === "display" ? "Display Placement" : "Sponsored"}
          </span>
          <strong>{current.adHeadline}</strong>
          <p>{current.adCopy}</p>
        </div>
        <div className="sv-gads-connector">
          <span className="sv-gads-line" aria-hidden="true" />
          <span>{current.landingNote}</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   03. YouTube & LinkedIn Boosting: Wide Dual-Platform Interactive Showcase
   -------------------------------------------------------------------------- */
function YouTubeLinkedInVisual() {
  const [activePlatform, setActivePlatform] = useState<"youtube" | "linkedin">(
    "youtube"
  );

  return (
    <div className="sv-visual sv-boost">
      <div
        className="sv-boost-tabs"
        role="group"
        aria-label="Boosting platform preview"
      >
        <button
          type="button"
          className={`sv-pill${activePlatform === "youtube" ? " is-active" : ""}`}
          aria-pressed={activePlatform === "youtube"}
          onClick={() => setActivePlatform("youtube")}
        >
          YouTube Content &amp; Channel
        </button>
        <button
          type="button"
          className={`sv-pill${activePlatform === "linkedin" ? " is-active" : ""}`}
          aria-pressed={activePlatform === "linkedin"}
          onClick={() => setActivePlatform("linkedin")}
        >
          LinkedIn Profile &amp; Business Page
        </button>
      </div>

      <div className="sv-boost-grid">
        {/* YouTube Panel */}
        <div
          className={`sv-boost-panel sv-yt-panel${activePlatform === "youtube" ? " is-highlighted" : ""}`}
          onClick={() => setActivePlatform("youtube")}
        >
          <div className="sv-yt-screen">
            <span className="sv-yt-screen-wave" aria-hidden="true" />
            <span className="sv-yt-chip">YouTube Promotion</span>
            <span className="sv-yt-play-btn" aria-hidden="true">
              <Play size={16} fill="currentColor" />
            </span>
            <div className="sv-yt-bar" aria-hidden="true">
              <span />
            </div>
          </div>
          <div className="sv-boost-copy">
            <strong>Video Visibility &amp; Audience Reach</strong>
            <span>
              Put your videos and channel in front of relevant viewers through
              authentic promotion.
            </span>
          </div>
        </div>

        {/* LinkedIn Panel */}
        <div
          className={`sv-boost-panel sv-li-panel${activePlatform === "linkedin" ? " is-highlighted" : ""}`}
          onClick={() => setActivePlatform("linkedin")}
        >
          <div className="sv-li-top">
            <span className="sv-li-badge" aria-hidden="true">
              in
            </span>
            <div>
              <strong>LinkedIn Boosting</strong>
              <span>Professional Audience Targeting</span>
            </div>
          </div>
          <p className="sv-li-excerpt">
            Amplify founder profiles, business page updates and thought
            leadership so the right industry decision-makers notice your brand.
          </p>
          <div className="sv-li-footer">
            <span>Brand Awareness</span>
            <span>Authentic Growth</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   04. Website Design & Development: Layered Browser + Mobile Composer
   -------------------------------------------------------------------------- */
function WebsiteDevVisual() {
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="sv-visual sv-web">
      <div className="sv-web-controls" role="group" aria-label="Device preview">
        <button
          type="button"
          className={`sv-dark-pill${mode === "desktop" ? " is-active" : ""}`}
          aria-pressed={mode === "desktop"}
          onClick={() => setMode("desktop")}
        >
          <Monitor size={13} aria-hidden="true" /> Desktop
        </button>
        <button
          type="button"
          className={`sv-dark-pill${mode === "mobile" ? " is-active" : ""}`}
          aria-pressed={mode === "mobile"}
          onClick={() => setMode("mobile")}
        >
          <Smartphone size={13} aria-hidden="true" /> Mobile
        </button>
      </div>

      <div className={`sv-device-stage is-${mode}`}>
        <div className="sv-browser-frame">
          <div className="sv-browser-bar">
            <span className="sv-browser-url">
              <Globe size={11} aria-hidden="true" /> growfinity.studio
            </span>
            <span className="sv-browser-tag">SEO-Ready</span>
          </div>
          <div className="sv-browser-body">
            <div className="sv-ui-col">
              <span className="sv-ui-kicker" />
              <span className="sv-ui-h1" />
              <span className="sv-ui-h1 short" />
              <span className="sv-ui-cta">Explore</span>
            </div>
            <div className="sv-ui-card">
              <span className="sv-ui-wave" />
            </div>
          </div>
        </div>

        <div className="sv-phone-frame">
          <div className="sv-phone-notch" />
          <div className="sv-phone-block" />
          <div className="sv-phone-lines">
            <span />
            <span />
          </div>
          <div className="sv-phone-accent" />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   05. Branding & Creative Design: Miniature Brand Workspace
   -------------------------------------------------------------------------- */
const BRAND_SWATCHES = [
  { name: "Warm Coral", bg: "#ff806b", fg: "#171717", note: "Accent energy" },
  {
    name: "Studio Ink",
    bg: "#171717",
    fg: "#f8f6f0",
    note: "Primary authority",
  },
  {
    name: "Warm Ivory",
    bg: "#f8f6f0",
    fg: "#171717",
    note: "Calm breathing room",
  },
  { name: "Terracotta", bg: "#b9503b", fg: "#fff", note: "Editorial depth" },
];

function BrandingVisual() {
  const [swatchIdx, setSwatchIdx] = useState(0);
  const swatch = BRAND_SWATCHES[swatchIdx];

  return (
    <div className="sv-visual sv-brand">
      <div className="sv-brand-specimen">
        <div
          className="sv-brand-tile"
          style={{ background: swatch.bg, color: swatch.fg }}
        >
          <span className="sv-brand-aa">Aa</span>
          <span className="sv-brand-serif">
            <em>Grow</em>
          </span>
        </div>

        <div className="sv-brand-geometry">
          <svg viewBox="0 0 110 88" fill="none" aria-hidden="true">
            <rect
              x="6"
              y="6"
              width="98"
              height="76"
              stroke="rgba(23,23,23,0.16)"
              strokeDasharray="3 3"
            />
            <circle
              cx="55"
              cy="44"
              r="26"
              stroke="rgba(23,23,23,0.22)"
              strokeWidth="1.5"
            />
            <path
              d="M36 58 C48 56, 58 46, 67 33 M54 33 H68 V47"
              stroke={swatch.bg === "#f8f6f0" ? "#b9503b" : swatch.bg}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="sv-brand-note">
            {swatch.name} - {swatch.note}
          </span>
        </div>
      </div>

      <div
        className="sv-swatch-row"
        role="group"
        aria-label="Brand colour palette swatches"
      >
        {BRAND_SWATCHES.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            className={`sv-swatch-btn${idx === swatchIdx ? " is-active" : ""}`}
            aria-label={`Select ${item.name} swatch`}
            aria-pressed={idx === swatchIdx}
            onClick={() => setSwatchIdx(idx)}
          >
            <span
              className="sv-swatch-dot"
              style={{ background: item.bg }}
            />
            <span>{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   06. SEO Optimisation: Interactive Search Discovery Visual
   -------------------------------------------------------------------------- */
const SEO_QUERIES = [
  {
    query: "SEO services",
    title: "Technical & On-Page SEO Services | Growfinity",
    breadcrumb: "growfinity > services > seo-optimisation",
    snippet:
      "Structured content architecture, keyword research and crawlable semantic markup built for organic search visibility.",
    signals: ["On-Page SEO", "Technical SEO", "Keyword Research"],
  },
  {
    query: "website design and development",
    title: "Responsive Website Design & Development | Growfinity",
    breadcrumb: "growfinity > services > website-design-development",
    snippet:
      "Performance-focused websites built for accessibility, clean technical structure and lasting brand craft.",
    signals: ["Core Web Vitals", "Semantic DOM", "Clean Canonicals"],
  },
  {
    query: "YouTube & LinkedIn boosting",
    title: "YouTube Promotion & LinkedIn Boosting | Growfinity",
    breadcrumb: "growfinity > services > youtube-linkedin-boosting",
    snippet:
      "Authentic video visibility and professional audience reach for channels, profiles and business pages.",
    signals: ["Structured Data", "Clear Hierarchy", "Content Discovery"],
  },
];

function SeoVisual() {
  const [queryIdx, setQueryIdx] = useState(0);
  const current = SEO_QUERIES[queryIdx];

  return (
    <div className="sv-visual sv-seo">
      <div className="sv-seo-queries" role="group" aria-label="Search queries">
        {SEO_QUERIES.map((item, idx) => (
          <button
            key={item.query}
            type="button"
            className={`sv-pill${idx === queryIdx ? " is-active" : ""}`}
            aria-pressed={idx === queryIdx}
            onClick={() => setQueryIdx(idx)}
          >
            {item.query}
          </button>
        ))}
      </div>

      <div className="sv-seo-bar">
        <Search size={14} aria-hidden="true" />
        <span className="sv-seo-query-text">{current.query}</span>
        <span className="sv-seo-badge">Structured Preview</span>
      </div>

      <div className="sv-seo-result">
        <span className="sv-seo-crumb">{current.breadcrumb}</span>
        <strong className="sv-seo-title">{current.title}</strong>
        <p className="sv-seo-snippet">{current.snippet}</p>
        <div className="sv-seo-signals">
          {current.signals.map((sig) => (
            <span key={sig}>{sig}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   07. Digital Marketing: Interactive Strategy & Channel Flow Canvas
   -------------------------------------------------------------------------- */
const DM_CHANNELS = [
  {
    id: "audience",
    label: "Audience",
    title: "Audience & competitor research",
    note: "Understanding who you want to reach and how your market communicates.",
    curvePath: "M12 106 C76 98, 126 74, 190 66 C250 58, 294 34, 348 20",
    dotX: 190,
    dotY: 66,
  },
  {
    id: "content",
    label: "Content",
    title: "Content optimisation",
    note: "Shaping clear, helpful messaging across web, search and campaign touchpoints.",
    curvePath: "M12 108 C86 90, 146 84, 210 58 C264 38, 308 26, 348 16",
    dotX: 210,
    dotY: 58,
  },
  {
    id: "strategy",
    label: "Strategy",
    title: "Coordinated channel direction",
    note: "Organic search, paid campaigns and creative assets aligned toward one goal.",
    curvePath: "M12 110 C92 102, 162 66, 232 48 C282 35, 316 20, 348 12",
    dotX: 232,
    dotY: 48,
  },
];

function DigitalMarketingVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DM_CHANNELS[activeIdx];

  return (
    <div className="sv-visual sv-dm">
      <div className="sv-dm-pills" role="group" aria-label="Marketing focus">
        {DM_CHANNELS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={`sv-pill${idx === activeIdx ? " is-active" : ""}`}
            aria-pressed={idx === activeIdx}
            onClick={() => setActiveIdx(idx)}
          >
            {ch.label}
          </button>
        ))}
      </div>

      <div className="sv-dm-canvas">
        <svg
          className="sv-dm-svg"
          viewBox="0 0 360 124"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 96 H348 M12 64 H348 M12 32 H348"
            stroke="rgba(23,23,23,0.08)"
            strokeWidth="1"
          />
          <path
            d="M12 112 C95 104, 170 78, 348 34"
            stroke="rgba(23,23,23,0.16)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d={current.curvePath}
            stroke="#d95f43"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="sv-dm-active-path"
          />
          <circle
            cx={current.dotX}
            cy={current.dotY}
            r="10"
            fill="rgba(255,128,107,0.22)"
          />
          <circle cx={current.dotX} cy={current.dotY} r="4.5" fill="#171717" />
          <circle cx="348" cy="16" r="4" fill="#d95f43" />
        </svg>

        <div className="sv-dm-caption">
          <div>
            <strong>{current.title}</strong>
            <span>{current.note}</span>
          </div>
          <span className="sv-illustrative-tag">Illustrative strategy flow</span>
        </div>
      </div>
    </div>
  );
}

export function ServiceVisual({ serviceId }: { serviceId: ServiceId }) {
  switch (serviceId) {
    case "meta-ads":
      return <MetaAdsVisual />;
    case "google-ads":
      return <GoogleAdsVisual />;
    case "youtube-linkedin-boosting":
      return <YouTubeLinkedInVisual />;
    case "website-design-development":
      return <WebsiteDevVisual />;
    case "branding-creative-design":
      return <BrandingVisual />;
    case "seo-optimisation":
      return <SeoVisual />;
    case "digital-marketing":
      return <DigitalMarketingVisual />;
  }
}
