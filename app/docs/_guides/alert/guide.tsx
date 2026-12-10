import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import AlertTitleOnly from "./title-only"
import AlertVariants from "./variants"
import AlertWithAction from "./with-action"
import AlertWithIcon from "./with-icon"

export default {
  examples: [
    {
      slug: "variants",
      title: "Variants",
      description: "Two looks. `default` is a cream care label for tips and news. `destructive` is a rust patch for errors and problems.",
      Component: AlertVariants,
    },
    {
      slug: "with-icon",
      title: "With or without an icon",
      description:
        "Put an SVG icon before `AlertTitle`. The alert makes it 18px, gives it its own column, and lines it up with the title. Add `aria-hidden=\"true\"` to the icon, since the words already say it all. Without an icon, the text uses the full width.",
      Component: AlertWithIcon,
    },
    {
      slug: "title-only",
      title: "Title only, or title and description",
      description: "`AlertDescription` is optional. A short notice can be just a title. Add a description when the customer needs more detail.",
      Component: AlertTitleOnly,
    },
    {
      slug: "with-action",
      title: "With an action",
      description: "Wrap a small button or link in `AlertAction` to pin it to the top right corner. The text moves over to make room.",
      Component: AlertWithAction,
    },
  ],
  props: {
    intro: (
      <p>
        Alert is a plain <C>&lt;div&gt;</C> (not a Base UI part), and so are <C>AlertTitle</C>, <C>AlertDescription</C> and <C>AlertAction</C>.
        Every normal <C>div</C> attribute works on them, like <C>id</C> and <C>aria-*</C>. The parts and props match shadcn/ui.
      </p>
    ),
    rows: [
      {
        part: "Alert",
        name: "variant",
        type: '"default" | "destructive"',
        def: '"default"',
        what: "The look. default is a cream care label with a brown stitch. destructive is a rust patch, for errors. Same values as shadcn/ui.",
      },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
    more: (
      <p>
        Put an SVG icon before the title and it sits in its own column, 18px wide, next to the title and description. <C>AlertAction</C> pins
        a button or link to the top right corner, and the Alert makes room for it on the right.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        Each alert reads a few settings (CSS variables). Set them with a Tailwind class and only that alert changes. For example,{" "}
        <C>&lt;Alert className=&quot;[--_stitch:white]&quot;&gt;</C> sews it with white thread.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color", "[--_stitch:white]"],
      ["--_thread", "How thick the thread is", "[--_thread:2.5px]"],
      ["--_inset", "How far the stitch sits inside the edge. The default is 5px.", "[--_inset:8px]"],
      ["--_radius", "How round the corners are. The stitch follows the same curve.", "[--_radius:4px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Screen readers.</strong> Every Alert has <C>role=&quot;alert&quot;</C>, like in shadcn/ui. When an alert is added to the page
      after it loads (for example after a failed checkout), screen readers read it out at once, even in the middle of something else. So
      keep it for messages that matter. For a calm note that is always on the page, pass your own role, like{" "}
      <C>role=&quot;note&quot;</C>: it replaces the default.
    </>,
    <>
      <strong>Icons</strong> are decoration. Add <C>aria-hidden=&quot;true&quot;</C> to your SVG, and say everything in the title and
      description. The stitch is already hidden from screen readers.
    </>,
    <>
      <strong>Keyboard.</strong> The alert itself can&apos;t be focused. A button or link inside <C>AlertAction</C> is reached with Tab like
      any other.
    </>,
    <>
      <strong>Color is not the only sign.</strong> The destructive alert is rust colored, but people who can&apos;t see the color still need
      the words. Write the problem in the title, like &quot;Waist 32 is sold out&quot;.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and the alert gets a real 1px border. The
      destructive alert gets a thicker double border, so you can tell the two apart.
    </>,
  ],
} satisfies Guide
