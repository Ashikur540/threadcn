import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import HoverCardDelays from "./delays"
import HoverCardProfile from "./profile"

export default {
  examples: [
    {
      slug: "profile",
      title: "A link preview",
      description:
        "Rest the mouse on the link, or Tab to it, and a small profile card opens below. `HoverCardTrigger` draws a real link, so give it an `href`. Clicking it goes there as normal.",
      Component: HoverCardProfile,
    },
    {
      slug: "delays",
      title: "Open and close wait",
      description:
        "Set `delay` and `closeDelay` on `HoverCardTrigger`, in milliseconds. By default the card waits 600ms before it opens, so it does not pop up while the mouse just passes by, and 300ms before it closes, so you can move into it.",
      Component: HoverCardDelays,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here. Base UI calls this part Preview Card.{" "}
        <BaseUiLink name="preview-card">
          All other props come from Base UI Preview Card
        </BaseUiLink>
        , like <C>open</C>, <C>defaultOpen</C> and <C>onOpenChange</C> on <C>HoverCard</C>, and <C>href</C>, <C>delay</C> and{" "}
        <C>closeDelay</C> on <C>HoverCardTrigger</C>.
      </p>
    ),
    rows: [
      { part: "HoverCardContent", name: "side", type: '"top" | "right" | "bottom" | "left" | ...', def: '"bottom"', what: "Which side of the link the card opens on." },
      { part: "HoverCardContent", name: "sideOffset", type: "number", def: "6", what: "Gap in pixels between the link and the card." },
      { part: "HoverCardContent", name: "align", type: '"start" | "center" | "end"', def: '"center"', what: "How the card lines up with the link." },
      { part: "HoverCardContent", name: "alignOffset", type: "number", def: "4", what: "Moves the card along that line, in pixels." },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win. The width is w-64; change it with a class like w-80." },
    ],
    more: (
      <p>
        <C>delay</C> (default 600) and <C>closeDelay</C> (default 300) are Base UI&apos;s. threadcn does not change them.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        The card is the same pocket as Popover and reads the same settings (CSS variables). Set them with a Tailwind class on{" "}
        <C>HoverCardContent</C> and only that card changes.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color", "[--_stitch:white]"],
      ["--_thread", "How thick the thread is", "[--_thread:2px]"],
      ["--_inset", "How far the stitch sits inside the edge", "[--_inset:10px]"],
      ["--_radius", "How round the corners are. The stitch follows it.", "[--_radius:8px]"],
    ],
  },
  accessibility: [
    <>
      <strong>It is a link first.</strong> <C>HoverCardTrigger</C> draws a real <C>&lt;a&gt;</C>. Tab reaches it and Enter follows it, like
      any link. The card is only a preview of where the link goes.
    </>,
    <>
      <strong>Mouse and keyboard.</strong> The card opens when a mouse rests on the link, or when you Tab to it, after the same wait. Escape
      closes it.
    </>,
    <>
      <strong>Touch screens.</strong> A tap does not open the card. Hover only counts for a mouse, and focus only opens it when you reach the
      link with the keyboard. A tap just follows the link.
    </>,
    <>
      <strong>Screen readers</strong> hear the link, not the card. Base UI does not give the card a role or link it to the link. So keep
      anything people need, like a button, on the page the link opens, not only in the card.
    </>,
    <><strong>Reduced motion.</strong> If the visitor turns motion off in their system, the card appears and hides without fading or growing.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and the card gets a real 1px border in the
      system text color.
    </>,
  ],
} satisfies Guide
