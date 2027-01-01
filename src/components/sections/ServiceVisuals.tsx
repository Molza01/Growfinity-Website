"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Globe,
  MessageCircle,
  Monitor,
  Search,
  Smartphone,
} from "lucide-react";
import type { ServiceId } from "@/config/services";
import { visualAssets, type VisualAsset } from "@/data/visual-assets";

/* --------------------------------------------------------------------------
   Authentic Platform Brand Marks (YouTube & LinkedIn)
   -------------------------------------------------------------------------- */
function YouTubeLogo({ size = 18 }: { size?: number }) {
  const height = Math.round((size * 20) / 28);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 28 20"
      fill="none"
      aria-hidden="true"
      className="sv-brand-mark"
    >
      <path
        d="M27.42 3.12A3.51 3.51 0 0 0 24.95.63C22.77.04 14 .04 14 .04S5.23.04 3.05.63A3.51 3.51 0 0 0 .58 3.12C0 5.31 0 10 0 10s0 4.69.58 6.88a3.51 3.51 0 0 0 2.47 2.49C5.23 19.96 14 19.96 14 19.96s8.77 0 10.95-.59a3.51 3.51 0 0 0 2.47-2.49C28 14.69 28 10 28 10s0-4.69-.58-6.88Z"
        fill="#FF0000"
      />
      <path d="M11.2 14.28 18.48 10 11.2 5.72v8.56Z" fill="#FFFFFF" />
    </svg>
  );
}

