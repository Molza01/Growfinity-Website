import type { ServiceId } from "./services";

type ServicePageContent = {
  title: string;
  headline: string;
  introduction: string;
  example: string;
  deliverables: [string, string][];
  startingPoint: string;
};

export const servicePages: Record<ServiceId, ServicePageContent> = {
  "meta-ads": {
    title: "Meta Ads Management",
    headline: "Meta Ads for sales and enquiries",
    introduction: "We build and manage paid campaigns for Facebook and Instagram. We choose the audience, creative and destination around the action you want, whether that’s a purchase, a form submission or a WhatsApp conversation.",
    example: "meta-campaign",
    deliverables: [
      ["Campaign setup", "Agree on a goal, check your tracking and choose placements based on where the customer is most likely to respond."],
      ["Creative testing", "Compare offers, images and short videos. Keep what attracts qualified enquiries or orders."],
      ["Reporting", "Review spend alongside lead quality and sales where you can share that data."],
    ],
    startingPoint: "Bring your offer, the areas you serve and an example of a good customer enquiry. If you have run ads before, show us what happened after people clicked.",
  },
  "google-ads": {
    title: "Google Ads Management",
    headline: "Google Ads for people already searching",
    introduction: "We build Google Search and Display campaigns around what customers are looking for and what your business can deliver. The search term, ad and landing page should answer the same question.",
    example: "google-campaign",
    deliverables: [
      ["Search and budget plan", "Group searches by intent and decide where your budget should go first."],
      ["Ads and landing pages", "Write copy around the offer, then send visitors to a page where they can call, book or buy."],
      ["Ongoing optimisation", "Review search terms, exclude irrelevant traffic and track the actions that matter to your business."],
    ],
    startingPoint: "Share your service area, the products or jobs you want to promote and any existing campaign data. We’ll use that to assess where to start.",
  },
  "youtube-linkedin-boosting": {
    title: "YouTube Ads & LinkedIn Boosting",
    headline: "YouTube and LinkedIn campaigns",
    introduction: "We use YouTube to put video in front of relevant viewers and LinkedIn to reach professionals. Each platform gets creative, targeting and a next step suited to its audience.",
    example: "service-youtube-linkedin-boosting",
    deliverables: [
      ["YouTube creative", "Compare opening shots and messages, then promote the video people are more likely to watch or act on."],
      ["LinkedIn promotion", "Choose the roles and industries to reach, and shape the post around a clear offer or question."],
      ["Results by platform", "Review views, site visits and relevant enquiries separately so you know what each channel contributed."],
    ],
    startingPoint: "Bring a short video or existing LinkedIn post and tell us who should see it. We can help decide which platform fits your goal.",
  },
  "website-design-development": {
    title: "Website Design & Development",
    headline: "Websites, stores and business applications",
    introduction: "We design and build websites that make it easy for visitors to find information, enquire, book or buy. We also build e-commerce stores and custom applications around the workflows your business needs.",
    example: "service-website-design-development",
    deliverables: [
      ["Page planning and design", "Define what visitors need to do and prototype the pages that lead them there."],
      ["Responsive development", "Build layouts and interactions for phones, tablets and desktops, with performance and search visibility in mind."],
      ["Launch checks", "Review key journeys such as enquiry forms and checkout before the site goes live."],
    ],
    startingPoint: "Share your current site if you have one and the main task you want customers or staff to complete. We’ll help define the first version around that.",
  },
  "branding-creative-design": {
    title: "Branding & Creative Design",
    headline: "Brand identities and campaign creative",
    introduction: "We create visual identities for businesses that need a consistent look across the places customers see them. The work can start with a new logo and type system or build on a brand you already use.",
    example: "service-branding-creative-design",
    deliverables: [
      ["Visual identity", "Define the logo, palette and typography, and document how to use them together."],
      ["Brand applications", "Show how the identity works on the materials you need, such as packaging, posters or web pages."],
      ["Campaign creative", "Apply the same identity to digital ads and promotional materials while adapting the message to the format."],
    ],
    startingPoint: "Show us what you use now and where the brand will appear first. That tells us which assets and formats to prioritise.",
  },
  "seo-optimisation": {
    title: "Search Engine Optimisation Services",
    headline: "SEO for the searches customers actually use",
    introduction: "We audit how search engines find your site and how well your pages answer customer questions. Then we improve the pages and search visibility that can bring relevant visitors to your business.",
    example: "service-seo-optimisation",
    deliverables: [
      ["Technical SEO", "Check crawling, indexing, internal links and mobile performance before changing page copy."],
      ["Search research and content", "Match important searches to suitable pages and improve their titles, headings and content."],
      ["Measurement", "Review impressions, search clicks and measurable enquiries so the next round of changes has a clear purpose."],
    ],
    startingPoint: "Share your site, the locations or products you want to be found for and any Search Console data you have.",
  },
  "digital-marketing": {
    title: "Digital Marketing Strategy",
    headline: "A marketing plan with a job for each channel",
    introduction: "We turn a business goal into a plan your team can act on. We research your audience and competitors, choose the offers and channels to test, and decide how to judge results before spending more.",
    example: "service-digital-marketing",
    deliverables: [
      ["Research and priorities", "Identify the questions buyers ask and where your current website or marketing leaves them unanswered."],
      ["Weekly implementation", "Assign each task an owner and agree on what you’ll review before a change goes live."],
      ["Fortnightly reporting", "Review activity, spend and results by channel. Where sales data is available, connect the work to return on investment."],
    ],
    startingPoint: "Tell us which outcome matters most, such as more bookings, better enquiries or more orders. We’ll use it to decide what to measure first.",
  },
};

export function servicePath(id: ServiceId) {
  return `/services/${id}` as const;
}
