import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import SkeletonCard from "./card"
import SkeletonList from "./list"

export default {
  examples: [
    {
      slug: "card",
      title: "A card while it loads",
      description:
        "A Skeleton holds the place of content that is still loading, so the layout is ready before the data is. Here a review card waits: a circle for the avatar, then lines for the name and the text. Shape each one with Tailwind classes. The pulse stops when the visitor asks their system for less motion.",
      Component: SkeletonCard,
    },
    {
      slug: "list",
      title: "A list",
      description:
        "Repeat one row shape for a list, like these orders: a square for the photo, two lines for the name and size, and a short one for the price.",
      Component: SkeletonList,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props. Skeleton is a plain <C>&lt;div&gt;</C> (not a Base UI part), so{" "}
          <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div">
            every normal div attribute works
          </ExternalLink>
          . Give it its size and shape with Tailwind classes, like <C>h-4 w-40</C> for a line or <C>size-12 rounded-full</C> for an avatar. The
          corners are 10px round unless you change them.
        </p>
        <p>
          Its color comes from the text color around it (<C>currentColor</C>), with a faint dashed basting stitch just inside the edge. So it shows
          up on the denim, on a card and on a cream panel, with no extra class.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Screen readers find nothing in it.</strong> A Skeleton is an empty box. Add a short hidden text near it, like{" "}
      <C>&lt;span className=&quot;sr-only&quot;&gt;Loading your orders&lt;/span&gt;</C>, so people who can&apos;t see the page know it is
      loading. Both examples above do this.
    </>,
    <>
      <strong>Keep the layout steady.</strong> Make each Skeleton about the size of the content that will replace it. Then nothing jumps when
      the real content arrives.
    </>,
    <>
      <strong>Reduced motion.</strong> The gentle pulse is the Tailwind class <C>motion-safe:animate-pulse</C>. If the visitor turns motion
      off in their system, it never starts, and the Skeleton stays still.
    </>,
  ],
} satisfies Guide
