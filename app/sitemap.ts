import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"
import { projects } from "@/config/work"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, lastModified: siteConfig.updated },
    ...projects.map((p) => ({
      url: `${siteConfig.url}/work/${p.slug}`,
      lastModified: p.updated,
    })),
  ]
}
