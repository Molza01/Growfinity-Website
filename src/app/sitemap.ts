import { siteConfig } from "@/config/site";
import { posts, published } from "@/content/posts";
import type { MetadataRoute } from "next";
import { publicOrigin } from "@/config/launch";
import { servicePath } from "@/config/service-pages";
import { servicesList } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicOrigin) return [];
  return [
    ...siteConfig.navigation.map(({ href }) => ({ url: publicOrigin + href })),
    ...servicesList.map(({ id }) => ({ url: publicOrigin + servicePath(id) })),
    ...posts.map(({slug}) => ({ url: publicOrigin + "/blog/" + slug, lastModified:published })),
  ];
}
