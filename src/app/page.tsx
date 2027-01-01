import { BlogPreview } from "./blog/Blog";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { HomeOverview } from "./HomeOverview";
import { LegacyHomeLinks } from "@/components/layout/LegacyHomeLinks";
import { siteConfig } from "@/config/site";
import { publicOrigin } from "@/config/launch";
import { servicesList } from "@/config/services";
import { organizationId, pageMetadata } from "@/config/seo";
import { JsonLd } from "@/components/layout/JsonLd";

export const metadata = pageMetadata({
  path: "/",
  title: siteConfig.title,
  description: siteConfig.description,
});

export default function HomePage() {
  const organization = publicOrigin ? {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: publicOrigin,
    logo: publicOrigin + "/images/brand/growfinity-logo.png",
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneHref.replace("tel:", ""),
    sameAs: [siteConfig.contact.instagramHref],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Growfinity Digital Solutions services",
      itemListElement: servicesList.map(service => ({
        "@type": "Offer",
        itemOffered: { "@id": publicOrigin + "/services/" + service.slug + "#service" },
      })),
    },
  } : null;

  return (
    <>
      <LegacyHomeLinks />
      <Header />
      <main>
        <CinematicHero />
        <HomeOverview />
        <BlogPreview />
      </main>
      <Footer />
      {organization && <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          organization,
          { "@type": "WebSite", "@id": publicOrigin + "/#website", name: siteConfig.name, url: publicOrigin, publisher: { "@id": organizationId }, inLanguage: "en-IN" },
        ],
      }} />}
    </>
  );
}
