import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import CardCustom from "./custom"
import CardFull from "./full"
import CardSizes from "./sizes"
import CardWithImage from "./with-image"

export default {
  examples: [
    {
      slug: "full",
      title: "Every part",
      description:
        "`CardHeader` holds the `CardTitle` and `CardDescription`. `CardAction` puts a small thing, like a badge, in the top right corner. The main text goes in `CardContent`, and the buttons in `CardFooter`.",
      Component: CardFull,
    },
    {
      slug: "sizes",
      title: "Sizes",
      description: "`sm` makes a tighter card with less padding, for lists and side panels. Leave `size` out for the default.",
      Component: CardSizes,
    },
    {
      slug: "with-image",
      title: "With a picture",
      description:
        "There is no image part. Put an `<img>` or `<svg>` straight inside the card, first, and the padding keeps it inside the stitch. Here the picture is an SVG drawn in the code.",
      Component: CardWithImage,
    },
    {
      slug: "custom",
      title: "Change the look of one card",
      description:
        "You don't need to edit `card.tsx`. Each card reads a few settings (CSS variables). Set them with a Tailwind class and only that card changes. The table below lists them.",
      Component: CardCustom,
    },
  ],
  props: {
    intro: (
      <p>
        Card is plain HTML, not a Base UI part. Every part renders a <C>&lt;div&gt;</C>, so all the normal <C>div</C> attributes work, like{" "}
        <C>id</C>, <C>role</C> and <C>onClick</C>. The parts are <C>Card</C>, <C>CardHeader</C>, <C>CardTitle</C>, <C>CardDescription</C>,{" "}
        <C>CardAction</C>, <C>CardContent</C> and <C>CardFooter</C>, the same as shadcn/ui.
      </p>
    ),
    rows: [
      {
        part: "Card",
        name: "size",
        type: '"default" | "sm"',
        def: '"default"',
        what: "How much room there is inside. sm has less padding and smaller gaps, and pulls the stitch closer to the edge (6px instead of 8px).",
      },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
    more: (
      <>
        <p>
          <C>CardAction</C> sits in the top right corner of the header, next to the title and description. There is no image part: put an{" "}
          <C>&lt;img&gt;</C> or <C>&lt;svg&gt;</C> straight inside the card, as in the picture example. The padding keeps it inside the stitch.
        </p>
        <p>
          In dark mode (the Quilted night theme) the card gets a soft shadow inside its bottom edge and a light glow near the top, so it looks puffy
          and quilted. In light mode it is flat denim with a drop shadow. You don&apos;t set anything for this.
        </p>
      </>
    ),
  },
  settings: {
    intro: (
      <p>
        Each card reads a few settings (CSS variables). Set them with a Tailwind class on <C>Card</C> and only that card changes. For example,{" "}
        <C>&lt;Card className=&quot;[--_stitch:white]&quot;&gt;</C> sews it with white thread.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color. The default is the theme thread color.", "[--_stitch:white]"],
      ["--_thread", "How thick the thread is", "[--_thread:2.5px]"],
      ["--_inset", "How far the stitch sits inside the edge. The default is 8px, or 6px with size=\"sm\".", "[--_inset:12px]"],
      ["--_radius", "How round the corners are. The card and its stitch both follow it.", "[--_radius:6px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Headings.</strong> <C>CardTitle</C> is a <C>&lt;div&gt;</C>, not a heading, so screen reader users can&apos;t jump to it. When a
      card is a section of its own, add <C>role=&quot;heading&quot;</C> and an <C>aria-level</C> that fits your page, as the first example does.
    </>,
    <>
      <strong>Pictures.</strong> Give an image that shows something an <C>alt</C> text (or <C>role=&quot;img&quot;</C> and an{" "}
      <C>aria-label</C> on an SVG). Use <C>alt=&quot;&quot;</C> when it is only decoration.
    </>,
    <><strong>The stitch</strong> is hidden from screen readers. It is only a drawing.</>,
    <><strong>No motion.</strong> Card has no animation, so there is nothing to turn off for reduced motion.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and the card gets a real 1px border, so you can
      still see its edge.
    </>,
  ],
} satisfies Guide
