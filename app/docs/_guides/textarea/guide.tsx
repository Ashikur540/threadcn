import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import TextareaCharacterHint from "./character-hint"
import TextareaHeight from "./height"
import TextareaStates from "./states"

export default {
  examples: [
    {
      slug: "states",
      title: "States",
      description:
        "Every look a textarea can have, side by side. They match Input, so a form with both looks the same.",
      Component: TextareaStates,
    },
    {
      slug: "character-hint",
      title: "With a character count",
      description:
        "`maxLength` stops typing at the limit, and the count below tells people how much room is left. The count is linked with `aria-describedby`.",
      Component: TextareaCharacterHint,
    },
    {
      slug: "height",
      title: "Height",
      description:
        "By default the textarea grows as you type, and you can drag its corner to make it taller. For a box that never changes size, add `field-sizing-fixed resize-none` and set `rows`. Longer text then scrolls inside it.",
      Component: TextareaHeight,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props. Textarea is a plain <C>&lt;textarea&gt;</C> (not a Base UI part), so{" "}
          <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea">
            every normal textarea attribute works
          </ExternalLink>
          , like <C>rows</C>, <C>maxLength</C>, <C>disabled</C> and <C>required</C>.
        </p>
        <p>
          Two things differ from a bare textarea. It grows with its text (the CSS <C>field-sizing: content</C> rule), starting at 92px tall
          (about three lines). And people can drag its corner to make it taller (<C>resize-y</C>). For a fixed height, add{" "}
          <C>className=&quot;field-sizing-fixed resize-none&quot;</C> and set <C>rows</C>, like the Height example above.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Give it a name.</strong> Put a <C>Label</C> next to it with <C>htmlFor</C> set to the textarea&apos;s <C>id</C>. A placeholder is
      not a label: it disappears when you type.
    </>,
    <>
      <strong>Keyboard.</strong> It is a real <C>&lt;textarea&gt;</C>. Tab moves to it, Enter starts a new line, and Tab moves on to the next
      field.
    </>,
    <>
      <strong>Hints and counters.</strong> Give the hint an <C>id</C> and point to it with <C>aria-describedby</C>, so screen readers read it
      after the label.
    </>,
    <>
      <strong>Errors.</strong> Add <C>aria-invalid=&quot;true&quot;</C>. Screen readers say the field is invalid, and the dashed stitch turns into
      a solid red edge. Link the message with <C>aria-describedby</C>. For the message text, use <C>text-(--tx-invalid)</C>, the shared error
      color: a test checks that it is easy to read on the fabric.
    </>,
    <>
      <strong>Focus ring.</strong> Textarea shares its look with Input. With the keyboard, the dashed stitch gets darker and a gold ring shows
      around the edge.
    </>,
    <><strong>Reduced motion.</strong> If the visitor turns motion off in their system, the stitch and ring change at once, with no fade.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode focus shows as a thick solid outline in the system highlight color, and
      an error shows as a double line.
    </>,
  ],
} satisfies Guide
