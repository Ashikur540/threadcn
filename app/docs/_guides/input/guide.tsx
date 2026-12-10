import { BaseUiLink } from "../../_ui/guide-notes"
import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import InputDisabled from "./disabled"
import InputHelperText from "./helper-text"
import InputStates from "./states"
import InputTypes from "./types"

export default {
  examples: [
    {
      slug: "states",
      title: "States",
      description:
        "Every look an input can have, side by side. Use `aria-invalid` for errors and `aria-describedby` to link the message or hint to the field.",
      Component: InputStates,
    },
    {
      slug: "helper-text",
      title: "With a label and helper text",
      description: "A label on top and a short hint below. Use a hint when people need to know something before they type.",
      Component: InputHelperText,
    },
    {
      slug: "types",
      title: "Types",
      description: "Set `type` like on any input. Email, password, number, search and file all get the same cream canvas.",
      Component: InputTypes,
    },
    {
      slug: "disabled",
      title: "Disabled",
      description: "A disabled input fades and can't be clicked or reached with Tab. Use it for a value people can see but not change right now.",
      Component: InputDisabled,
    },
  ],
  props: {
    intro: (
      <p>
        threadcn adds no props. Input is Base UI&apos;s Input, which draws a normal <C>&lt;input&gt;</C>, so{" "}
        <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input">
          every normal input attribute works
        </ExternalLink>
        , like <C>type</C>, <C>placeholder</C>, <C>disabled</C> and <C>required</C>. Base UI adds a few more, like <C>onValueChange</C>, see{" "}
        <BaseUiLink name="input">
          Base UI Input
        </BaseUiLink>
        . One small change: <C>className</C> takes a plain string. Base UI also accepts a function there; threadcn does not.
      </p>
    ),
  },
  accessibility: [
    <>
      <strong>Give it a name.</strong> Put a <C>Label</C> next to it with <C>htmlFor</C> set to the input&apos;s <C>id</C>. Screen readers then
      read the label, and clicking the label puts the cursor in the field. A placeholder is not a label: it disappears when you type.
    </>,
    <><strong>Keyboard.</strong> It is a real <C>&lt;input&gt;</C>, so Tab moves to it and typing works as usual.</>,
    <>
      <strong>Helper text.</strong> Give the hint an <C>id</C> and point to it with <C>aria-describedby</C> on the input. Screen readers read it
      after the label.
    </>,
    <>
      <strong>Errors.</strong> Add <C>aria-invalid=&quot;true&quot;</C>. Screen readers say the field is invalid, and the dashed stitch turns into
      a solid red edge. Link the message with <C>aria-describedby</C> so it is read out too. For the message text, use{" "}
      <C>text-(--tx-invalid)</C>, the shared error color: a test checks that it is easy to read on the fabric.
    </>,
    <>
      <strong>Focus ring.</strong> When you reach the field with the keyboard, the dashed stitch gets darker and a gold ring shows around the
      edge. The ring is a shadow, so a <C>shadow-*</C> class can remove it, but the darker stitch still shows where you are.
    </>,
    <><strong>Placeholder.</strong> The placeholder is lighter than typed text but still passes the WCAG AA contrast check. A test checks this.</>,
    <>
      <strong>Disabled.</strong> A disabled field fades and shows a not-allowed cursor. The browser skips it when you press Tab and does not send
      its value with the form.
    </>,
    <><strong>Reduced motion.</strong> If the visitor turns motion off in their system, the stitch and ring change at once, with no fade.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode shadows disappear, so focus shows as a thick solid outline in the system
      highlight color, and an error shows as a double line. The two look different, so you can tell them apart.
    </>,
  ],
} satisfies Guide
