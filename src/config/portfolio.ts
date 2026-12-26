export type PortfolioChapter = {
  label: string;
  headline: string;
  detail: string;
  meta: string;
};

export type PortfolioScreenshot = {
  id: string;
  pageLabel: string;
  url: string;
  alt: string;
  description?: string;
  width: number;
  height: number;
  chromeUrl: string;
};

export type PortfolioLink = {
  label: string;
  href: string;
  kind: "live" | "repository";
};

export type PortfolioVisualTheme =
  | "dark-architectural"
  | "ivory-stone"
  | "campaign-illustrative";

export type PortfolioProject = {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: string;
  industry?: string;
  summary: string;
  scopeDetails: string;
  highlights: string[];
  visualTheme: PortfolioVisualTheme;
  /** Actual website screenshots served from the dedicated portfolio ImageKit CDN. */
  screenshots?: PortfolioScreenshot[];
  externalLink?: PortfolioLink;
  /** True when the showcase uses an illustrative concept preview instead of supplied client assets. */
  isIllustrative?: boolean;
  chapters: PortfolioChapter[];
};

export const PORTFOLIO_CDN_BASE_URL =
  "https://ik.imagekit.io/azbs2rzjt/Projects";

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "dattachhatra-commercial-tower",
    index: "01",
    slug: "dattachhatra-commercial-tower",
    title: "Dattachhatra Commercial Tower",
    category: "Website Design & Development",
    industry: "Commercial Real Estate",
    summary:
      "A commercial real estate web experience crafted around cinematic scrolling, architectural storytelling, interactive property exploration and responsive performance.",
    scopeDetails:
      "Designed to present commercial spaces with clarity and stature, pairing atmospheric scroll pacing with an intuitive Architecture showcase, responsive layouts across screen sizes and clean SEO-optimised page structure.",
    highlights: [
      "Cinematic scrolling experience",
      "Interactive property exploration",
      "Responsive design across devices",
      "SEO-friendly structure and optimisation",
    ],
    visualTheme: "dark-architectural",
    screenshots: [
      {
        id: "homepage",
        pageLabel: "Homepage",
        url: `${PORTFOLIO_CDN_BASE_URL}/data-home.webp`,
        alt: "Dattachhatra Commercial Tower website homepage preview featuring dark architectural hero storytelling",
        description:
          "Primary landing experience introducing the commercial tower with cinematic visual pacing.",
        width: 1901,
        height: 856,
        chromeUrl: "dattachhatra-tower / home",
      },
      {
        id: "architecture",
        pageLabel: "Architecture",
        url: `${PORTFOLIO_CDN_BASE_URL}/data-archi.webp`,
        alt: "Dattachhatra Commercial Tower architecture page preview displaying spatial and design details",
        description:
          "Dedicated architecture view highlighting structural design and commercial space exploration.",
        width: 1897,
        height: 870,
        chromeUrl: "dattachhatra-tower / architecture",
      },
    ],
    externalLink: {
      label: "View Source Repository",
      href: "https://github.com/Molza01/Dattachhatra-website",
      kind: "repository",
    },
    chapters: [
      {
        label: "01 Arrival",
        headline: "Architectural first impression",
        detail:
          "Wide-format spatial framing introduces the tower's presence before guiding visitors into key commercial specifications.",
        meta: "Desktop Storytelling",
      },
      {
        label: "02 Architecture",
        headline: "Interactive property exploration",
        detail:
          "Structured architectural storytelling lets prospective tenants explore commercial spaces effortlessly.",
        meta: "Spatial Navigation",
      },
    ],
  },
  {
    id: "sage-partners",
    index: "02",
    slug: "sage-partners",
    title: "Sage Partners",
    category: "Website Design & Development",
    industry: "Executive Search & Recruitment",
    summary:
      "A calm, corporate digital presence for an executive search and recruitment firm, balancing editorial clarity, responsive craft, confidential enquiry pathways and SEO optimisation.",
    scopeDetails:
      "Structured to convey institutional credibility and human judgement, organising leadership search positioning, company overview and confidential client and candidate enquiries with refined typographic hierarchy.",
    highlights: [
      "Professional corporate design",
      "Responsive experience across devices",
      "Confidential enquiry functionality",
      "SEO optimisation and clean architecture",
    ],
    visualTheme: "ivory-stone",
    screenshots: [
      {
        id: "homepage",
        pageLabel: "Homepage",
        url: `${PORTFOLIO_CDN_BASE_URL}/sage-partners-home.webp`,
        alt: "Sage Partners executive search website homepage preview with refined corporate design",
        description:
          "Homepage welcoming leadership hiring partners and senior executives with calm authority.",
        width: 1901,
        height: 867,
        chromeUrl: "sagepartners.in",
      },
      {
        id: "about",
        pageLabel: "About",
        url: `${PORTFOLIO_CDN_BASE_URL}/sage-partners-about.webp`,
        alt: "Sage Partners about page preview presenting executive search philosophy and firm background",
        description:
          "About page detailing firm perspective, advisory approach and executive search standards.",
        width: 1910,
        height: 838,
        chromeUrl: "sagepartners.in/about",
      },
    ],
    externalLink: {
      label: "Visit Website",
      href: "https://sagepartners.in",
      kind: "live",
    },
    chapters: [
      {
        label: "Homepage",
        headline: "Clarity & leadership trust",
        detail:
          "Editorial typography and restrained spacing convey institutional credibility for senior hiring partners.",
        meta: "Brand Presence",
      },
      {
        label: "About",
        headline: "Executive search philosophy",
        detail:
          "Structured firm narrative communicating discretion, judgement and advisory depth.",
        meta: "Firm Overview",
      },
    ],
  },
  {
    id: "softberry",
    index: "03",
    slug: "softberry",
    title: "Softberry",
    category: "Digital Marketing",
    summary:
      "A focused digital marketing engagement aligning brand communication, audience discovery and campaign consistency.",
    scopeDetails:
      "Built around practical audience understanding and consistent digital communication, strengthening how the brand presents itself online across selected marketing touchpoints.",
    highlights: [
      "Audience-aligned messaging",
      "Structured campaign planning",
      "Consistent visual identity",
    ],
    visualTheme: "campaign-illustrative",
    isIllustrative: true,
    chapters: [
      {
        label: "Discovery",
        headline: "Audience-first positioning",
        detail:
          "Messaging angles shaped around genuine customer interests rather than generic promotional noise.",
        meta: "Audience Strategy",
      },
      {
        label: "Creative",
        headline: "Cohesive campaign presentation",
        detail:
          "Unified visual tone across digital placements keeps the brand recognisable at every touchpoint.",
        meta: "Creative Direction",
      },
      {
        label: "Momentum",
        headline: "Ongoing campaign refinement",
        detail:
          "Continuous review of audience response informs clearer creative iterations over time.",
        meta: "Iterative Growth",
      },
    ],
  },
];
