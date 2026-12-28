export type PortfolioScreenshot = {
  id: string;
  pageLabel: string;
  url: string;
  alt: string;
  description: string;
  width: number;
  height: number;
  chromeUrl: string;
};

export type PortfolioVisualTheme =
  | "dark-architectural"
  | "ivory-stone";

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  industry: string;
  summary: string;
  scopeDetails: string;
  visualTheme: PortfolioVisualTheme;
  /** Actual website screenshots served from the dedicated portfolio ImageKit CDN. */
  screenshots: PortfolioScreenshot[];
};

export const PORTFOLIO_CDN_BASE_URL =
  "https://ik.imagekit.io/azbs2rzjt/Projects";

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "dattachhatra-commercial-tower",
    slug: "dattachhatra-commercial-tower",
    title: "Dattachhatra Commercial Tower",
    category: "Website Design & Development",
    industry: "Commercial Real Estate",
    summary:
      "How do you give a prospective tenant a feel for a building before the first visit?",
    scopeDetails:
      "We designed the site as a walk through the tower. Visitors start outside, explore the architecture and move into the details of the commercial spaces. We developed responsive layouts so visitors can explore the tower on phones, tablets and desktops.",
    visualTheme: "dark-architectural",
    screenshots: [
      {
        id: "homepage",
        pageLabel: "Homepage",
        url: `${PORTFOLIO_CDN_BASE_URL}/data-home.webp`,
        alt: "Dattachhatra Commercial Tower website homepage preview featuring dark architectural hero storytelling",
        description:
          "The opening shot gives visitors a sense of the tower’s scale.",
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
          "The architecture page brings individual spaces into focus.",
        width: 1897,
        height: 870,
        chromeUrl: "dattachhatra-tower / architecture",
      },
    ],
  },
  {
    id: "sage-partners",
    slug: "sage-partners",
    title: "Sage Partners",
    category: "Website Design & Development",
    industry: "Executive Search & Recruitment",
    summary:
      "How do you invite a conversation about a leadership role when discretion comes first?",
    scopeDetails:
      "We gave hiring teams and candidates a clear introduction to the firm, space to read about its approach and a private way to get in touch. We developed responsive pages that keep the text readable and the enquiry form easy to use on any screen.",
    visualTheme: "ivory-stone",
    screenshots: [
      {
        id: "homepage",
        pageLabel: "Homepage",
        url: `${PORTFOLIO_CDN_BASE_URL}/sage-partners-home.webp`,
        alt: "Sage Partners executive search website homepage preview with refined corporate design",
        description:
          "The homepage introduces the firm to hiring teams and candidates.",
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
          "The About page explains how Sage approaches a leadership search.",
        width: 1910,
        height: 838,
        chromeUrl: "sagepartners.in/about",
      },
    ],
  },
];
