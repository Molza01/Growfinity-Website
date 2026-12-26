import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { siteConfig } from "@/config/site";
import { officialServices, servicesList } from "@/config/services";

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    knowsAbout: [
      "Meta Ads Management",
      "Google Ads Management",
      "YouTube Promotion Services",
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
        <ContactSection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
    </>
  );
}
