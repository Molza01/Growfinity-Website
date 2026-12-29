import { BlogPreview } from "./blog/Blog";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { siteConfig } from "@/config/site";
import { publicOrigin } from "@/config/launch";
import { officialServices, servicesList } from "@/config/services";

export const metadata = {
  alternates: publicOrigin ? { canonical: publicOrigin + "/" } : undefined,
};

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: publicOrigin,
    logo: publicOrigin && publicOrigin + "/images/brand/growfinity-logo.png",
    location: { "@type": "City", name: "Pune" },
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    knowsAbout: [
      "Custom website development", "Business applications", "Enterprise applications", "E-commerce development",
      "Meta Ads Management",
      "Google Ads Management",
      "YouTube Boosting Services",
      "LinkedIn Boosting Services",
      "Website Design and Development",
      "SEO Services",
      "Digital Marketing Services",
      "Branding and Creative Design",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Growfinity Digital Solutions Services",
      itemListElement: [
        ...officialServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.label,
            description: service.summary,
            provider: {
              "@type": "Organization",
              name: siteConfig.name,
            },
          },
        })),
        ...servicesList
          .filter(
            (service) =>
              service.id === "meta-ads" ||
              service.id === "google-ads" ||
              service.id === "seo-optimisation" ||
              service.id === "digital-marketing"
          )
          .map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              provider: {
                "@type": "Organization",
                name: siteConfig.name,
              },
            },
          })),
      ],
    },
  };

  return (
    <>
      <Header />
      <main>
        <CinematicHero />
        <PortfolioSection />
        <BlogPreview />
        <ContactSection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
