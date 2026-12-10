import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import TabsDisabled from "./disabled"
import TabsVariants from "./variants"
import TabsVertical from "./vertical"
import TabsWithIcons from "./with-icons"

export default {
  examples: [
    {
      slug: "variants",
      title: "Variants",
      description:
        "Set `variant` on `TabsList`. `default` is sewn-on label tabs, and the open one is stitched onto the panel. `line` is flat tabs with a thread line under the open one. `leather` turns the open tab into a leather strap folded over the panel, with a small snap.",
      Component: TabsVariants,
    },
    {
      slug: "vertical",
      title: "Vertical",
      description:
        '`orientation="vertical"` on `Tabs` puts the tabs in a column next to the panel. The Up and Down arrow keys then move between them.',
      Component: TabsVertical,
    },
    {
      slug: "disabled",
      title: "A disabled tab",
      description: "Add `disabled` to a `TabsTrigger`. It fades and cannot be opened, for example while there are no reviews yet.",
      Component: TabsDisabled,
    },
    {
      slug: "with-icons",
      title: "With icons",
      description:
        "Put an SVG icon before the text. Give it a size class like `size-4` and `aria-hidden`, since the text already says what the tab is. Keep labels short: when the row runs out of room, the tabs wrap onto a second line.",
      Component: TabsWithIcons,
    },
  ],
  props: {
    intro: (
      <p>
        The parts are <C>Tabs</C>, <C>TabsList</C>, <C>TabsTrigger</C> and <C>TabsContent</C>, the same as shadcn/ui. Only what threadcn adds or
        changes is listed here.{" "}
        <BaseUiLink name="tabs">
          All other props come from Base UI Tabs
        </BaseUiLink>
        , like <C>value</C>, <C>defaultValue</C> and <C>onValueChange</C> on <C>Tabs</C>, <C>activateOnFocus</C> and <C>loopFocus</C> on{" "}
        <C>TabsList</C>, <C>disabled</C> on <C>TabsTrigger</C>, and <C>keepMounted</C> on <C>TabsContent</C>. Each trigger and its panel share the
        same <C>value</C>. <C>tabsListVariants()</C> is also exported, if you need the tab list classes somewhere else.
      </p>
    ),
    rows: [
      {
        part: "TabsList",
        name: "variant",
        type: '"default" | "line" | "leather"',
        def: '"default"',
        what: "The look of the tabs. default and line match shadcn/ui. leather is new in threadcn.",
      },
      {
        part: "Tabs",
        name: "orientation",
        type: '"horizontal" | "vertical"',
        def: '"horizontal"',
        what: "From Base UI. threadcn also uses it for the layout: horizontal puts the tabs on top of the panel, vertical puts them in a column on the left.",
      },
      { part: "Any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
  },
  settings: {
    intro: (
      <p>
        Each tab and each panel draws its own stitch and sets these values itself. So put the class on the <C>TabsTrigger</C> or the{" "}
        <C>TabsContent</C> you want to change, not on <C>Tabs</C>. One thing to know: the open tab in a horizontal row hides its normal stitch and
        draws a three sided one that joins the panel, and that line does not read these settings.
      </p>
    ),
    rows: [
      [
        "--_stitch",
        "Thread color. On a tab the default is the thread color; on the panel it is the darker field border. The line variant makes it transparent on its tabs.",
        "[--_stitch:white]",
      ],
      ["--_thread", "How thick the thread is, like 2.5px.", "[--_thread:2.5px]"],
      ["--_inset", "How far the stitch sits inside the edge. 5px on a tab, 7px on the panel.", "[--_inset:4px]"],
      [
        "--_radius",
        "The corner the stitch follows. On the panel it also rounds the panel itself. On a tab it only moves the stitch, so change the tab corners with a rounded class too.",
        "[--_radius:6px]",
      ],
    ],
  },
  accessibility: [
    <>
      <strong>Roles.</strong> Base UI gives the list <C>role=&quot;tablist&quot;</C>, each trigger <C>role=&quot;tab&quot;</C> with{" "}
      <C>aria-selected</C>, and each panel <C>role=&quot;tabpanel&quot;</C>. Tabs and panels are linked with <C>aria-controls</C> and{" "}
      <C>aria-labelledby</C>, so a screen reader knows which tab a panel belongs to. A vertical list also gets{" "}
      <C>aria-orientation=&quot;vertical&quot;</C>.
    </>,
    <>
      <strong>Give the list a name</strong> with <C>aria-label</C>, like <C>aria-label=&quot;Model 08&quot;</C>, so people know what the tabs
      are about.
    </>,
    <>
      <strong>Keyboard.</strong> Tab moves into the list once, not to every tab. The arrow keys move between tabs: Left and Right in a row, Up
      and Down in a column. Home and End jump to the first and last tab, and focus loops around at the ends. Moving with the arrows does not
      open a tab: press Enter or Space. Add <C>activateOnFocus</C> to <C>TabsList</C> if you want a tab to open as soon as it gets focus. From
      the list, Tab moves on to the open panel.
    </>,
    <>
      <strong>Disabled tabs</strong> fade to half strength and cannot be opened. The arrow keys still stop on them, so screen reader users
      know the tab is there.
    </>,
    <>
      <strong>Hidden panels</strong> are not in the page at all until their tab opens. If a panel must stay in the page, for example for a
      form inside it, add <C>keepMounted</C>.
    </>,
    <>
      <strong>Focus ring.</strong> A focused tab or panel shows a gold ring. It is an outline, not a shadow, so a shadow class does not remove
      it. The stitches are hidden from screen readers.
    </>,
    <><strong>Reduced motion.</strong> Tabs have no animation, so there is nothing to turn off.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode every tab and the panel get a 1px border, and the open tab a 3px one,
      so you can still tell which tab is open.
    </>,
  ],
} satisfies Guide
