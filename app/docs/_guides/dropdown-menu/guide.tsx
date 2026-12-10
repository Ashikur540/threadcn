import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import DropdownMenuCheckboxes from "./checkboxes"
import DropdownMenuDestructiveDisabled from "./destructive-disabled"
import DropdownMenuGroups from "./groups"
import DropdownMenuInset from "./inset"
import DropdownMenuRadios from "./radios"
import DropdownMenuSubmenu from "./submenu"

export default {
  examples: [
    {
      slug: "groups",
      title: "Groups, labels and shortcuts",
      description:
        "Put items in a `DropdownMenuGroup` with a `DropdownMenuLabel` on top, and a `DropdownMenuSeparator` line between groups. The label must sit inside a group. `DropdownMenuShortcut` only shows the keys; it does not listen for them.",
      Component: DropdownMenuGroups,
    },
    {
      slug: "checkboxes",
      title: "Checkbox items",
      description:
        "`DropdownMenuCheckboxItem` turns on and off, and a thread tick shows when it is on. The menu stays open after a click, so people can change a few at once. Use `checked` and `onCheckedChange` to control it, or `defaultChecked` as here.",
      Component: DropdownMenuCheckboxes,
    },
    {
      slug: "radios",
      title: "Radio items",
      description:
        "For one choice out of a few, put `DropdownMenuRadioItem`s in a `DropdownMenuRadioGroup`. A dot marks the picked one. Here `value` and `onValueChange` keep the button text in step.",
      Component: DropdownMenuRadios,
    },
    {
      slug: "submenu",
      title: "A submenu",
      description:
        "Wrap a `DropdownMenuSubTrigger` and a `DropdownMenuSubContent` in `DropdownMenuSub`. The submenu opens to the right (or wherever it fits) when you hover the trigger item, click it, or press the Right arrow key.",
      Component: DropdownMenuSubmenu,
    },
    {
      slug: "destructive-disabled",
      title: "Destructive and disabled items",
      description:
        "`variant=\"destructive\"` makes the text rust, and the item turns into a rust patch when highlighted. Use it for actions you cannot undo. `disabled` fades an item and stops it from being picked.",
      Component: DropdownMenuDestructiveDisabled,
    },
    {
      slug: "inset",
      title: "Inset items",
      description:
        "Checkbox and radio items leave room on the left for their mark. Add `inset` to a plain item or label to push its text in by the same amount, so a mixed menu lines up.",
      Component: DropdownMenuInset,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here. Base UI calls this part Menu.{" "}
        <BaseUiLink name="menu">
          All other props come from Base UI Menu
        </BaseUiLink>
        , like <C>open</C>, <C>onOpenChange</C> and <C>modal</C> on <C>DropdownMenu</C>, <C>openOnHover</C> on <C>DropdownMenuTrigger</C>,{" "}
        <C>onClick</C>, <C>disabled</C> and <C>closeOnClick</C> on items, <C>checked</C> and <C>onCheckedChange</C> on checkbox items, and{" "}
        <C>value</C> and <C>onValueChange</C> on <C>DropdownMenuRadioGroup</C>.
      </p>
    ),
    rows: [
      { part: "DropdownMenuContent", name: "side", type: '"top" | "right" | "bottom" | "left" | ...', def: '"bottom"', what: "Which side of the button the menu opens on." },
      { part: "DropdownMenuContent", name: "sideOffset", type: "number", def: "6", what: "Gap in pixels between the button and the menu." },
      { part: "DropdownMenuContent", name: "align", type: '"start" | "center" | "end"', def: '"start"', what: "How the menu lines up with the button. start lines up the left edges (in left-to-right text)." },
      { part: "DropdownMenuContent", name: "alignOffset", type: "number", def: "0", what: "Moves the menu along that line, in pixels." },
      { part: "DropdownMenuSubContent", name: "side / sideOffset", type: "same as above", def: '"right" / 2', what: "The submenu opens to the right of its item, 2px away." },
      { part: "DropdownMenuSubContent", name: "align / alignOffset", type: "same as above", def: '"start" / -6', what: "It lines up with the top of its item. The -6 makes the first item sit level with the trigger item." },
      {
        part: "DropdownMenuItem",
        name: "variant",
        type: '"default" | "destructive"',
        def: '"default"',
        what: "Same as shadcn/ui. destructive makes the text rust and the highlight a rust patch, for actions you cannot undo.",
      },
      {
        part: "Item, SubTrigger, Label",
        name: "inset",
        type: "boolean",
        def: "false",
        what: "Same as shadcn/ui. Pushes the text in so it lines up with checkbox and radio items, which always leave that room.",
      },
      { part: "DropdownMenuShortcut", name: "(part)", type: "span", def: "none", what: "A plain span for a key hint at the end of an item. It only shows text; it does not listen for the keys." },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
    more: (
      <p>
        A plain item closes the menu when picked. Checkbox and radio items keep it open. Change either with <C>closeOnClick</C>.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        The menu reads a few settings (CSS variables). Set them with a Tailwind class on <C>DropdownMenuContent</C> and only that menu changes. For
        example, <C>&lt;DropdownMenuContent className=&quot;[--_mark:var(--tx-leather)]&quot;&gt;</C> sews the ticks in leather brown. Each item
        sets its own stitch for the highlight, so the last four change the pocket&apos;s outline only.
      </p>
    ),
    rows: [
      ["--_mark", "Color of the tick on a checked item and the dot on a picked radio item. A highlighted item uses its text color instead.", "[--_mark:var(--tx-leather)]"],
      ["--_divider", "The dashed line drawn by DropdownMenuSeparator. It is a background image, so a gradient works.", "[--_divider:linear-gradient(white,white)]"],
      ["--_stitch", "Thread color of the pocket's outline", "[--_stitch:white]"],
      ["--_thread", "How thick that thread is", "[--_thread:2px]"],
      ["--_inset", "How far the stitch sits inside the edge", "[--_inset:4px]"],
      ["--_radius", "How round the pocket's corners are. The stitch follows it.", "[--_radius:8px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Opening.</strong> The trigger is a real <C>&lt;button&gt;</C>. Tab moves to it. Enter, Space or the Down arrow opens the menu
      and highlights the first item.
    </>,
    <>
      <strong>Moving around.</strong> Up and Down move through the items, and loop round at the ends. Home and End jump to the first and last
      item. Type the first letters of an item to jump to it. Enter or Space picks the highlighted item.
    </>,
    <>
      <strong>Submenus.</strong> On a submenu item, the Right arrow (or Enter) opens the submenu and moves into it. The Left arrow closes it and
      goes back. In right-to-left pages these two arrows swap.
    </>,
    <><strong>Closing.</strong> Escape closes the menu, and so does a click outside. Focus goes back to the button.</>,
    <>
      <strong>Disabled items</strong> can still be reached with the arrow keys, so screen reader users know they exist, but they cannot be
      picked. They are read as disabled.
    </>,
    <>
      <strong>Screen readers</strong> hear the button say it opens a menu. The list is a <C>menu</C>, plain items are <C>menuitem</C>,
      checkbox items are <C>menuitemcheckbox</C> and radio items are <C>menuitemradio</C>, and both say if they are checked. A group with a
      label is read as a named group. The tick, the dot and the stitch are drawn in CSS, so nothing extra is read out.
    </>,
    <>
      <strong>Modal by default.</strong> While the menu is open, the page behind cannot be scrolled or clicked. Set <C>modal={"{false}"}</C>{" "}
      on <C>DropdownMenu</C> to allow it.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the menu appears and hides without fading or
      growing.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the menu gets a real 1px border, the highlighted item uses the
      system highlight colors, and the tick and dot use the system text color.
    </>,
  ],
} satisfies Guide
