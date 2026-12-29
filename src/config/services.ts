export type StudioServiceId =
  | "meta-google-ads"
  | "youtube-linkedin-boosting"
  | "website-design-development"
  | "seo-digital-marketing"
  | "branding-creative-design";

export type StudioService = {
  id: StudioServiceId;
  index: string;
  label: string;
  shortLabel: string;
  heading: string;
  summary: string;
  highlights: string[];
  /** Deliverables or platform placements that benefit from client confirmation before launch. */
  confirmationNote?: string;
  servicesAnchor: string;
};

export const officialServices: StudioService[] = [
  {
    id: "meta-google-ads",
    index: "01",
    label: "Meta & Google Ads",
    shortLabel: "Meta & Google Ads",
    heading: "Where do your customers look for you?",
    summary:
      "We research your buyers and competitors before planning campaigns on Google, Facebook and Instagram. We track which audiences bring in qualified enquiries.",
    highlights: [
      "Facebook & Instagram advertising",
      "WhatsApp-focused campaigns",
      "Google Search & Display ads",
      "Audience targeting & strategy",
      "Creative development",
      "Monitoring & optimisation",
    ],
    confirmationNote:
      "Confirm preferred campaign objectives, ad account setup and WhatsApp Business placement availability.",
    servicesAnchor: "#service-meta-ads",
  },
  {
    id: "youtube-linkedin-boosting",
    index: "02",
    label: "YouTube & LinkedIn Boosting",
    shortLabel: "YouTube & LinkedIn",
    heading: "Who would you like to reach?",
    summary:
      "We promote your YouTube videos to people interested in the topic and put your LinkedIn posts in front of the professionals you want to reach.",
    highlights: [
      "YouTube content & channel promotion",
      "Video visibility & audience reach",
      "LinkedIn profile & business page visibility",
      "Professional audience targeting",
      "Brand awareness & content promotion",
    ],
    confirmationNote:
      "Confirm target video/channel formats and LinkedIn profile or company page promotion scope.",
    servicesAnchor: "#service-youtube-linkedin-boosting",
  },
  {
    id: "website-design-development",
    index: "03",
    label: "Website Design & Development",
    shortLabel: "Web Design & Dev",
    heading: "Make it easy to get in touch.",
    summary:
      "We design and develop custom websites, enterprise applications, business apps and e-commerce stores for online orders, bookings and day-to-day operations.",
    highlights: [
      "Custom website design",
      "Responsive development",
      "UI/UX design",
      "Business & corporate websites",
      "Landing pages",
      "Performance & SEO-friendly build",
    ],
    servicesAnchor: "#service-website-design-development",
  },
  {
    id: "seo-digital-marketing",
    index: "04",
    label: "SEO & Digital Marketing",
    shortLabel: "SEO & Marketing",
    heading: "Help people find you on Google.",
    summary:
      "We look at what people search for, check how your site appears on Google and improve the pages that answer those searches.",
    highlights: [
      "On-page & technical SEO",
      "Keyword research",
      "Organic search visibility",
      "Digital marketing strategy",
      "Audience & competitor research",
      "Content optimisation",
    ],
    servicesAnchor: "#service-seo-optimisation",
  },
  {
    id: "branding-creative-design",
    index: "05",
    label: "Branding & Creative Design",
    shortLabel: "Branding & Design",
    heading: "Give your business a recognisable look.",
    summary:
      "We design logos, choose colours and type, and show how they work together on your website and in your ads.",
    highlights: [
      "Brand identity & strategy",
      "Logo & visual identity design",
      "Marketing posters",
      "Advertising creatives",
      "Promotional design materials",
      "Consistent brand communication",
    ],
    confirmationNote:
      "Confirm specific print or digital deliverable formats included per engagement.",
    servicesAnchor: "#service-branding-creative-design",
  },
];

export type ServiceId =
  | "meta-ads"
  | "google-ads"
  | "youtube-linkedin-boosting"
  | "website-design-development"
  | "branding-creative-design"
  | "seo-optimisation"
  | "digital-marketing";

