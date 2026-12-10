import type { MetadataRoute } from "next"

import { siteUrl } from "@/site"

export default function robots(): MetadataRoute.Robots {
  // /preview is a test page for the components, not for search results.
  return { rules: { userAgent: "*", allow: "/", disallow: "/preview" }, sitemap: `${siteUrl}/sitemap.xml` }
}
