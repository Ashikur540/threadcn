import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import PaginationBasic from "./basic"
import PaginationWithEllipsis from "./ellipsis"
import PaginationLabels from "./labels"
import PaginationSizes from "./sizes"

export default {
  examples: [
    {
      slug: "basic",
      title: "Basic",
      description:
        "Previous, a few page numbers and Next. Add `isActive` to the page you are on: it becomes the leather patch. On phones, Previous and Next show only their arrows.",
      Component: PaginationBasic,
    },
    {
      slug: "ellipsis",
      title: "Many pages",
      description: "Show the first page, the current one and the last page, with a `PaginationEllipsis` where pages are left out. The row wraps when it runs out of room, so keep it short on phones: this one skips Previous and Next.",
      Component: PaginationWithEllipsis,
    },
    {
      slug: "sizes",
      title: "Sizes",
      description:
        'Page numbers are `size="icon"` unless you say otherwise, and Previous and Next are `default`. For a smaller row, use `icon-sm` on the numbers and `sm` on Previous and Next.',
      Component: PaginationSizes,
    },
    {
      slug: "labels",
      title: "Your own words",
      description: "`text` changes the word next to the arrow (on phones only the arrows show). Change the `aria-label` too, so screen readers hear the same words.",
      Component: PaginationLabels,
    },
  ],
  props: {
    intro: (
      <p>
        The parts are plain HTML elements, the same as shadcn/ui: <C>Pagination</C> is a <C>&lt;nav&gt;</C>, <C>PaginationContent</C> a{" "}
        <C>&lt;ul&gt;</C>, <C>PaginationItem</C> an <C>&lt;li&gt;</C>, <C>PaginationLink</C>, <C>PaginationPrevious</C> and{" "}
        <C>PaginationNext</C> are <C>&lt;a&gt;</C>, and <C>PaginationEllipsis</C> is a <C>&lt;span&gt;</C>. All their normal attributes work,
        like <C>href</C> and <C>className</C>. The links wear the Button look: a ghost button for other pages and the leather patch for the
        current one. These are the props threadcn adds:
      </p>
    ),
    rows: [
      {
        part: "PaginationLink",
        name: "isActive",
        type: "boolean",
        def: "false",
        what: "Marks the page you are on. It turns into the leather patch and gets aria-current=\"page\".",
      },
      {
        part: "PaginationLink",
        name: "size",
        type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
        def: '"icon"',
        what: "Any Button size, like in shadcn/ui. The icon sizes make a square for a page number. Previous and Next use default; pass sm to make them smaller.",
      },
      {
        part: "PaginationPrevious, PaginationNext",
        name: "text",
        type: "string",
        def: '"Previous", "Next"',
        what: "The word next to the arrow. It shows on screens 640px and wider; on phones only the arrow shows.",
      },
    ],
    more: (
      <p>
        There is no <C>disabled</C> prop, because a link cannot be disabled. On the first page, leave <C>PaginationPrevious</C> out, and on the
        last page leave out <C>PaginationNext</C>. There are no settings of its own: the links use the Button styles.
      </p>
    ),
  },
  accessibility: [
    <>
      <strong>A named landmark.</strong> <C>Pagination</C> is a <C>&lt;nav&gt;</C> with <C>aria-label=&quot;pagination&quot;</C>, a part of the page screen
      reader users can jump straight to. If a page has
      more than one, give each its own name, like <C>aria-label=&quot;Reviews, pages&quot;</C>. Your label replaces the built-in one.
    </>,
    <><strong>The current page</strong> has <C>aria-current=&quot;page&quot;</C>, so screen readers say it is the page you are on.</>,
    <>
      <strong>Real links.</strong> Each page is an <C>&lt;a&gt;</C>, and screen readers call it a link. shadcn/ui&apos;s version is announced
      as a button; threadcn keeps the link role, because it takes you to a new page. Tab moves to each link and Enter follows it. A link needs an <C>href</C>, or the keyboard
      cannot reach it.
    </>,
    <>
      <strong>Previous and Next</strong> have <C>aria-label=&quot;Go to previous page&quot;</C> and <C>&quot;Go to next page&quot;</C>, so they
      still have a name on phones, where the word is hidden. If you change <C>text</C>, change the <C>aria-label</C> to match, as in the labels
      example. The arrows are hidden from screen readers and flip in right to left pages.
    </>,
    <><strong>The ellipsis</strong> has the hidden text &quot;More pages&quot; for screen readers. It is not a link.</>,
    <>
      <strong>Focus ring, reduced motion and high contrast mode</strong> work the same as on the Button: a gold ring on focus, no sink when
      pressed if the visitor turns motion off, and a 1px border in Windows high contrast mode.
    </>,
  ],
} satisfies Guide
