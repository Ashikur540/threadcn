import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import RadioGroupCustom from "./custom"
import RadioGroupDescriptions from "./descriptions"
import RadioGroupHorizontal from "./horizontal"
import RadioGroupStates from "./states"

export default {
  examples: [
    {
      slug: "states",
      title: "States",
      description:
        "Every look an option can have. A disabled option fades, can't be picked, and the arrow keys skip it.",
      Component: RadioGroupStates,
    },
    {
      slug: "horizontal",
      title: "Horizontal",
      description:
        "Lay short options out in a row with flex classes. It wraps onto a second line on small screens. A visible heading names the group with `aria-labelledby`.",
      Component: RadioGroupHorizontal,
    },
    {
      slug: "descriptions",
      title: "With descriptions",
      description:
        "Put a short line of help under each option when the choice needs explaining. Each line is linked to its option with `aria-describedby`.",
      Component: RadioGroupDescriptions,
    },
    {
      slug: "custom",
      title: "Change the look of one option",
      description:
        "You don't need to edit `radio-group.tsx`. Each option reads a few settings (CSS variables). Set them with a Tailwind class and only that option changes. The table below lists them.",
      Component: RadioGroupCustom,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props. <C>RadioGroup</C> is Base UI&apos;s RadioGroup and <C>RadioGroupItem</C> is Base UI&apos;s Radio.{" "}
          <BaseUiLink name="radio-group">
            All props come from Base UI Radio Group
          </BaseUiLink>
          , like <C>value</C>, <C>defaultValue</C>, <C>onValueChange</C>, <C>name</C>, <C>required</C> and <C>disabled</C> on the group, and{" "}
          <C>value</C> and <C>disabled</C> on each item. One small change: <C>className</C> takes a plain string on both. Base UI also accepts a
          function there; threadcn does not.
        </p>
        <p>
          The group stacks its items with a small gap. For a row, add <C>className=&quot;flex flex-wrap&quot;</C> and a gap, like the Horizontal
          example above.
        </p>
      </>
    ),
  },
  settings: {
    intro: (
      <p>
        The Change the look of one option example above uses these. Set them on a <C>RadioGroupItem</C> with a Tailwind class, and only that
        option changes. To change the thread only when the option is picked, add the <C>data-checked:</C> prefix, like{" "}
        <C>data-checked:[--_stitch:var(--tx-ring)]</C>.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color. It changes in both the empty and the picked option.", "[--_stitch:var(--tx-ring)]"],
      ["--_thread", "How thick the thread is", "[--_thread:2.5px]"],
      ["--_inset", "How far the stitch sits inside the edge (4px by default)", "[--_inset:2px]"],
      [
        "--_radius",
        "How round the stitch is (13px by default). The option itself is always a circle, so a smaller value only makes the stitch squarer. Most of the time, leave it alone.",
        "[--_radius:13px]",
      ],
    ],
  },
  accessibility: [
    <>
      <strong>Keyboard.</strong> Tab moves into the group once, onto the picked option (or the first one if none is picked). The arrow keys move
      to the next or previous option and pick it. All four arrows work, in a column or a row, and they wrap around from the last option to the
      first. Space picks the focused option. Enter does nothing. Tab again leaves the group.
    </>,
    <>
      <strong>Screen readers.</strong> Base UI gives the group <C>role=&quot;radiogroup&quot;</C> and each item <C>role=&quot;radio&quot;</C>,
      and says which one is picked. Name the group with <C>aria-label</C>, or with <C>aria-labelledby</C> pointing at a visible heading. The
      text in each wrapping Label becomes that option&apos;s name. The stitch is hidden from screen readers.
    </>,
    <>
      <strong>Descriptions.</strong> Put extra text outside the Label and link it with <C>aria-describedby</C> on the item. Then the name stays
      short and the description is read after it.
    </>,
    <>
      <strong>Errors.</strong> Put <C>aria-invalid=&quot;true&quot;</C> and <C>aria-describedby</C> (pointing at the message) on the group, and{" "}
      <C>aria-invalid=&quot;true&quot;</C> on each item too: that is what draws the red outline around each option. The error color passes the
      WCAG AA contrast check on the fabric; a test checks this.
    </>,
    <>
      <strong>Focus ring.</strong> When you reach an option with the keyboard, a gold ring shows around it. It is an outline, not a shadow, so a{" "}
      <C>shadow-*</C> class can&apos;t remove it.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the dot appears at once instead of growing in, and the
      color change has no fade.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and a real 1px border shows instead. The dot is
      drawn in the system text color, so you can still see which option is picked.
    </>,
  ],
} satisfies Guide
