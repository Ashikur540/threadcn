import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import AlertDialogDestructive from "./destructive"
import AlertDialogSmall from "./small"

export default {
  examples: [
    {
      slug: "destructive",
      title: "Confirm before you cancel",
      description:
        "Use it before a step you can't undo. A click outside does not close it, so the customer has to choose. `AlertDialogCancel` closes it. `AlertDialogAction` does not close by itself, so the example sets `open` to false after the work is done.",
      Component: AlertDialogDestructive,
    },
    {
      slug: "small",
      title: "Small",
      description:
        '`size="sm"` makes a narrow box for a short question. The two footer buttons sit side by side and share the width equally, also on phones.',
      Component: AlertDialogSmall,
    },
  ],
  sections: [
    {
      place: "before-props",
      id: "when-to-use",
      title: "Alert Dialog or Dialog?",
      body: (
        <>
          <p>
            Both open a box over a dimmed page. The difference is how you get out.
          </p>
          <List>
            <li>
              <strong>Alert Dialog</strong> asks a question that needs an answer. A click on the dimmed page does nothing, and there is no close X. You
              leave by picking a button, or by pressing Escape. Use it before something you can&apos;t undo, like cancelling a repair or deleting a
              saved address.
            </li>
            <li>
              <strong>Dialog</strong> is for everything else: a form, details, a message. A click outside, the X or Escape closes it, and nothing is
              lost.
            </li>
          </List>
          <p>
            Base UI makes this rule for you: an Alert Dialog is always modal, and you can&apos;t turn the outside click back on.
          </p>
        </>
      ),
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="alert-dialog">
          All other props come from Base UI Alert Dialog
        </BaseUiLink>
        , like <C>open</C>, <C>defaultOpen</C> and <C>onOpenChange</C> on <C>AlertDialog</C>, and <C>initialFocus</C> and <C>finalFocus</C> on{" "}
        <C>AlertDialogContent</C>.
      </p>
    ),
    rows: [
      {
        part: "AlertDialogContent",
        name: "size",
        type: '"default" | "sm"',
        def: '"default"',
        what: "sm makes a narrow box, and the two footer buttons sit side by side at the same width. Same values as shadcn/ui.",
      },
      {
        part: "AlertDialogCancel",
        name: "variant",
        type: "Button variants",
        def: '"secondary"',
        what: "Changed in threadcn: the button that backs out is the dark denim (secondary) button. shadcn/ui uses outline.",
      },
      { part: "AlertDialogCancel", name: "size", type: "Button sizes", def: '"default"', what: "Button size of the back-out button." },
      {
        part: "AlertDialogAction",
        name: "all Button props",
        type: "Button props",
        def: "none",
        what: "It is a threadcn Button, so it takes variant, size and onClick. It does not close the dialog by itself.",
      },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
    more: (
      <p>
        <C>AlertDialogCancel</C> closes the dialog. <C>AlertDialogAction</C> does not, so you can run your work first. Control the dialog with{" "}
        <C>open</C> and <C>onOpenChange</C>, and set <C>open</C> to false when the work is done, like the examples above. <C>AlertDialogMedia</C>{" "}
        is a cream circle for an icon above the title.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        The box reads a few settings (CSS variables). Set them with a Tailwind class on <C>AlertDialogContent</C> and only that box changes. For
        example, <C>&lt;AlertDialogContent className=&quot;[--_stitch:white]&quot;&gt;</C> sews it with white thread.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color", "[--_stitch:white]"],
      ["--_thread", "How thick the thread is", "[--_thread:2.5px]"],
      ["--_inset", "How far the stitch sits inside the edge. The default is 8px.", "[--_inset:12px]"],
      ["--_radius", "How round the corners are. The stitch follows the same curve.", "[--_radius:8px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Keyboard.</strong> Enter or Space on the trigger opens it. Tab and Shift+Tab move between the buttons. Escape closes it, the same
      as the Cancel button.
    </>,
    <>
      <strong>Focus.</strong> When it opens, focus moves to the first button in the footer, which is the Cancel button in these examples. So a
      quick Enter backs out instead of doing the risky thing. Tab stays inside while it is open, and focus goes back to the trigger when it
      closes.
    </>,
    <>
      <strong>Screen readers</strong> hear it as an alert dialog (Base UI gives it <C>role=&quot;alertdialog&quot;</C>), so they know it
      needs an answer. Its name is the <C>AlertDialogTitle</C> and its description is the <C>AlertDialogDescription</C>. The stitch is hidden
      from them.
    </>,
    <><strong>The page behind</strong> is dimmed, does not scroll, and can&apos;t be clicked while it is open.</>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the box and the dim layer appear and hide at once,
      without the fade and grow.
    </>,
    <><strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and the box gets a real 1px border.</>,
  ],
} satisfies Guide
