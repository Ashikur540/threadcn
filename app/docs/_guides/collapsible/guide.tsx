import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import CollapsibleControlled from "./controlled"
import CollapsibleShowMore from "./show-more"

export default {
  examples: [
    {
      slug: "show-more",
      title: "Show more",
      description:
        "The first lines are always there. The rest sits in `CollapsibleContent` and shows when you press the trigger. The trigger is a ghost `Button` (through `render`), and the `data-panel-open` attribute flips the arrow and swaps the words.",
      Component: CollapsibleShowMore,
    },
    {
      slug: "controlled",
      title: "Control it from your code",
      description:
        "Keep the open state in `useState` and pass `open` and `onOpenChange`. Now other parts of the page can read it, and another button can close it.",
      Component: CollapsibleControlled,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props.{" "}
          <BaseUiLink name="collapsible">
            All props come from Base UI Collapsible
          </BaseUiLink>
          . The ones you need most: <C>defaultOpen</C>, <C>open</C>, <C>onOpenChange</C> and <C>disabled</C> on <C>Collapsible</C>, and{" "}
          <C>render</C> on <C>CollapsibleTrigger</C> to turn it into a threadcn <C>Button</C>.
        </p>
        <p>
          <strong>It has no look of its own.</strong> There is no CSS file. The three parts are a <C>&lt;div&gt;</C>, a <C>&lt;button&gt;</C> and a{" "}
          <C>&lt;div&gt;</C>, and they show only the classes you give them. That is on purpose: you decide what the trigger and the hidden part look
          like. It also does not slide open; the hidden part just appears.
        </p>
        <p>
          Base UI gives you hooks to style each state. The trigger gets <C>data-panel-open</C> while it is open (the first example uses it to flip
          the arrow and swap the words). The panel gets <C>data-open</C> or <C>data-closed</C>, and its height as the CSS variable{" "}
          <C>--collapsible-panel-height</C> if you want to animate it.
        </p>
      </>
    ),
  },
  accessibility: [
    <><strong>Keyboard.</strong> The trigger is a real <C>&lt;button&gt;</C>. Tab moves to it, and Enter or Space opens or closes the panel.</>,
    <>
      <strong>Screen readers</strong> hear the trigger as a button that is expanded or collapsed. Base UI sets <C>aria-expanded</C>, and
      while it is open, <C>aria-controls</C> points at the panel.
    </>,
    <>
      <strong>Clear words.</strong> Name the trigger after what it shows, like &quot;Show care details&quot;. If it is only an icon, give it an{" "}
      <C>aria-label</C>.
    </>,
    <>
      <strong>Find in page.</strong> A closed panel is taken out of the page, so the browser&apos;s find (Ctrl+F or ⌘ F) can&apos;t see its
      words. Add <C>hiddenUntilFound</C> to <C>CollapsibleContent</C> and the browser can find them and open the panel.
    </>,
    <>
      <strong>Motion and high contrast mode.</strong> Collapsible adds no animation and no colors, so there is nothing to turn off. If you add
      a slide, wrap it in <C>motion-safe:</C> or add <C>motion-reduce:transition-none</C>.
    </>,
  ],
} satisfies Guide
