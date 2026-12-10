import type { MetadataRoute } from "next"

import { siteUrl } from "@/site"

import { components } from "./_site/catalog"

// Every public page: home, the two docs pages, and one page per component.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/docs", "/docs/components", ...components.map((c) => `/docs/components/${c.name}`)]
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
