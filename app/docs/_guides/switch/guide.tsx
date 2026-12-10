import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import SwitchDisabled from "./disabled"
import SwitchSizes from "./sizes"
import SwitchStates from "./states"
import SwitchWithDescription from "./with-description"

export default {
  examples: [
    {
      slug: "states",
      title: "States",
      description: "Every look a switch can have, side by side: off, on, keyboard focus, error and disabled.",
      Component: SwitchStates,
    },
    {
      slug: "sizes",
      title: "Sizes",
      description: '`size="sm"` makes a smaller strap and thumb for tight rows. Leave `size` out for the default.',
      Component: SwitchSizes,
    },
    {
      slug: "with-description",
      title: "With a label and description",
      description:
        "A label says what the switch does and a line under it explains more. Clicking the label flips the switch, and `aria-describedby` lets screen readers hear the extra line too.",
      Component: SwitchWithDescription,
    },
    {
      slug: "disabled",
      title: "Disabled",
      description: "A disabled switch fades to half strength and can't be changed. Use it when an option is not available right now.",
      Component: SwitchDisabled,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="switch">
          All other props come from Base UI Switch
        </BaseUiLink>
        , like <C>checked</C>, <C>defaultChecked</C>, <C>onCheckedChange</C>, <C>disabled</C> and <C>name</C>.
      </p>
    ),
    rows: [
      {
        name: "size",
        type: '"default" | "sm"',
        def: '"default"',
        what: "How big the strap and thumb are. Same values as shadcn/ui.",
      },
      { name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
  },
  settings: {
    intro: (
      <p>
        Each switch reads a few settings (CSS variables). Set them with a Tailwind class and only that switch changes. For example,{" "}
        <C>&lt;Switch className=&quot;[--_roll:0deg]&quot; /&gt;</C> slides the thumb without turning it.
      </p>
    ),
    rows: [
      ["--_travel", "How far the thumb slides when you turn it on. Change it together with the width.", "w-16 [--_travel:32px]"],
      ["--_roll", "How far the thumb turns while it slides. 0deg stops the roll.", "[--_roll:0deg]"],
      ["--_stitch", "Thread color, both on and off", "[--_stitch:white]"],
      ["--_thread", "How thick the thread is", "[--_thread:2px]"],
      ["--_inset", "How far the stitch sits inside the edge", "[--_inset:3px]"],
      ["--_radius", "The corner the stitch line follows. The default, 16px, is half the height, so the stitch hugs the round strap.", "[--_radius:12px]"],
    ],
  },
  accessibility: [
    <><strong>Keyboard.</strong> Tab moves to the switch. Space or Enter turns it on or off.</>,
    <>
      <strong>Screen readers</strong> hear it as a switch that is on or off (Base UI gives it <C>role=&quot;switch&quot;</C> and{" "}
      <C>aria-checked</C>). The stitch is hidden from them.
    </>,
    <>
      <strong>Give it a name.</strong> Put a <C>&lt;Label htmlFor=&quot;...&quot;&gt;</C> next to it and the same <C>id</C> on the switch,
      or add an <C>aria-label</C>. For extra help text, point <C>aria-describedby</C> at it, as in the description example.
    </>,
    <>
      <strong>Focus ring.</strong> When you reach the switch with the keyboard, a gold ring shows around it. It is an outline, not a shadow, so
      a shadow class does not remove it.
    </>,
    <>
      <strong>Errors.</strong> Add <C>aria-invalid</C> and an outline in the error color shows around it. Screen readers also hear that it is
      invalid.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the thumb jumps across without rolling or bouncing,
      and the strap changes color at once.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the strap gets a 1px border and the thumb is drawn in solid text
      color, so you can still see where it is.
    </>,
  ],
} satisfies Guide
