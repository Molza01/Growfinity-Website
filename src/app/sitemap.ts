import { posts, published } from "@/content/posts";
import type { MetadataRoute } from "next";
import { publicOrigin } from "@/config/launch";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicOrigin) return [];
  return [
    { url: publicOrigin + "/" },
    { url: publicOrigin + "/blog" },
    ...posts.map(({slug}) => ({ url: publicOrigin + "/blog/" + slug, lastModified:published })),
  ];
}
