import type { MetadataRoute } from "next";
import { publicOrigin } from "@/config/launch";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicOrigin ? [{ url: publicOrigin + "/" }] : [];
}
