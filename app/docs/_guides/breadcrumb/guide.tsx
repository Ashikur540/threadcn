import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import BreadcrumbBasic from "./basic"
import BreadcrumbCustomSeparator from "./custom-separator"
import BreadcrumbWithEllipsis from "./ellipsis"

export default {
  examples: [
    {
      slug: "basic",
      title: "Basic",
      description:
        "Links to the earlier pages, a `BreadcrumbSeparator` between each, and the page you are on as `BreadcrumbPage` at the end. It is bold and not a link.",
      Component: BreadcrumbBasic,
    },
    {
      slug: "ellipsis",
      title: "Long paths",
      description: "When the path is long, put `BreadcrumbEllipsis` in an item instead of the middle pages. It shows three dots.",
      Component: BreadcrumbWithEllipsis,
    },
    {
      slug: "custom-separator",
      title: "Custom separator",
      description: "Put your own icon or text inside `BreadcrumbSeparator` to replace the chevron. Here it is a small cross stitch.",
      Component: BreadcrumbCustomSeparator,
    },
  ],
  props: {
    intro: (
      <p>
        The parts are plain HTML elements, the same as shadcn/ui: <C>Breadcrumb</C> is a <C>&lt;nav&gt;</C>, <C>BreadcrumbList</C> an{" "}
        <C>&lt;ol&gt;</C>, <C>BreadcrumbItem</C> and <C>BreadcrumbSeparator</C> are <C>&lt;li&gt;</C>, <C>BreadcrumbLink</C> an <C>&lt;a&gt;</C>,
        and <C>BreadcrumbPage</C> and <C>BreadcrumbEllipsis</C> are <C>&lt;span&gt;</C>. All their normal attributes work, like <C>href</C> and{" "}
        <C>className</C>. These two props are worth knowing (<C>render</C> works like Base UI&apos;s{" "}
        <ExternalLink href="https://base-ui.com/react/utils/use-render">
          useRender
        </ExternalLink>
        ):
      </p>
    ),
    rows: [
      {
        part: "BreadcrumbLink",
        name: "render",
        type: "ReactElement | function",
        def: "none",
        what: (
          <>
            Draws the link as another element, like your router&apos;s link: <C>render=&#123;&lt;Link href=&quot;/shop&quot; /&gt;&#125;</C>. The
            classes and props are merged onto it.
          </>
        ),
      },
      {
        part: "BreadcrumbSeparator",
        name: "children",
        type: "ReactNode",
        def: "a chevron",
        what: "Anything you put inside replaces the chevron. An SVG gets the same small size.",
      },
    ],
    more: (
      <p>
        The links take a slightly dimmed version of the text color around them, so the trail reads on denim, on a card and on cream. There are no
        settings to change.
      </p>
    ),
  },
  accessibility: [
    <>
      <strong>A named landmark.</strong> <C>Breadcrumb</C> is a <C>&lt;nav&gt;</C> with <C>aria-label=&quot;breadcrumb&quot;</C>, so screen
      reader users can jump to it. (A landmark is a part of the page that screen readers list, so people can jump straight to it.) The trail inside is an ordered list (<C>&lt;ol&gt;</C>).
    </>,
    <>
      <strong>The current page.</strong> <C>BreadcrumbPage</C> has <C>aria-current=&quot;page&quot;</C>, so screen readers say it is the page
      you are on. It is shown in bold and is not a real link: it has <C>aria-disabled=&quot;true&quot;</C> and no <C>href</C>, so you cannot
      Tab to it.
    </>,
    <>
      <strong>Links.</strong> <C>BreadcrumbLink</C> is a real <C>&lt;a&gt;</C>. Tab moves to it and Enter follows it. A focused link shows a
      gold ring.
    </>,
    <>
      <strong>Separators are hidden</strong> from screen readers (<C>aria-hidden</C>), so they hear only the page names. A custom separator is
      hidden the same way.
    </>,
    <>
      <strong>The ellipsis</strong> shows three dots and has the hidden text &quot;More&quot; for screen readers. It is not a button. If you
      want it to open a menu of the hidden pages, put it inside a trigger, like a Dropdown Menu trigger.
    </>,
    <><strong>Right to left.</strong> The chevron flips in right to left pages.</>,
  ],
} satisfies Guide
