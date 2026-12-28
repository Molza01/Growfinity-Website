import type { MetadataRoute } from "next";
import { publicOrigin } from "@/config/launch";

export default function robots(): MetadataRoute.Robots {
  if (!publicOrigin) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: publicOrigin + "/sitemap.xml",
  };
}
