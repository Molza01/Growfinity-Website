/**
 * Centralized visual asset registry for Growfinity Digital Solutions.
 *
 * Independent ImageKit CDN accounts/roots:
 * - Hero cinematic frames: https://ik.imagekit.io/jkfxqjyej/growfinity/hero-frames/
 * - Portfolio screenshots: https://ik.imagekit.io/azbs2rzjt/Projects/
 * - Service & brand imagery: https://ik.imagekit.io/azbs2rzjt/Images/
 */

export const SERVICE_IMAGES_CDN_BASE_URL =
  "https://ik.imagekit.io/azbs2rzjt/Images";

export type VisualAssetKey =
  | "youtubeLinkedInCombined"
  | "youtubeBoost"
  | "linkedinBoost"
  | "digitalMarketing";

export type VisualAssetUsage =
  | "service-card"
  | "living-canvas"
  | "service-page"
  | "hero-banner"
  | "hover-background"
  | "marketing-section";

export type VisualAsset = {
  key: VisualAssetKey;
  url: string;
  alt: string;
  label: string;
  intendedUsage: VisualAssetUsage[];
  /**
   * Default layout dimensions reserving stable aspect ratio to prevent CLS.
   * Update if exact pixel dimensions are later inspected from ImageKit metadata.
   */
  width: number;
  height: number;
  objectPosition?: string;
};

export const visualAssets: Record<VisualAssetKey, VisualAsset> = {
  youtubeLinkedInCombined: {
    key: "youtubeLinkedInCombined",
    url: `${SERVICE_IMAGES_CDN_BASE_URL}/yt-link-combine.webp`,
    label: "YouTube & LinkedIn Boosting",
    alt: "Growfinity Digital Solutions combined YouTube promotion and LinkedIn boosting creative visual",
    intendedUsage: ["service-card", "service-page", "hero-banner", "marketing-section"],
    width: 1600,
    height: 900,
    objectPosition: "center center",
  },
  youtubeBoost: {
    key: "youtubeBoost",
    url: `${SERVICE_IMAGES_CDN_BASE_URL}/yt-boost.webp`,
    label: "YouTube Boosting",
    alt: "YouTube content and channel promotion visual representing authentic video visibility and audience reach",
    intendedUsage: ["service-card", "living-canvas", "service-page", "hover-background"],
    width: 1600,
    height: 900,
    objectPosition: "center center",
  },
  linkedinBoost: {
    key: "linkedinBoost",
    url: `${SERVICE_IMAGES_CDN_BASE_URL}/Linkedin-boost.webp`,
    label: "LinkedIn Boosting",
    alt: "LinkedIn profile and business page boosting visual representing professional audience visibility",
    intendedUsage: ["service-card", "living-canvas", "service-page", "hover-background"],
    width: 1600,
    height: 900,
    objectPosition: "center center",
  },
  digitalMarketing: {
    key: "digitalMarketing",
    url: `${SERVICE_IMAGES_CDN_BASE_URL}/marketing-image.webp`,
    label: "Digital Marketing",
    alt: "Growfinity digital marketing strategy, audience research and connected channel growth visual",
    intendedUsage: [
      "service-card",
      "living-canvas",
      "service-page",
      "hero-banner",
      "marketing-section",
    ],
    width: 1600,
    height: 1000,
    objectPosition: "center center",
  },
};

export const visualAssetsList: VisualAsset[] = Object.values(visualAssets);
