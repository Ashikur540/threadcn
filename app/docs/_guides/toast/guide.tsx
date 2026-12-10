import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import ToastBasic from "./basic"
import ToastLongText from "./long-text"
import ToastTypes from "./types"
import ToastWithAction from "./with-action"

export default {
  examples: [
    {
      slug: "basic",
      title: "Show a toast",
      description:
        "Call `toast.add()` with a `title` and a `description`. Put `<Toaster />` once near the root of your app, like in your root layout. Then any button can call `toast.add()`. These docs do the same, so every example on this page shares one toast area.",
      Component: ToastBasic,
    },
    {
      slug: "types",
      title: "Types",
      description:
        "Set `type` to `success`, `info`, `warning` or `error` to pick the icon. `error` is also sewn in the error color. `toast.promise()` shows a `loading` toast with a Spinner, then turns it into `success` or `error` when the work is done.",
      Component: ToastTypes,
    },
    {
      slug: "with-action",
      title: "With an action button",
      description:
        "Pass `actionProps` to add a button, like Undo. Its `children` is the button text and `onClick` runs when it is pressed. The action does not close the toast by itself, so call `toast.close(id)`.",
      Component: ToastWithAction,
    },
    {
      slug: "long-text",
      title: "Long text",
      description:
        "Long text wraps and the toast grows taller. Give a long toast more time to read with `timeout`, here 10 seconds.",
      Component: ToastLongText,
    },
  ],
  props: {
    intro: (
      <>
        <p>
          Toasts take two steps. Put <C>&lt;Toaster /&gt;</C> once near the root of your app, for example in your root layout. Then call{" "}
          <C>toast.add(&#123; title, description, type &#125;)</C> from any click handler. Only mount one Toaster: two Toasters with the same
          manager each draw every toast, so you would see each one twice.
        </p>
        <p>
          Only what threadcn adds or changes is listed here.{" "}
          <BaseUiLink name="toast">
            All other options come from Base UI Toast
          </BaseUiLink>
          , like <C>timeout</C> (5000 ms by default, <C>0</C> keeps the toast open), <C>priority</C>, <C>actionProps</C> and <C>onClose</C>{" "}
          on <C>toast.add()</C>, the <C>limit</C> and <C>timeout</C> props on <C>Toaster</C>, and <C>toast.close()</C>, <C>toast.update()</C>{" "}
          and <C>toast.promise()</C>.
        </p>
      </>
    ),
    rows: [
      {
        part: "Toaster",
        name: "toastManager",
        type: "ToastManager",
        def: "toast",
        what: "Which manager the Toaster listens to. New in threadcn: it is the shared toast you import, so toast.add() works from any file. Pass one from createToastManager() for a second, separate set of toasts.",
      },
      {
        part: "toast.add()",
        name: "type",
        type: '"success" | "info" | "warning" | "error" | "loading"',
        def: "none",
        what: "Picks the small icon at the start. Base UI takes any word here; threadcn draws an icon for these five. error also sews the toast in the error color. loading shows a Spinner and stays until you change it.",
      },
      {
        part: "ToastAction",
        name: "render",
        type: "ReactElement",
        def: '<Button variant="secondary" size="sm" />',
        what: "What the action button is drawn as. Changed in threadcn: a small dark denim Button.",
      },
      {
        part: "ToastClose",
        name: "render",
        type: "ReactElement",
        def: '<Button variant="ghost" size="icon-xs" shape="round" />',
        what: "What the close button is drawn as. Changed in threadcn: a small round ghost Button with an X inside, named \"Close toast\".",
      },
      { part: "any part", name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
  },
  settings: {
    intro: (
      <p>
        Each toast reads a few settings (CSS variables). The ready <C>&lt;Toaster /&gt;</C> draws the toasts for you, so it has no place for a
        class on each toast. To change all of them, add a rule to your global CSS, like{" "}
        <C>[data-slot=&quot;toast&quot;] &#123; --_stitch: white; &#125;</C>. If you build your own list from the <C>Toast</C> parts, you can
        set a Tailwind class on <C>Toast</C> instead.
      </p>
    ),
    rows: [
      ["--_stitch", "Thread color. An error toast uses the error color instead.", "[--_stitch:white]"],
      ["--_thread", "How thick the thread is", "[--_thread:2.5px]"],
      ["--_inset", "How far the stitch sits inside the edge. The default is 6px.", "[--_inset:8px]"],
      ["--_radius", "How round the corners are. The stitch follows the same curve.", "[--_radius:8px]"],
    ],
  },
  accessibility: [
    <>
      <strong>Screen readers</strong> read each new toast out loud, without moving focus. The toast area is a live region (a part of the page
      that screen readers watch for changes) named &quot;Notifications&quot;, and it waits until the reader is done talking. For something
      urgent, like a failed payment, add <C>priority: &quot;high&quot;</C> and it is read out at once.
    </>,
    <>
      <strong>Keyboard.</strong> F6 jumps to the toasts. Tab moves between them and their buttons. Escape closes the toast that has focus.
      Shift+Tab from the toast area takes you back to where you were.
    </>,
    <>
      <strong>Time to read.</strong> A toast closes itself after 5 seconds. The timer stops while the mouse is over the toasts, while you are
      in them with F6, and while the browser window is in the background. Never put the only way to do something in a toast, because it goes
      away.
    </>,
    <><strong>Touch.</strong> Swipe a toast down or to the right to close it.</>,
    <>
      <strong>Focus ring.</strong> A toast that has keyboard focus shows a gold ring. It is an outline, not a shadow, so a shadow class does not
      remove it.
    </>,
    <><strong>Reduced motion.</strong> If the visitor turns motion off in their system, toasts appear and leave in place, without sliding.</>,
    <>
      <strong>High contrast mode.</strong> In Windows high contrast mode the stitch is hidden and each toast gets a real 1px border. An error
      toast gets a thicker double border.
    </>,
  ],
} satisfies Guide
