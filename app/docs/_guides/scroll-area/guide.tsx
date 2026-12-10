import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import ScrollAreaBoth from "./both"
import ScrollAreaHorizontal from "./horizontal"
import ScrollAreaVertical from "./vertical"

export default {
  examples: [
    {
      slug: "vertical",
      title: "Up and down",
      description:
        "Give the `ScrollArea` a height, like `h-48`, and a long list scrolls inside it. `pr-3` keeps the text clear of the bar on the right.",
      Component: ScrollAreaVertical,
    },
    {
      slug: "horizontal",
      title: "Sideways",
      description:
        'Add `<ScrollBar orientation="horizontal" />` after your content, and make the row wider than the box with `w-max`. `pb-4` leaves room for the bar under the row.',
      Component: ScrollAreaHorizontal,
    },
    {
      slug: "both",
      title: "Both ways",
      description:
        "A grid that is taller and wider than its box. The vertical bar comes with `ScrollArea`; the horizontal one is added. Where the two bars meet, Base UI leaves a corner so they don't overlap.",
      Component: ScrollAreaBoth,
    },
  ],
  props: {
    intro: (
      <p>
        threadcn adds no new props.{" "}
        <BaseUiLink name="scroll-area">
          All other props come from Base UI Scroll Area
        </BaseUiLink>
        . threadcn has two parts, <C>ScrollArea</C> (the box) and <C>ScrollBar</C> (an extra bar), and the table shows the props you use most on
        them.
      </p>
    ),
    rows: [
      {
        part: "ScrollBar",
        name: "orientation",
        type: '"vertical" | "horizontal"',
        def: '"vertical"',
        what: "Which way the bar runs. ScrollArea already has a vertical bar, so you only add a ScrollBar for horizontal scrolling.",
      },
      { part: "ScrollArea", name: "className", type: "string", def: "none", what: "Goes on the outer box. Set its size here, like h-48 or w-full max-w-md." },
    ],
    more: (
      <>
        <p>
          <C>ScrollArea</C> builds the Base UI parts for you: the box, the scrolling inside (the viewport), one vertical bar and the corner. Your
          content goes in the viewport. A bar only shows when there is something to scroll that way. To scroll sideways, put{" "}
          <C>&lt;ScrollBar orientation=&quot;horizontal&quot; /&gt;</C> inside, after your content, and give the content a width wider than the box
          (like <C>w-max</C>).
        </p>
        <p>
          <strong>Give it a size.</strong> The box only scrolls when it is smaller than what is inside. Set a height for up and down (<C>h-48</C>) or
          a width for sideways (<C>max-w-md</C>). The bar floats over the edge of the content, so leave a little room for it, like <C>pr-3</C> on the{" "}
          <C>ScrollArea</C> or <C>pb-4</C> on your content.
        </p>
        <p>
          The bar is a thin line in the thread color. It gets brighter while the mouse is over the box, or while it scrolls.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Real scrolling.</strong> The browser still does the scrolling, so the mouse wheel, a trackpad, touch and the keyboard all work as
      usual. Only the bar you see is drawn by Base UI.
    </>,
    <>
      <strong>Keyboard.</strong> When there is something to scroll, Tab can move to the scrolling box itself. Then the arrow keys, Page Up, Page
      Down, Home and End scroll it. When there is nothing to scroll, Tab skips it.
    </>,
    <><strong>Focus ring.</strong> When the box has keyboard focus, a gold ring shows just inside its edge.</>,
    <><strong>Screen readers</strong> skip the bars (Base UI hides them with <C>aria-hidden</C>) and read the content as normal.</>,
    <><strong>Reduced motion.</strong> If the visitor turns motion off in their system, the bar changes color at once, without a fade.</>,
    <><strong>High contrast mode.</strong> In Windows high contrast mode the bar is drawn in the solid text color, so you can still see it.</>,
  ],
} satisfies Guide
