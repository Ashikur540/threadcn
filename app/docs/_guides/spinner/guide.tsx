import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import SpinnerInButton from "./in-button"
import SpinnerSizes from "./sizes"

export default {
  examples: [
    {
      slug: "sizes",
      title: "Size and color",
      description:
        "There is no `size` prop. The Spinner is 16px (`size-4`) and you change it with a `size-` class. It draws in the text color around it, so a `text-` class changes its color, like the gold one here.",
      Component: SpinnerSizes,
    },
    {
      slug: "in-button",
      title: "Inside a button",
      description:
        "Press Save address. While the work runs, the button shows a Spinner, says what it is doing, and is disabled so it can't be pressed twice. `focusableWhenDisabled` keeps keyboard focus on it. The words already say what is happening, so the Spinner gets `aria-hidden=\"true\"`. An icon-only button needs its own `aria-label` instead.",
      Component: SpinnerInButton,
    },
  ],
  props: {
    intro: (
      <p>
        threadcn adds no props. Spinner is a plain <C>&lt;svg&gt;</C> (not a Base UI part), so every normal SVG attribute works on it, like{" "}
        <C>className</C> and <C>aria-label</C>. The dashes in the ring use the same stitch rhythm as every other stitch in threadcn.
      </p>
    ),
  },
  accessibility: [
    <>
      <strong>Its screen reader label.</strong> The Spinner has <C>role=&quot;status&quot;</C> and <C>aria-label=&quot;Loading&quot;</C>, so
      screen readers call it &quot;Loading&quot;. Pass your own <C>aria-label</C> to say more, like <C>aria-label=&quot;Saving&quot;</C>: it
      replaces the default.
    </>,
    <>
      <strong>Inside a button with words,</strong> the Spinner&apos;s label becomes part of the button&apos;s name. A button with a Spinner and
      the word &quot;Saving&quot; is read as &quot;Loading Saving&quot;. Add <C>aria-hidden=&quot;true&quot;</C> to the Spinner there, so
      only the words are read. On a button with no words, put an <C>aria-label</C> on the button, like{" "}
      <C>aria-label=&quot;Loading repairs&quot;</C>, and hide the Spinner the same way.
    </>,
    <>
      <strong>Disabled while loading.</strong> Disable the button so it can&apos;t be pressed twice. With <C>focusableWhenDisabled</C> (a
      Base UI Button prop) keyboard focus stays on the button instead of jumping away.
    </>,
    <>
      <strong>Reduced motion.</strong> The turning is the Tailwind class <C>motion-safe:animate-spin</C>. If the visitor turns motion off in
      their system, the ring stays still, so pair it with words like &quot;Saving&quot; that say what is happening.
    </>,
  ],
} satisfies Guide
