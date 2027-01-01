import type { Metadata } from "next";
import { publicOrigin } from "./launch";
import { siteConfig } from "./site";

type PageMetadata = {
  path: `/${string}`;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  article?: { publishedTime: string; section: string };
};

export const organizationId = publicOrigin ? publicOrigin + "/#organization" : undefined;

export function pageMetadata({
  path,
  title,
  description,
  image = "/images/hero/frame-0000.webp",
  imageAlt = "Illustration of the Growfinity Digital Solutions studio",
  article,
}: PageMetadata): Metadata {
  const url = publicOrigin ? publicOrigin + path : undefined;
  const images = publicOrigin ? [{ url: publicOrigin + image, alt: imageAlt }] : undefined;

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      url,
      images,
      siteName: siteConfig.name,
      locale: "en_IN",
      ...(article ? { type: "article", publishedTime: article.publishedTime, section: article.section } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
