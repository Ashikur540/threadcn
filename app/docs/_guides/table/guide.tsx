import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import TableBasic from "./basic"
import TableSelected from "./selected"
import TableWide from "./wide"

export default {
  examples: [
    {
      slug: "basic",
      title: "An order with a total",
      description:
        "Every part: a `TableCaption`, the column names in `TableHeader`, the rows in `TableBody`, and the total in `TableFooter`, which sits on a solid thread line. Numbers line up on the right with `text-right` and `tabular-nums`.",
      Component: TableBasic,
    },
    {
      slug: "wide",
      title: "Scrolls sideways on phones",
      description:
        "A table with many columns does not squeeze. It scrolls sideways inside its own box, and the page stays still. Here it is in a box 28rem wide, so it scrolls on every screen. The order number in each row is a row header.",
      Component: TableWide,
    },
    {
      slug: "selected",
      title: "A selected row",
      description:
        'Add `data-state="selected"` to a `TableRow` to tint it. The tint is only a look, so the row also says "your size" to screen readers.',
      Component: TableSelected,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props. Table is plain HTML, not a Base UI part, so{" "}
          <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table">
            every normal table attribute works
          </ExternalLink>
          , like <C>colSpan</C> and <C>scope</C>. Each part renders one element: <C>Table</C> a <C>&lt;table&gt;</C>, <C>TableCaption</C> a{" "}
          <C>&lt;caption&gt;</C>, <C>TableHeader</C> a <C>&lt;thead&gt;</C>, <C>TableBody</C> a <C>&lt;tbody&gt;</C>, <C>TableFooter</C> a{" "}
          <C>&lt;tfoot&gt;</C>, <C>TableRow</C> a <C>&lt;tr&gt;</C>, <C>TableHead</C> a <C>&lt;th&gt;</C> and <C>TableCell</C> a <C>&lt;td&gt;</C>.
        </p>
        <p>
          <C>Table</C> wraps the <C>&lt;table&gt;</C> in a box that scrolls sideways. Your <C>className</C> and other props go on the{" "}
          <C>&lt;table&gt;</C>, not on that box. Cells don&apos;t wrap their text, so on a narrow screen the table scrolls instead of squeezing. To make
          a long cell wrap, add <C>whitespace-normal</C> to it.
        </p>
        <p>
          The lines between rows are dashed thread. The text and the row tints come from the text color around the table, so it reads well on the
          denim, in a card, and on cream. The caption shows under the table. Mark a chosen row with <C>data-state=&quot;selected&quot;</C> and it gets a darker tint.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>A real table.</strong> It is made of real table elements, so screen readers can move by row and column and read the header of each
      cell.
    </>,
    <>
      <strong>Caption.</strong> <C>TableCaption</C> is the table&apos;s name for screen readers, even though it shows under the table. Give each
      table one, or an <C>aria-label</C>.
    </>,
    <>
      <strong>Headers.</strong> Put <C>scope=&quot;col&quot;</C> on each <C>TableHead</C> in the header row. When the first cell of a body row
      names that row (like an order number), make it a <C>TableHead</C> with <C>scope=&quot;row&quot;</C>, as in the wide example.
    </>,
    <>
      <strong>Selected rows.</strong> The tint from <C>data-state=&quot;selected&quot;</C> is only a look. Screen readers don&apos;t hear it, so
      say it in words too (the selected row example adds a hidden &quot;your size&quot;).
    </>,
    <>
      <strong>Wide tables.</strong> A table wider than its space scrolls sideways. Chrome and Firefox let keyboard users Tab to that scroll box
      and use the arrow keys. Safari only does this if something inside can take focus, like a link in a cell.
    </>,
    <><strong>Reduced motion.</strong> If the visitor turns motion off in their system, the row tint on hover shows at once, without a fade.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode each row gets a solid 1px line on top, and a selected row uses the
      system highlight colors.
    </>,
  ],
} satisfies Guide
