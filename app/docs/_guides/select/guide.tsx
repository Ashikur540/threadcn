import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import SelectDisabledOption from "./disabled-option"
import SelectGroups from "./groups"
import SelectSizes from "./sizes"
import SelectStates from "./states"

export default {
  examples: [
    {
      slug: "states",
      title: "States",
      description: "Every look the closed field can have, side by side: default, keyboard focus, error and disabled.",
      Component: SelectStates,
    },
    {
      slug: "sizes",
      title: "Sizes",
      description: 'Put `size="sm"` on `SelectTrigger` for a shorter field in tight rows. Leave it out for the default.',
      Component: SelectSizes,
    },
    {
      slug: "groups",
      title: "Groups",
      description:
        "Sort a long list into named groups with `SelectGroup` and `SelectLabel`, and put a `SelectSeparator` line between them.",
      Component: SelectGroups,
    },
    {
      slug: "disabled-option",
      title: "A disabled option",
      description: "Add `disabled` to one `SelectItem` to show it but stop people picking it, like a wash that is sold out.",
      Component: SelectDisabledOption,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="select">
          All other props come from Base UI Select
        </BaseUiLink>
        , like <C>items</C>, <C>value</C>, <C>onValueChange</C>, <C>multiple</C> and <C>disabled</C> on <C>Select</C>, and <C>disabled</C> on{" "}
        <C>SelectItem</C>.
      </p>
    ),
    rows: [
      {
        part: "SelectTrigger",
        name: "size",
        type: '"default" | "sm"',
        def: '"default"',
        what: "Height, padding and text size of the closed field. Same values as shadcn/ui.",
      },
      {
        part: "SelectContent",
        name: "alignItemWithTrigger",
        type: "boolean",
        def: "false",
        what: "Changed in threadcn. The list opens below the field instead of covering it. Set it to true to put the picked option over the field, as Base UI does.",
      },
      { part: "SelectContent", name: "side", type: '"top" | "bottom" | "left" | "right" | ...', def: '"bottom"', what: "Which side of the field the list opens on." },
      { part: "SelectContent", name: "sideOffset", type: "number", def: "6", what: "Gap in pixels between the field and the list." },
      { part: "SelectContent", name: "align", type: '"start" | "center" | "end"', def: '"center"', what: "How the list lines up with the field." },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
    more: (
      <p>
        Pass <C>items</C> to <C>Select</C> (a list of <C>{"{ label, value }"}</C>) so the closed field shows the label, like &quot;Waist 32&quot;,
        and not the raw value.
      </p>
    ),
  },
  accessibility: [
    <>
      <strong>Keyboard.</strong> Tab moves to the field. Enter, Space or the arrow keys open the list. Up and Down move through the options,
      Enter picks one, and Escape closes the list without a change.
    </>,
    <>
      <strong>Typing to jump.</strong> Type the first letters of an option to jump to it. If the list is closed, typing picks that option
      straight away. Disabled options are skipped.
    </>,
    <>
      <strong>Screen readers</strong> hear the field as a combobox that opens a list, and whether it is open. Each option says if it is
      selected. A <C>SelectGroup</C> with a <C>SelectLabel</C> is read as a named group. The tick and chevron are drawn in CSS, so no stray
      symbols are read out, and the stitch is hidden from them.
    </>,
    <>
      <strong>Give it a name.</strong> Put a <C>&lt;Label htmlFor=&quot;...&quot;&gt;</C> above it and the same <C>id</C> on{" "}
      <C>SelectTrigger</C>, or add an <C>aria-label</C> to <C>SelectTrigger</C>.
    </>,
    <>
      <strong>Focus ring.</strong> When the field has keyboard focus, or its list is open, the stitch darkens and a gold ring hugs the edge.
      If a shadow class removes the ring, the darker stitch still shows focus.
    </>,
    <>
      <strong>Errors.</strong> Add <C>aria-invalid</C> to <C>SelectTrigger</C> and the dashed stitch becomes a solid outline in the error
      color.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the list appears and hides without fading, and the
      chevron flips without turning.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode focus shows as a thick outline in the system highlight color, and an
      error as a double line. The list gets a border, and the highlighted option uses the system highlight colors.
    </>,
  ],
} satisfies Guide
