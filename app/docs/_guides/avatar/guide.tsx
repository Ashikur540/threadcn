import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import AvatarWithBadge from "./badge"
import AvatarFallbackExample from "./fallback"
import AvatarGroupExample from "./group"
import AvatarWithImage from "./image"
import AvatarSizes from "./sizes"

export default {
  examples: [
    {
      slug: "image",
      title: "With a photo",
      description:
        "Put an `AvatarImage` and an `AvatarFallback` inside `Avatar`. Over a photo, the ring is a soft white thread. Here the photo is a small SVG drawn in the code; use your real photo URL.",
      Component: AvatarWithImage,
    },
    {
      slug: "fallback",
      title: "Initials when there is no photo",
      description:
        "If the photo fails to load, or there is no `AvatarImage` at all, the `AvatarFallback` shows instead: initials on cream canvas, with a brown thread ring.",
      Component: AvatarFallbackExample,
    },
    {
      slug: "sizes",
      title: "Sizes",
      description: "`sm`, `default` and `lg`. The initials get smaller or bigger with the circle.",
      Component: AvatarSizes,
    },
    {
      slug: "group",
      title: "A group",
      description:
        "Put avatars in an `AvatarGroup` and they overlap, each cut out from the fabric behind it. `AvatarGroupCount` at the end says how many more people there are.",
      Component: AvatarGroupExample,
    },
    {
      slug: "badge",
      title: "With a status dot",
      description:
        "`AvatarBadge` inside the `Avatar` adds a small gold dot, like for \"online\". It is only a color, so it holds a hidden word for screen readers.",
      Component: AvatarWithBadge,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="avatar">
          All other props come from Base UI Avatar
        </BaseUiLink>
        , like <C>src</C>, <C>alt</C> and <C>onLoadingStatusChange</C> on <C>AvatarImage</C>, and <C>delay</C> on <C>AvatarFallback</C> (wait a
        few milliseconds before showing the initials, so they don&apos;t flash while a fast photo loads).
      </p>
    ),
    rows: [
      {
        part: "Avatar",
        name: "size",
        type: '"default" | "sm" | "lg"',
        def: '"default"',
        what: "How big the circle is: sm is 32px, default 40px, lg 56px. The initials and the badge dot grow and shrink with it.",
      },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
    more: (
      <p>
        threadcn also adds three plain HTML parts. <C>AvatarBadge</C> is a small gold dot in the bottom right corner (put it inside{" "}
        <C>Avatar</C>). <C>AvatarGroup</C> lays avatars in a row that overlap, each with a ring in the fabric color so it looks cut out.{" "}
        <C>AvatarGroupCount</C> is the &quot;+3&quot; circle at the end. It is always 40px, the default size, so in a group of <C>sm</C> or{" "}
        <C>lg</C> avatars give it a matching size class, like <C>size-8</C> or <C>size-14</C>.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        Each avatar reads a few settings (CSS variables) for its stitched ring. Set them with a Tailwind class on <C>Avatar</C> and only that
        avatar changes. For example, <C>&lt;Avatar className=&quot;[--_thread:2px]&quot;&gt;</C> sews a thicker ring.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color of the ring. It is a soft white over a photo, and brown thread on the cream when there is no photo.", "[--_stitch:white]"],
      ["--_thread", "How thick the ring thread is. The default is 1.2px.", "[--_thread:2px]"],
      ["--_inset", "How far the ring sits inside the edge. The default is 3px.", "[--_inset:5px]"],
      ["--_radius", "The corner the ring follows. The default, 999px, keeps it a circle; leave it unless you also change the shape.", "[--_radius:12px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Alt text.</strong> <C>AvatarImage</C> is a real <C>&lt;img&gt;</C>. Set <C>alt</C> to the person&apos;s name. If the name is
      already written right next to the photo, <C>alt=&quot;&quot;</C> stops screen readers from saying it twice.
    </>,
    <>
      <strong>Fallback.</strong> Base UI shows <C>AvatarFallback</C> until the photo has loaded, and keeps it if the photo fails, so there is
      never an empty circle or a broken image icon. Screen readers read the fallback text as it is, so initials like &quot;MN&quot; are read
      as two letters.
    </>,
    <>
      <strong>Initials alone</strong> don&apos;t say who someone is. Write the name next to the avatar, or show it in a Tooltip as the home page
      does.
    </>,
    <>
      <strong>Badge and count.</strong> The badge dot is only a color, so put hidden words inside it, like{" "}
      <C>&lt;span className=&quot;sr-only&quot;&gt;Online&lt;/span&gt;</C>. The same works for the count: &quot;+3 more&quot; reads better
      than &quot;+3&quot;.
    </>,
    <><strong>The ring</strong> is hidden from screen readers. It is only a drawing.</>,
    <><strong>No motion.</strong> Avatar has no animation, so there is nothing to turn off for reduced motion.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitched ring is hidden, and each avatar and the count get a real
      1px border.
    </>,
  ],
} satisfies Guide
