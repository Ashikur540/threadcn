import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import PocketCardGrid from "./grid"
import PocketCardNoTag from "./no-tag"
import PocketCardProduct from "./product"

export default {
  examples: [
    {
      slug: "product",
      title: "A product",
      description:
        "Every part together. The card draws its own stitching and rivets. `PocketCardTag` hangs off the right edge, `PocketCardAction` holds the price, and `PocketCardFooter` lines up the buttons.",
      Component: PocketCardProduct,
    },
    {
      slug: "no-tag",
      title: "Without a tag",
      description:
        "The tag is optional. The header and description keep room on the right for it, so add `pr-0` when you leave it out. Here the card is a repair ticket.",
      Component: PocketCardNoTag,
    },
    {
      slug: "grid",
      title: "A row of products",
      description:
        "Put cards in a list with a grid. `h-full` makes cards in the same row the same height. Each title holds an `h3`, so screen reader users can jump between products.",
      Component: PocketCardGrid,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          Pocket Card is a threadcn extra, not part of shadcn/ui. Its parts are named like the Card parts and are plain HTML elements, so all their
          normal attributes work, like <C>className</C> and <C>id</C>. threadcn adds no props of its own.
        </p>
        <List>
          <li>
            <C>PocketCard</C> is a <C>&lt;div&gt;</C>. It draws the pocket shape, the two lines of stitching and the two copper rivets at the top
            for you.
          </li>
          <li>
            <C>PocketCardTag</C> is a <C>&lt;span&gt;</C>: the cream hang tag on the right edge, for a size or a short note. It is placed on the edge
            for you. Put it straight inside <C>PocketCard</C>, not inside another part, or it lines up with that part instead.
          </li>
          <li>
            <C>PocketCardHeader</C> holds <C>PocketCardTitle</C> and <C>PocketCardAction</C> (the right side, like a price). All three are{" "}
            <C>&lt;div&gt;</C>.
          </li>
          <li>
            <C>PocketCardDescription</C> is a <C>&lt;p&gt;</C> in a softer color. <C>PocketCardContent</C> and <C>PocketCardFooter</C> are{" "}
            <C>&lt;div&gt;</C>; the footer lines up buttons in a row.
          </li>
        </List>
        <p>
          The header and the description keep some space free on the right (<C>pr-14</C>) so the tag does not cover the text. Without a tag, add{" "}
          <C>pr-0</C> to give that space back, as in the no tag example. There are no settings to change: the colors come from the shared threadcn
          colors, like <C>--tx-surface</C>, <C>--tx-thread</C> and <C>--tx-rivet</C>.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>No special role.</strong> The card is a plain box, so screen readers just read what is inside it. <C>PocketCardTitle</C> is not a
      heading. If the card needs one, put an <C>&lt;h3&gt;</C> (or the right level) inside it, as in the grid example.
    </>,
    <>
      <strong>The rivets are hidden</strong> from screen readers (<C>aria-hidden</C>). The stitching is drawn with CSS, so it is not read
      either.
    </>,
    <>
      <strong>The tag is read</strong> like normal text, at the point where it sits in your code. In these examples it comes first, so
      it is read before the name. If you want the name read first, move the tag after the header; it looks the same.
    </>,
    <><strong>Reduced motion.</strong> The card has no animation, so there is nothing to turn off.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitching and the rivets are hidden, and the card and the tag each
      get a 1px border, so they keep their shape.
    </>,
  ],
} satisfies Guide
