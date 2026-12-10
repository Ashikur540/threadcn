import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import DialogBasic from "./basic"
import DialogFooterCancel from "./footer-cancel"
import DialogForm from "./form"
import DialogLongContent from "./long-content"
import DialogNoCloseButton from "./no-close-button"

export default {
  examples: [
    {
      slug: "basic",
      title: "Header and footer",
      description:
        "A title and a short description in `DialogHeader`, then your content, then the buttons in `DialogFooter`. Wrap a button in `DialogClose` so pressing it closes the dialog. On phones the footer buttons stack, with the main one on top.",
      Component: DialogBasic,
    },
    {
      slug: "form",
      title: "With a form",
      description:
        "Put a `Label` and an `Input` inside, like on any page. When the dialog opens, focus goes straight to the first field, so the customer can start typing.",
      Component: DialogForm,
    },
    {
      slug: "footer-cancel",
      title: "Footer Cancel button",
      description:
        "`showCloseButton` on `DialogFooter` adds a Cancel button for you. It is the dark denim button and it closes the dialog. Your own buttons go after it.",
      Component: DialogFooterCancel,
    },
    {
      slug: "long-content",
      title: "Long content",
      description:
        "A dialog never grows past the screen. When the content is taller, it scrolls inside the stitch, and the stitch and close X stay where they are.",
      Component: DialogLongContent,
    },
    {
      slug: "no-close-button",
      title: "Without the close X",
      description:
        "`showCloseButton={false}` on `DialogContent` hides the X in the corner. Keep at least one `DialogClose` button so there is still a clear way out. Escape and a click outside still close it.",
      Component: DialogNoCloseButton,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="dialog">
          All other props come from Base UI Dialog
        </BaseUiLink>
        , like <C>open</C>, <C>defaultOpen</C>, <C>onOpenChange</C>, <C>modal</C> and <C>disablePointerDismissal</C> on <C>Dialog</C>, and{" "}
        <C>initialFocus</C> and <C>finalFocus</C> on <C>DialogContent</C>.
      </p>
    ),
    rows: [
      {
        part: "DialogContent",
        name: "showCloseButton",
        type: "boolean",
        def: "true",
        what: "Shows the round close X in the top right corner.",
      },
      {
        part: "DialogFooter",
        name: "showCloseButton",
        type: "boolean",
        def: "false",
        what: "Adds a Cancel button that closes the dialog. Changed in threadcn: it is the dark denim (secondary) button. shadcn/ui adds an outline Close button.",
      },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win. Use sm:max-w-2xl on DialogContent for a wider box." },
    ],
    more: (
      <p>
        Any button can close the dialog: wrap it like <C>&lt;DialogClose render=&#123;&lt;Button /&gt;&#125;&gt;Save&lt;/DialogClose&gt;</C>. A
        plain <C>Button</C> inside the dialog does not close it.
      </p>
    ),
  },
  settings: {
    intro: (
      <p>
        The dialog box reads a few settings (CSS variables). Set them with a Tailwind class on <C>DialogContent</C> and only that dialog changes.
        For example, <C>&lt;DialogContent className=&quot;[--_stitch:white]&quot;&gt;</C> sews it with white thread. Alert Dialog, Sheet and
        Drawer read the same settings.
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
      <strong>Keyboard.</strong> Enter or Space on the trigger opens the dialog. Tab and Shift+Tab move between the buttons and fields inside
      it. Escape closes it.
    </>,
    <>
      <strong>Focus.</strong> When it opens, focus moves to the first thing you can Tab to inside the dialog (opened by touch, the box itself
      gets focus, so the phone keyboard does not pop up). While it is open, Tab stays inside the dialog. When it closes, focus goes back to
      the trigger.
    </>,
    <>
      <strong>Screen readers</strong> hear it as a dialog (Base UI gives it <C>role=&quot;dialog&quot;</C>). Its name is the{" "}
      <C>DialogTitle</C> and its description is the <C>DialogDescription</C>, so always add a title. The close X is read as &quot;Close&quot;,
      and the stitch is hidden from them.
    </>,
    <>
      <strong>The page behind.</strong> While it is open, the page behind is dimmed, does not scroll, and can&apos;t be clicked. A click on the
      dimmed part closes the dialog. To stop that, add <C>disablePointerDismissal</C> to <C>Dialog</C>, or use Alert Dialog.
    </>,
    <>
      <strong>Hiding the X.</strong> With <C>showCloseButton=&#123;false&#125;</C>, keep a <C>DialogClose</C> button inside. Base UI asks for
      one so people on touch screen readers can still get out.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the dialog and the dim layer appear and hide at once,
      without the fade and grow.
    </>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and the box gets a real 1px border, so you can
      still see its edge.
    </>,
  ],
} satisfies Guide