function LinkedInLogo({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="sv-brand-mark"
    >
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        d="M7.25 9.5H4.5V19h2.75V9.5ZM5.88 5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM19.5 13.38c0-3.11-1.66-4.56-3.88-4.56-1.79 0-2.59.98-3.04 1.67V9.5H9.84c.04.88 0 9.5 0 9.5h2.74v-5.3c0-.29.02-.57.1-.77.23-.57.76-1.17 1.64-1.17 1.15 0 1.61.88 1.61 2.17V19h2.74v-5.62h.83Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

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
   03. YouTube & LinkedIn Boosting: Real ImageKit Media Showcase
   -------------------------------------------------------------------------- */
type BoostPlatform = "combined" | "youtube" | "linkedin";

type BoostPlatformOption = {
  id: BoostPlatform;
  label: string;
  asset: VisualAsset;
  kicker: string;
  headline: string;
  note: string;
  tags: string[];
};

const BOOST_PLATFORMS: BoostPlatformOption[] = [
  {
    id: "combined",
    label: "All Platforms",
    asset: visualAssets.youtubeLinkedInCombined,
    kicker: "Dual-Platform Reach",
    headline: "Authentic visibility across video and professional feeds.",
    note: "Pair YouTube content promotion with LinkedIn profile and business page boosting so your brand stays visible to both viewers and decision-makers.",
    tags: ["Authentic Audience Growth", "Brand Awareness"],
  },
  {
    id: "youtube",
    label: "YouTube",
    asset: visualAssets.youtubeBoost,
    kicker: "YouTube Promotion",
    headline: "Expand real reach for your videos and channel.",
    note: "Strategic YouTube content and channel promotion designed to help relevant audiences discover your story - without artificial engagement or shortcuts.",
    tags: ["Channel Promotion", "Video Visibility"],
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    asset: visualAssets.linkedinBoost,
    kicker: "LinkedIn Boosting",
    headline: "Strengthen profile and business page visibility.",
    note: "Targeted LinkedIn boosting that brings your insights, founder voice and company page updates in front of relevant professional audiences.",
    tags: ["Business Page Visibility", "Professional Targeting"],
  },
];

function YouTubeLinkedInVisual() {
  const [selected, setSelected] = useState<BoostPlatform>("combined");
  const [mountedIds, setMountedIds] = useState<BoostPlatform[]>(["combined"]);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<string, boolean>>({});

  const active =
    BOOST_PLATFORMS.find((item) => item.id === selected) ?? BOOST_PLATFORMS[0];

  const handleSelect = (id: BoostPlatform) => {
    setSelected(id);
    setMountedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="sv-visual sv-media-boost">
      {/* Platform selector with authentic brand marks */}
      <div
        className="sv-platform-selector"
        role="tablist"
        aria-label="YouTube and LinkedIn platform view"
      >
        {BOOST_PLATFORMS.map((option) => {
          const isActive = option.id === selected;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`sv-platform-btn${isActive ? " is-active" : ""}`}
              onClick={() => handleSelect(option.id)}
            >
              {option.id === "combined" && (
                <span className="sv-dual-marks" aria-hidden="true">
                  <YouTubeLogo size={16} />
                  <LinkedInLogo size={14} />
                </span>
              )}
              {option.id === "youtube" && <YouTubeLogo size={18} />}
              {option.id === "linkedin" && <LinkedInLogo size={16} />}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* Masked image reveal stage preserving original aspect ratio */}
      <div className="sv-media-frame-wrap">
        <div
          className="sv-media-stage"
          style={{
            aspectRatio: `${active.asset.width} / ${active.asset.height}`,
          }}
        >
          {BOOST_PLATFORMS.filter((option) =>
            mountedIds.includes(option.id)
          ).map((option) => {
            const isCurrent = option.id === selected;
            const isLoaded = Boolean(loadedMap[option.id]);
            const hasError = Boolean(errorMap[option.id]);

            return (
              <div
                key={option.id}
                className={`sv-media-slide${isCurrent ? " is-active" : ""}`}
                aria-hidden={!isCurrent}
              >
                {!isLoaded && !hasError && (
                  <div className="sv-media-skeleton" aria-hidden="true" />
                )}

                {hasError ? (
                  <div className="sv-media-error">
                    <strong>{option.asset.label} visual unavailable</strong>
                    <span>
                      The image could not be loaded from the CDN right now.
                    </span>
                  </div>
                ) : (
                  <Image
                    src={option.asset.url}
                    alt={option.asset.alt}
                    width={option.asset.width}
                    height={option.asset.height}
                    sizes="(max-width: 820px) 100vw, (max-width: 1080px) 92vw, 56vw"
                    loading="lazy"
                    decoding="async"
                    className={`sv-media-img${isLoaded ? " is-loaded" : ""}`}
                    style={{
                      objectPosition: option.asset.objectPosition ?? "center",
                    }}
                    onLoad={() =>
                      setLoadedMap((prev) =>
                        prev[option.id] ? prev : { ...prev, [option.id]: true }
                      )
                    }
                    onError={() =>
                      setErrorMap((prev) =>
                        prev[option.id] ? prev : { ...prev, [option.id]: true }
                      )
                    }
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Supporting content synced to selected platform */}
      <div className="sv-media-caption" aria-live="polite">
        <div className="sv-media-caption-head">
          <span className="sv-media-kicker">{active.kicker}</span>
          <div className="sv-media-tags">
            {active.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        <strong className="sv-media-title">{active.headline}</strong>
        <p className="sv-media-note">{active.note}</p>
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
   07. Digital Marketing: Sculptural Frosted-Glass Image Composition
   -------------------------------------------------------------------------- */
const DM_PILLARS = [
  {
    id: "audience",
    label: "Audience",
    title: "Audience & competitor research",
    note: "Understanding who you want to reach and how your market communicates.",
    shiftX: "0%",
    shiftY: "0%",
  },
  {
    id: "content",
    label: "Content",
    title: "Content optimisation",
    note: "Clear, helpful brand narratives across web, search and campaign touchpoints.",
    shiftX: "-2%",
    shiftY: "-1%",
  },
  {
    id: "strategy",
    label: "Strategy",
    title: "Connected channel direction",
    note: "Organic search, paid campaigns and creative assets aligned toward one goal.",
    shiftX: "2%",
    shiftY: "1%",
  },
];

function DigitalMarketingVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const current = DM_PILLARS[activeIdx];
  const asset = visualAssets.digitalMarketing;

  return (
    <div className="sv-dm-showcase">
      <div className="sv-dm-pills" role="group" aria-label="Marketing focus">
        {DM_PILLARS.map((ch, idx) => (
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

      <div className="sv-dm-editorial-stage">
        <div className="sv-dm-accent-plate" aria-hidden="true" />
        <div
          className="sv-dm-photo-mask"
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
        >
          {!loaded && !failed && (
            <div className="sv-media-skeleton" aria-hidden="true" />
          )}

          {failed ? (
            <div className="sv-media-error">
              <strong>Digital Marketing visual unavailable</strong>
              <span>
                The image could not be loaded from the CDN right now.
              </span>
            </div>
          ) : (
            <Image
              src={asset.url}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              sizes="(max-width: 820px) 100vw, 42vw"
              loading="lazy"
              decoding="async"
              className={`sv-dm-photo${loaded ? " is-loaded" : ""}`}
              style={{
                objectPosition: asset.objectPosition ?? "center",
                transform: `scale(1.04) translate(${current.shiftX}, ${current.shiftY})`,
              }}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
            />
          )}
        </div>

        {/* Sculpted frosted-glass caption tucked across the lower edge (never obscuring subject) */}
        <div className="sv-dm-glass-dock" aria-live="polite">
          <span className="sv-dm-dock-tag">{current.label}</span>
          <strong>{current.title}</strong>
          <p>{current.note}</p>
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
