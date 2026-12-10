import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import ContextMenuCheckboxesRadios from "./checkboxes-radios"
import ContextMenuDestructive from "./destructive"
import ContextMenuSubmenu from "./submenu"

export default {
  examples: [
    {
      slug: "checkboxes-radios",
      title: "Checkbox and radio items",
      description:
        "Right-click the area, or press and hold it for half a second on a touch screen. The menu opens where you clicked. Checkbox and radio items work just like in Dropdown Menu, and the menu stays open while you change them.",
      Component: ContextMenuCheckboxesRadios,
    },
    {
      slug: "submenu",
      title: "A submenu",
      description:
        "Wrap a `ContextMenuSubTrigger` and a `ContextMenuSubContent` in `ContextMenuSub`. The submenu opens to the right of its item (or wherever it fits) on hover, click or the Right arrow key.",
      Component: ContextMenuSubmenu,
    },
    {
      slug: "destructive",
      title: "Destructive and disabled items",
      description:
        "`variant=\"destructive\"` makes an item rust, for actions you cannot undo. `disabled` fades an item and stops it from being picked.",
      Component: ContextMenuDestructive,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="context-menu">
          All other props come from Base UI Context Menu
        </BaseUiLink>
        , like <C>open</C>, <C>onOpenChange</C> and <C>disabled</C> on <C>ContextMenu</C>, <C>onClick</C>, <C>disabled</C> and{" "}
        <C>closeOnClick</C> on items, <C>checked</C> and <C>onCheckedChange</C> on checkbox items, and <C>value</C> and <C>onValueChange</C> on{" "}
        <C>ContextMenuRadioGroup</C>. The parts inside the menu are the same as in Dropdown Menu.
      </p>
    ),
    rows: [
      { part: "ContextMenuContent", name: "side", type: '"top" | "right" | "bottom" | "left" | ...', def: '"right"', what: "Which side of the pointer the menu opens on." },
      { part: "ContextMenuContent", name: "sideOffset", type: "number", def: "0", what: "Gap in pixels between the pointer and the menu." },
      { part: "ContextMenuContent", name: "align", type: '"start" | "center" | "end"', def: '"start"', what: "How the menu lines up with the pointer. start puts its top at the pointer." },
      { part: "ContextMenuContent", name: "alignOffset", type: "number", def: "4", what: "Moves the menu along that line, in pixels." },
      { part: "ContextMenuSubContent", name: "side / sideOffset", type: "same as above", def: '"right" / 2', what: "The submenu opens to the right of its item, 2px away." },
      { part: "ContextMenuSubContent", name: "align / alignOffset", type: "same as above", def: '"start" / -6', what: "It lines up with the top of its item. The -6 makes the first item sit level with the trigger item." },
      {
        part: "ContextMenuItem",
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
      { part: "ContextMenuShortcut", name: "(part)", type: "span", def: "none", what: "A plain span for a key hint at the end of an item. It only shows text; it does not listen for the keys." },
      { part: "ContextMenuTrigger", name: "className", type: "string", def: "none", what: "The area people right-click. threadcn adds select-none, so a long press does not select its text. Give it a size and a border so people can see it." },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
  },
  settings: {
    intro: (
      <p>
        The menu reads a few settings (CSS variables). Set them with a Tailwind class on <C>ContextMenuContent</C> and only that menu changes. Each
        item sets its own stitch for the highlight, so the last four change the pocket&apos;s outline only.
      </p>
    ),
    rows: [
      ["--_mark", "Color of the tick on a checked item and the dot on a picked radio item. A highlighted item uses its text color instead.", "[--_mark:var(--tx-leather)]"],
      ["--_divider", "The dashed line drawn by ContextMenuSeparator. It is a background image, so a gradient works.", "[--_divider:linear-gradient(white,white)]"],
      ["--_stitch", "Thread color of the pocket's outline", "[--_stitch:white]"],
      ["--_thread", "How thick that thread is", "[--_thread:2px]"],
      ["--_inset", "How far the stitch sits inside the edge", "[--_inset:4px]"],
      ["--_radius", "How round the pocket's corners are. The stitch follows it.", "[--_radius:8px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Opening.</strong> A right-click opens it at the pointer. On a touch screen, press and hold for half a second. Moving your finger more than 10px
      before then cancels it.
    </>,
    <>
      <strong>Keyboard users cannot Tab to the area.</strong> <C>ContextMenuTrigger</C> draws a plain <C>&lt;div&gt;</C> with no tab stop.
      Many people never think to right-click, too. So always put the same actions somewhere else as well, like a Dropdown Menu button.
    </>,
    <>
      <strong>Inside the open menu</strong> the keys are the same as Dropdown Menu. Up and Down move and loop round, Home and End jump to the
      ends, typing jumps to an item, Enter or Space picks it, Right opens a submenu, Left closes it, and Escape closes the menu.
    </>,
    <>
      <strong>Disabled items</strong> can still be reached with the arrow keys, so screen reader users know they exist, but they cannot be
      picked.
    </>,
    <>
      <strong>Screen readers</strong> hear a <C>menu</C> with <C>menuitem</C>, <C>menuitemcheckbox</C> and <C>menuitemradio</C> items, and
      whether each checkbox or radio item is checked. A group with a label is read as a named group. The tick, the dot and the stitch are drawn
      in CSS, so nothing extra is read out.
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
