import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import SeparatorDecorative from "./decorative"
import SeparatorHorizontal from "./horizontal"
import SeparatorVertical from "./vertical"

export default {
  examples: [
    {
      slug: "horizontal",
      title: "Between blocks",
      description: "A plain `<Separator />` draws a dashed thread line across, as wide as its box. Put it between two blocks of content.",
      Component: SeparatorHorizontal,
    },
    {
      slug: "vertical",
      title: "In a row of links",
      description:
        '`orientation="vertical"` draws the line down. It stretches to the height of the row, so the row has `h-5` and `items-center`.',
      Component: SeparatorVertical,
    },
    {
      slug: "decorative",
      title: "Only for looks",
      description:
        'This short line is an ornament, not the end of a section. `role="none"` tells screen readers to skip it. Leave it out for a real break between sections.',
      Component: SeparatorDecorative,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props.{" "}
          <BaseUiLink name="separator">
            All props come from Base UI Separator
          </BaseUiLink>
          . The one you need most is <C>orientation</C>: <C>&quot;horizontal&quot;</C> (the default) draws a line across, <C>&quot;vertical&quot;</C>{" "}
          draws a line down. A horizontal line fills the width. A vertical line stretches to the height of the row it sits in, so give the row a
          height (like <C>h-5</C>) or let its content set one.
        </p>
        <p>
          The line is a dashed border in the thread color, as thick as the theme thread. It has no settings of its own. To change it, use normal
          border classes, like <C>border-white</C>.
        </p>
        <p>
          <strong>Meaning or decoration.</strong> Base UI 1.9 has no <C>decorative</C> prop (the older Radix version of shadcn/ui had one). Every
          Separator gets <C>role=&quot;separator&quot;</C>, so screen readers hear that one part ends and the next begins. That is right between real
          sections. If the line is only an ornament, pass <C>role=&quot;none&quot;</C> and screen readers skip it, as in the last example.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Screen readers</strong> hear a separator. Base UI also sets <C>aria-orientation</C> from the <C>orientation</C> prop, so they
      know which way it runs.
    </>,
    <><strong>Keyboard.</strong> A separator is not a control, so Tab skips it.</>,
    <><strong>No motion.</strong> Separator has no animation, so there is nothing to turn off for reduced motion.</>,
    <><strong>High contrast mode.</strong> The line is a real border, not a picture, so it still shows in Windows high contrast mode.</>,
  ],
} satisfies Guide
