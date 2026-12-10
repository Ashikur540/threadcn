import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import PopoverBasic from "./basic"
import PopoverForm from "./form"
import PopoverSides from "./sides"

export default {
  examples: [
    {
      slug: "basic",
      title: "Title and text",
      description:
        "Click the button to open the pocket, click outside or press Escape to close it. `PopoverTitle` and `PopoverDescription` also give the pocket its name for screen readers.",
      Component: PopoverBasic,
    },
    {
      slug: "form",
      title: "A small form inside",
      description:
        "A popover can hold fields. When it opens, focus moves to the first field, so people can type right away. Here the button text follows what you type.",
      Component: PopoverForm,
    },
    {
      slug: "sides",
      title: "Sides",
      description:
        "Set `side` on `PopoverContent` to `top`, `right`, `bottom` (the default) or `left`. If there is no room on that side, as on a phone, it moves to a side that fits.",
      Component: PopoverSides,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="popover">
          All other props come from Base UI Popover
        </BaseUiLink>
        , like <C>open</C>, <C>defaultOpen</C>, <C>onOpenChange</C> and <C>modal</C> on <C>Popover</C>, <C>openOnHover</C> on{" "}
        <C>PopoverTrigger</C>, and <C>initialFocus</C> and <C>finalFocus</C> on <C>PopoverContent</C>.
      </p>
    ),
    rows: [
      { part: "PopoverContent", name: "side", type: '"top" | "right" | "bottom" | "left" | ...', def: '"bottom"', what: "Which side of the button the pocket opens on." },
      { part: "PopoverContent", name: "sideOffset", type: "number", def: "6", what: "Gap in pixels between the button and the pocket." },
      { part: "PopoverContent", name: "align", type: '"start" | "center" | "end"', def: '"center"', what: "How the pocket lines up with the button." },
      { part: "PopoverContent", name: "alignOffset", type: "number", def: "0", what: "Moves the pocket along that line, in pixels." },
      { part: "PopoverHeader", name: "(part)", type: "div", def: "none", what: "Same as shadcn/ui. A plain div that stacks the title and the text with a small gap." },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win. The width is w-72; change it with a class like w-80." },
    ],
    more: (
      <p>
        <C>PopoverContent</C> passes only these four placement props to Base UI&apos;s positioner (the part that places the pocket). Others, like{" "}
        <C>collisionPadding</C>, are not passed on. To use them, edit <C>popover.tsx</C>.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        The pocket reads a few settings (CSS variables). Set them with a Tailwind class on <C>PopoverContent</C> and only that pocket changes. For
        example, <C>&lt;PopoverContent className=&quot;[--_stitch:white]&quot;&gt;</C> sews it with white thread. The same settings work on Hover Card,
        Dropdown Menu and Context Menu, since they share one pocket style.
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
      <strong>Keyboard.</strong> The trigger is a real <C>&lt;button&gt;</C>. Tab moves to it, and Enter or Space opens the pocket. Escape
      closes it. A click outside closes it too.
    </>,
    <>
      <strong>Focus.</strong> When it opens, focus moves to the first thing you can Tab to inside, like the field in the form example. If it
      was opened by touch, focus goes to the pocket itself, so the phone keyboard does not pop up. When it closes, focus goes back to the
      button.
    </>,
    <>
      <strong>Screen readers</strong> hear the button say it opens a dialog, and whether it is open (Base UI sets <C>aria-haspopup</C> and{" "}
      <C>aria-expanded</C>). The pocket is a <C>dialog</C>, named by <C>PopoverTitle</C> and described by <C>PopoverDescription</C>. The
      stitch is hidden from them.
    </>,
    <>
      <strong>Not modal by default.</strong> People can still scroll and click the rest of the page while it is open. Set <C>modal</C> on{" "}
      <C>Popover</C> to change that. Base UI explains the options.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the pocket appears and hides without fading or
      growing.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and the pocket gets a real 1px border in the
      system text color.
    </>,
  ],
} satisfies Guide
