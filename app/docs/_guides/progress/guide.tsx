import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import ProgressLive from "./live"
import ProgressValueExample from "./value"
import ProgressWithLabel from "./with-label"

export default {
  examples: [
    {
      slug: "value",
      title: "A value",
      description: "Set `value` from 0 to 100 and the gold patch fills that much of the strap. With no label on screen, give it an `aria-label`.",
      Component: ProgressValueExample,
    },
    {
      slug: "with-label",
      title: "With a label and the number",
      description:
        "`ProgressLabel` names the bar and `ProgressValue` shows the number, as a percent by default. Set `max` for steps, and pass a function to `ProgressValue` (and to `getAriaValueText` for screen readers) to show your own words.",
      Component: ProgressWithLabel,
    },
    {
      slug: "live",
      title: "Filling up",
      description: "Change `value` and the fill slides to the new spot. Here a timer adds 10 every 0.4 seconds until it reaches 100.",
      Component: ProgressLive,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props, and the parts match shadcn/ui. One thing differs from bare Base UI: <C>Progress</C> already draws the track and
          the fill inside it, so you only add <C>ProgressLabel</C> and <C>ProgressValue</C> when you want them.{" "}
          <BaseUiLink name="progress">All props come from Base UI Progress</BaseUiLink>, like <C>value</C>, <C>min</C>, <C>max</C>,{" "}
          <C>format</C> and <C>getAriaValueText</C>. <C>ProgressValue</C> also takes a function as its child, to show your own text instead of a
          percent.
        </p>
        <p>
          <C>value</C> is required. <C>value=&#123;null&#125;</C> means &quot;we don&apos;t know how far yet&quot; (indeterminate). Screen readers
          hear that, but threadcn draws no moving bar for it: the strap just shows empty. For that case, a Spinner is often clearer.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Screen readers</strong> hear a progress bar with its name and its value. Base UI gives it{" "}
      <C>role=&quot;progressbar&quot;</C> with <C>aria-valuenow</C>, <C>aria-valuemin</C>, <C>aria-valuemax</C> and{" "}
      <C>aria-valuetext</C>. Use <C>getAriaValueText</C> when a percent is not the right words, like &quot;Step 3 of 5&quot;.
    </>,
    <>
      <strong>Give it a name.</strong> <C>ProgressLabel</C> names the bar for you. Without a label, add an <C>aria-label</C>, like{" "}
      <C>aria-label=&quot;Repair progress&quot;</C>.
    </>,
    <><strong>The number is read once.</strong> <C>ProgressValue</C> is hidden from screen readers, because the bar already says its value.</>,
    <>
      <strong>Changes are not read out on their own.</strong> It is not a live region (a part of the page that screen readers watch for
      changes). A screen reader hears the new value when the person moves to the bar. To tell people the work is done, show a message, like a
      toast.
    </>,
    <>
      <strong>Reduced motion.</strong> The fill slides to each new value. If the visitor turns motion off in their system, it jumps there at
      once.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the strap gets a 1px border and the fill is drawn in the system
      highlight color, so you can still see how far it is.
    </>,
  ],
} satisfies Guide
