import { Fragment, type ReactNode } from "react"

import type { Guide, Section } from "../_guides/types"
import { C, ExternalLink, H2, H3, List, type TocItem } from "./page-shell"

/** One prop threadcn adds or changes. `part` names the sub-component, for components with several parts. */
export type PropRow = { part?: string; name: string; type: string; def: string; what: ReactNode }

/** One per-component setting (a `--_` CSS variable): name, what it changes, and an optional example class. */
export type SettingRow = [name: string, what: ReactNode, example?: string]

/**
 * The written part of every component page, drawn from its guide in one fixed order:
 * sections before Props, Props, sections after Props, Settings, Accessibility.
 * guideToc lists the same headings, so the "On this page" menu always matches the page.
 */
export function GuideNotes({ guide }: { guide: Guide }) {
  const { props, settings, accessibility } = guide
  return (
    <>
      <Sections guide={guide} place="before-props" />
      <H2 id="props">Props</H2>
      {props.intro}
      {props.rows && <PropsTable rows={props.rows} />}
      {props.more}
      <Sections guide={guide} place="after-props" />
      {settings && (
        <>
          <H3 id="settings">What each setting changes</H3>
          {settings.intro}
          <SettingsTable rows={settings.rows} />
        </>
      )}
      <H2 id="accessibility">Accessibility</H2>
      <List>
        {accessibility.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </List>
    </>
  )
}

/** The headings GuideNotes draws, for the "On this page" menu. */
export function guideToc(guide: Guide): TocItem[] {
  const at = (place: Section["place"]) => sectionsAt(guide, place).map(({ id, title }) => ({ id, title }))
  return [
    ...at("before-props"),
    { id: "props", title: "Props" },
    ...at("after-props"),
    ...(guide.settings ? [{ id: "settings", title: "Settings", depth: 2 as const }] : []),
    { id: "accessibility", title: "Accessibility" },
  ]
}

const sectionsAt = (guide: Guide, place: Section["place"]) => (guide.sections ?? []).filter((s) => s.place === place)

function Sections({ guide, place }: { guide: Guide; place: Section["place"] }) {
  return sectionsAt(guide, place).map(({ id, title, body }) => (
    <Fragment key={id}>
      <H2 id={id}>{title}</H2>
      {body}
    </Fragment>
  ))
}

const cell = "border-b border-dashed border-(--tx-field-border)/50 px-3 py-2.5 text-left align-top"
const mono = `${cell} font-mono text-[13px]`

/** A wide table that scrolls sideways on phones. It can take focus, so keyboard users can scroll it too. */
function Table({ label, head, children }: { label: string; head: string[]; children: ReactNode }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto focus-visible:outline-3 focus-visible:outline-(--tx-ring)">
      <table className="w-full min-w-[36rem] border-collapse text-[15px]">
        <thead>
          <tr className="font-(family-name:--tx-font-patch)">
            {head.map((h) => (
              <th key={h} className={cell}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

/** The Props table of a guide. The Part column shows only when a row names a part. */
function PropsTable({ rows }: { rows: PropRow[] }) {
  const parts = rows.some((r) => r.part)
  return (
    <Table label="Props" head={[...(parts ? ["Part"] : []), "Prop", "Type", "Default", "What it does"]}>
      {rows.map((p) => (
        <tr key={`${p.part ?? ""}-${p.name}`}>
          {parts && <td className={cell}>{p.part}</td>}
          <td className={cell}>
            <C>{p.name}</C>
          </td>
          <td className={mono}>{p.type}</td>
          <td className={mono}>{p.def}</td>
          <td className={`${cell} min-w-64`}>{p.what}</td>
        </tr>
      ))}
    </Table>
  )
}

/** The "What each setting changes" table. The Example column shows only when rows have one. */
function SettingsTable({ rows }: { rows: SettingRow[] }) {
  const examples = rows.some((r) => r[2])
  return (
    <Table label="Settings" head={["Setting", "What it changes", ...(examples ? ["Example class"] : [])]}>
      {rows.map(([name, what, example]) => (
        <tr key={name}>
          <td className={`${cell} whitespace-nowrap`}>
            <C>{name}</C>
          </td>
          <td className={cell}>{what}</td>
          {examples && <td className={`${mono} whitespace-nowrap`}>{example}</td>}
        </tr>
      ))}
    </Table>
  )
}

/** A link to a Base UI component page. `name` is the slug, like "switch" or "preview-card". */
export function BaseUiLink({ name, children }: { name: string; children: ReactNode }) {
  return <ExternalLink href={`https://base-ui.com/react/components/${name}`}>{children}</ExternalLink>
}
