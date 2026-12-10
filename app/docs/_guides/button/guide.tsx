import { BaseUiLink } from "../../_ui/guide-notes"
import { C, List } from "../../_ui/page-shell"
import type { Guide } from "../types"
import ButtonAsLink from "./as-link"
import ButtonCustom from "./custom"
import ButtonDisabled from "./disabled"
import ButtonLoading from "./loading"
import ButtonSizes from "./sizes"
import ButtonVariants from "./variants"
import ButtonWithIcon from "./with-icon"

export default {
  examples: [
    {
      slug: "variants",
      title: "Variants",
      description:
        "Seven looks. The patch buttons (`default`, `secondary`, `destructive`, `leather`) sit up off the fabric and sink when pressed. The flat ones (`outline`, `ghost`, `link`) take the text color of whatever they sit on.",
      Component: ButtonVariants,
    },
    {
      slug: "sizes",
      title: "Sizes",
      description: "`xs`, `sm`, `default` and `lg` for buttons with text. `icon` makes a square button for a single icon.",
      Component: ButtonSizes,
    },
    {
      slug: "with-icon",
      title: "With an icon",
      description: 'Put any SVG icon before the text and the button sizes it. For a round icon button, add `shape="round"` and an `aria-label`.',
      Component: ButtonWithIcon,
    },
    {
      slug: "disabled",
      title: "Disabled",
      description: "A disabled button fades to half strength and does not sink.",
      Component: ButtonDisabled,
    },
    {
      slug: "loading",
      title: "Loading",
      description:
        "There is no `loading` prop. Put a Spinner inside and disable the button while the work runs. Give the Spinner `aria-hidden=\"true\"`, since the button's words already say what is happening. The Spinner only turns when the visitor allows motion.",
      Component: ButtonLoading,
    },
    {
      slug: "as-link",
      title: "As a link",
      description:
        "For a link that looks like a button, use `buttonVariants()` on the link and put a `<Stitch />` inside it. `buttonVariants` also works in server components.",
      Component: ButtonAsLink,
    },
    {
      slug: "custom",
      title: "Change the look of one button",
      description:
        "You don't need to edit `button.tsx`. Each button reads a few settings (CSS variables). Set them with a Tailwind class and only that button changes. The table below lists them.",
      Component: ButtonCustom,
    },
  ],
  props: {
    intro: (
      <p>
        Only what threadcn adds or changes is listed here.{" "}
        <BaseUiLink name="button">
          All other props come from Base UI Button
        </BaseUiLink>
        , like <C>disabled</C>, <C>render</C> and <C>focusableWhenDisabled</C>.
      </p>
    ),
    rows: [
      {
        name: "variant",
        type: '"default" | "secondary" | "destructive" | "leather" | "outline" | "ghost" | "link"',
        def: '"default"',
        what: "The look. leather is new in threadcn; the rest match shadcn/ui.",
      },
      {
        name: "size",
        type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
        def: '"default"',
        what: "Height and padding. The icon sizes make a square for a single icon.",
      },
      { name: "shape", type: '"default" | "round"', def: '"default"', what: "New in threadcn. round makes a circle; use it with an icon size." },
      { name: "className", type: "string", def: "none", what: "Your own Tailwind classes. If they clash with a built-in style, yours win." },
    ],
  },
  settings: {
    intro: (
      <p>
        The Change the look of one button example above uses these. Set them with a Tailwind class like <C>[--_bg:#5f7f43]</C>, and only that button
        changes. To change every button at once, set the shared colors instead (like <C>--tx-patch</C>) on <C>:root</C>.
      </p>
    ),
    rows: [
      ["--_bg", "Patch color"],
      ["--_fg", "Text color"],
      ["--_edge", "Color of the edge you see under the patch"],
      ["--_lift", "How high the patch sits, and so how far it sinks when pressed"],
      ["--_shadow", "The soft shadow under the patch"],
      ["--_stitch", "Thread color"],
      ["--_thread", "How thick the thread is"],
      ["--_inset", "How far the stitch sits inside the edge"],
      ["--_radius", "How round the corners are"],
    ],
  },
  accessibility: [
    <><strong>Keyboard.</strong> It is a real <C>&lt;button&gt;</C> from Base UI. Tab moves to it, and Enter or Space presses it.</>,
    <>
      <strong>Focus ring.</strong> When you reach the button with the keyboard, a clear gold ring shows around it. It is an outline, not a shadow,
      so removing the shadow with a class does not remove it, and it still shows in high contrast mode.
    </>,
    <>
      <strong>Reduced motion.</strong> If the visitor turns motion off in their system, the button does not sink when pressed. It changes color
      instead.
    </>,
    <><strong>High contrast mode.</strong> In Windows high contrast mode a real 1px border shows, so the button keeps its shape.</>,
    <>
      <strong>Icon-only buttons</strong> need an <C>aria-label</C>, like <C>aria-label=&quot;Save to wishlist&quot;</C>. The stitch is hidden
      from screen readers.
    </>,
    <>
      <strong>Contrast.</strong> Text on every button is easy to read: it passes the WCAG AA contrast check (the common rule for how readable text must be), also in the darker hover color. A test
      checks this.
    </>,
  ],
} satisfies Guide