export type ServiceItem = {
  id: ServiceId;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  groupLabel: string;
  description: string;
  focusAreas: string[];
  surfaceVariant:
    | "ivory-glass"
    | "charcoal-glass"
    | "sand-glass"
    | "blush-glass";
  wide?: boolean;
};

export const servicesList: ServiceItem[] = [
  {
    id: "meta-ads",
    number: "01",
    slug: "meta-ads",
    title: "Meta Ads",
    shortTitle: "Facebook, Instagram & WhatsApp",
    groupLabel: "Meta & Google Ads",
    description:
      "We test photos, headlines and offers on Facebook and Instagram, then see which ads lead to sales or WhatsApp enquiries.",
    focusAreas: [
      "Facebook & Instagram creative",
      "WhatsApp-focused campaigns",
      "Audience targeting & monitoring",
    ],
    surfaceVariant: "blush-glass",
  },
  {
    id: "google-ads",
    number: "02",
    slug: "google-ads",
    title: "Google Ads",
    shortTitle: "Search & Display Campaigns",
    groupLabel: "Meta & Google Ads",
    description:
      "We choose search terms that match what you sell and check which clicks lead to calls, bookings or orders.",
    focusAreas: [
      "Google Search & Display ads",
      "Intent-led keyword strategy",
      "Campaign monitoring & optimisation",
    ],
    surfaceVariant: "ivory-glass",
  },
  {
    id: "youtube-linkedin-boosting",
    number: "03",
    slug: "youtube-linkedin-boosting",
    title: "YouTube & LinkedIn Boosting",
    shortTitle: "Video Reach & Professional Visibility",
    groupLabel: "YouTube & LinkedIn Boosting",
    description:
      "We help your videos reach new viewers on YouTube and promote LinkedIn posts to people in the industries you work with.",
    focusAreas: [
      "YouTube content & channel promotion",
      "LinkedIn profile & business page visibility",
      "Professional audience targeting",
    ],
    surfaceVariant: "ivory-glass",
    wide: true,
  },
  {
    id: "website-design-development",
    number: "04",
    slug: "website-design-development",
    title: "Website Design & Development",
    shortTitle: "UI/UX & Responsive Engineering",
    groupLabel: "Website Design & Development",
    description:
      "We build landing pages and business websites that load quickly and make it easy to browse, call or book from a phone.",
    focusAreas: [
      "Custom UI/UX & responsive design",
      "Business websites & landing pages",
      "Performance & SEO-friendly build",
    ],
    surfaceVariant: "charcoal-glass",
  },
  {
    id: "branding-creative-design",
    number: "05",
    slug: "branding-creative-design",
    title: "Branding & Creative Design",
    shortTitle: "Identity, Posters & Creatives",
    groupLabel: "Branding & Creative Design",
    description:
      "We turn your logo, colours and type into a visual identity you can use on posters, in ads and across social media.",
    focusAreas: [
      "Brand identity & logo systems",
      "Marketing posters & ad creatives",
      "Promotional design materials",
    ],
    surfaceVariant: "sand-glass",
  },
  {
    id: "seo-optimisation",
    number: "06",
    slug: "seo-optimisation",
    title: "Search Engine Optimisation",
    shortTitle: "On-Page & Technical Search",
    groupLabel: "SEO & Digital Marketing",
    description:
      "We check which pages Google can find, fix technical issues and rewrite titles and page copy around the questions your customers ask.",
    focusAreas: [
      "On-page & technical SEO",
      "Keyword research & structure",
      "Organic search visibility",
    ],
    surfaceVariant: "ivory-glass",
  },
  {
    id: "digital-marketing",
    number: "07",
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Strategy & Audience Research",
    groupLabel: "SEO & Digital Marketing",
    description:
      "We research your market, build a growth plan and carry it out each week. Every two weeks we report on visibility, spending and customer enquiries.",
    focusAreas: [
      "Digital marketing strategy",
      "Audience & competitor research",
      "Content optimisation",
    ],
    surfaceVariant: "blush-glass",
  },
];

/** Concise footer links matching the five official service offerings. */
export const footerServiceLinks = officialServices.map((service) => ({
  id: service.id,
  label: service.label,
  href: `/${service.servicesAnchor}`,
}));
