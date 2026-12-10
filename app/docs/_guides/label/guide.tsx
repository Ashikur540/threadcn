import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import LabelDisabled from "./disabled"
import LabelRequired from "./required"
import LabelWithCheckbox from "./with-checkbox"
import LabelWithInput from "./with-input"

export default {
  examples: [
    {
      slug: "with-input",
      title: "Next to an input",
      description: "Set `htmlFor` to the input's `id`. Clicking the label then puts the cursor in the field.",
      Component: LabelWithInput,
    },
    {
      slug: "required",
      title: "Required field",
      description:
        "The `*` is for sighted people, so it is hidden from screen readers. The `required` attribute on the input tells screen readers instead.",
      Component: LabelRequired,
    },
    {
      slug: "with-checkbox",
      title: "Wrapping a checkbox",
      description: "Put the checkbox inside the label. The whole line becomes clickable, and the text becomes the checkbox's name.",
      Component: LabelWithCheckbox,
    },
    {
      slug: "disabled",
      title: "On a disabled field",
      description: "The label fades by itself when its field is disabled: above an input, wrapped around a checkbox, or after a switch. Wrapped, only the text fades, so the box isn't faded twice.",
      Component: LabelDisabled,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props. Label is a plain <C>&lt;label&gt;</C> (not a Base UI part), so{" "}
          <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label">
            every normal label attribute works
          </ExternalLink>
          . The one you need most is <C>htmlFor</C>: set it to the <C>id</C> of the field.
        </p>
        <p>
          It has no color of its own. It takes the text color of whatever it sits on, so it is light on the denim and dark on a cream panel. It lays
          out its children in a row with a small gap, so a box and its text, or a word and a * marker, line up on their own.
        </p>
        <p>
          It fades by itself when its field is disabled, so you don&apos;t add anything. That works when the label sits right before the field, right
          after a checkbox, radio or switch, around one of them, or inside a wrapper marked <C>data-disabled=&quot;true&quot;</C> with the <C>group</C> class (the shadcn/ui way).
          Wrapped around a checkbox, radio or switch, only the text fades, because the control fades on its own.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Linking.</strong> With <C>htmlFor</C> pointing at the field&apos;s <C>id</C>, screen readers read the label when the field gets
      focus, and clicking the label focuses the field. A bigger click area helps on phones.
    </>,
    <>
      <strong>Wrapping.</strong> For Checkbox and RadioGroupItem, put the box inside the Label. Base UI links them, so clicking the text ticks
      the box and screen readers read the text as its name.
    </>,
    <>
      <strong>Required fields.</strong> Screen readers may read a * as &quot;star&quot; or skip it, so it does not tell them the field is required. Hide it with{" "}
      <C>aria-hidden=&quot;true&quot;</C> and put <C>required</C> on the field: screen readers then say &quot;required&quot;. Checkbox and
      RadioGroup also take <C>required</C>, and Base UI turns it into <C>aria-required</C> for you. Say what * means somewhere on the form.
    </>,
    <><strong>No motion.</strong> Label has no animation and no CSS file, so there is nothing to turn off for reduced motion.</>,
  ],
} satisfies Guide
