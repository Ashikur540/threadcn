import type { ComponentType, ReactNode } from "react"

import type { PropRow, SettingRow } from "../_ui/guide-notes"

/**
 * One example on a component page, shown live with its exact source.
 * `slug` is the example's file name in the guide folder (without .tsx) and the id of its heading.
 */
export type Example = { slug: string; title: string; description: string; Component: ComponentType }

/** An extra part of the page with its own heading, like "Drawer or Sheet?". */
export type Section = { place: "before-props" | "after-props"; id: string; title: string; body: ReactNode }

/**
 * Everything written by hand for one component page. Every guide fills in this same
 * shape, and GuideNotes draws it, so the layout lives in one place.
 */
export type Guide = {
  examples: Example[]
  sections?: Section[]
  /** `intro` comes before the table, `more` after it. Leave out `rows` when threadcn adds no props. */
  props: { intro: ReactNode; rows?: PropRow[]; more?: ReactNode }
  settings?: { intro?: ReactNode; rows: SettingRow[] }
  /** One item per point. Each starts with a short bold lead, like <strong>Keyboard.</strong> */
  accessibility: ReactNode[]
}
