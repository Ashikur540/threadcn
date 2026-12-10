import { C, ExternalLink, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import KbdGroupExample from "./group"
import KbdInText from "./in-text"
import KbdSingle from "./single"

export default {
  examples: [
    {
      slug: "single",
      title: "Single keys",
      description:
        "Put the key name inside `Kbd`. For an icon, hide the SVG from screen readers and add the key name in an `sr-only` span.",
      Component: KbdSingle,
    },
    {
      slug: "in-text",
      title: "A shortcut in a sentence",
      description: "Keys sit in a line of text like a word. `KbdGroup` keeps the keys of one shortcut, like ⌘ K, together.",
      Component: KbdInText,
    },
    {
      slug: "group",
      title: "A list of shortcuts",
      description:
        'One `KbdGroup` per shortcut. A "+" between the keys makes it clear they are pressed together.',
      Component: KbdGroupExample,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          threadcn adds no props. Kbd is plain HTML, not a Base UI part. <C>Kbd</C> and <C>KbdGroup</C> both render a{" "}
          <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/kbd">
            <C>&lt;kbd&gt;</C> element
          </ExternalLink>
          , so all its normal attributes work, like <C>title</C> and <C>className</C>.
        </p>
        <p>
          <C>Kbd</C> is one key cap: cream, with a small edge under it like a button. <C>KbdGroup</C> lines up several keys in a row with a small gap,
          for a shortcut like ⌘ K. An SVG icon inside a key is sized for you. A key can&apos;t be clicked or selected: it is a label, not a button.
        </p>
      </>
    ),
  },
  accessibility: [
    <>
      <strong>Meaning.</strong> <C>&lt;kbd&gt;</C> marks text as a key the visitor types. Screen readers read the text inside it as normal, so
      the key name is what they hear.
    </>,
    <>
      <strong>Symbols.</strong> Keys like ⌘, ⇧ and ⌥ may not be read the way you expect, or may be skipped. Where it matters, write the name in
      words (Cmd, Shift, Option) or add hidden words with <C>sr-only</C>, as the arrow key in the first example does.
    </>,
    <>
      <strong>Icons.</strong> An icon on its own says nothing to a screen reader. Hide the SVG with <C>aria-hidden=&quot;true&quot;</C> and put
      the key name in an <C>sr-only</C> span next to it.
    </>,
    <>
      <strong>Not a control.</strong> A Kbd does not do anything when pressed or clicked. If a shortcut matters, also give people a button or
      link that does the same thing.
    </>,
    <><strong>No motion.</strong> Kbd has no animation, so there is nothing to turn off for reduced motion.</>,
    <><strong>High contrast mode.</strong> In Windows high contrast mode each key gets a real 1px border, so it still looks like a key.</>,
  ],
} satisfies Guide
