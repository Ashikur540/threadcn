import { readFileSync } from "node:fs"

import { catalog, components, groups } from "@/app/_site/catalog"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import { siteUrl } from "@/site"

test("every component in registry.json is in exactly one group on the site", () => {
  const grouped = Object.values(groups).flat() as string[]
  expect(new Set(grouped).size).toBe(grouped.length)
  expect([...grouped].sort()).toEqual(components.map((c) => c.name).sort())
})

test("the catalog lists every component once", () => {
  expect(catalog.flatMap((g) => g.items).length).toBe(components.length)
})

test("the sitemap lists the home page and every component page, and robots.txt points to it", () => {
  const urls = sitemap().map((e) => e.url)
  expect(urls).toContain(siteUrl)
  for (const c of components) expect(urls).toContain(`${siteUrl}/docs/components/${c.name}`)
  expect(new Set(urls).size).toBe(urls.length)
  expect(robots().sitemap).toBe(`${siteUrl}/sitemap.xml`)
})

test("the sitemap has every docs page the sidebar lists", async () => {
  const { pages } = await import("@/app/docs/_lib/registry")
  const urls = sitemap().map((e) => e.url)
  for (const p of pages) expect(urls).toContain(`${siteUrl}${p.href}`)
  expect(urls).toHaveLength(pages.length + 1)
})

// The README is written by hand. This fails when a component is added and the README is not updated.
test("the README lists every component and the right count", () => {
  const readme = readFileSync("README.md", "utf8")
  for (const c of components) expect(readme, c.name).toContain(`(https://threadcn.vercel.app/docs/components/${c.name})`)
  expect(readme).toContain(`badge/components-${components.length}-`)
  expect(readme).toContain(`a set of ${components.length} components`)
})
