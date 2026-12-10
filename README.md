<p align="center">
  <a href="https://threadcn.vercel.app">
    <img src="app/icon.svg" alt="threadcn logo" width="80" height="80">
  </a>
</p>

<h1 align="center">threadcn</h1>

<p align="center">
  Stitched, fabric-style components for shadcn/ui.
  <br />
  <a href="https://threadcn.vercel.app"><strong>threadcn.vercel.app</strong></a>
  <br />
  <br />
  <a href="https://threadcn.vercel.app/docs">Docs</a>
  &middot;
  <a href="https://threadcn.vercel.app/docs/components">Components</a>
  &middot;
  <a href="https://github.com/Ashikur540/threadcn/issues/new?template=bug_report.yml">Report a bug</a>
  &middot;
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <a href="https://github.com/Ashikur540/threadcn/releases"><img src="https://img.shields.io/github/v/release/Ashikur540/threadcn?color=e1a73e" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2b4a74" alt="MIT license"></a>
  <a href="https://threadcn.vercel.app/docs/components"><img src="https://img.shields.io/badge/components-40-e1a73e" alt="40 components"></a>
  <a href="https://github.com/Ashikur540/threadcn/stargazers"><img src="https://img.shields.io/github/stars/Ashikur540/threadcn?color=2b4a74" alt="GitHub stars"></a>
  <a href="CODE_OF_CONDUCT.md"><img src="https://img.shields.io/badge/Contributor%20Covenant-2.1-2b4a74" alt="Contributor Covenant 2.1"></a>
</p>

<a href="https://threadcn.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.jpg">
    <img src=".github/assets/hero-light.jpg" alt="The threadcn home page: a quilt of stitched components, including buttons, a checkbox, a switch, tabs, a slider and a progress bar." width="100%">
  </picture>
</a>

## About threadcn

threadcn is a set of 40 components that look sewn from cloth. They have the same names and props as [shadcn/ui](https://ui.shadcn.com), so you can switch to them without learning anything new. Underneath they use [Base UI](https://base-ui.com), and they are styled with Tailwind CSS v4.

Like shadcn/ui, threadcn is not a package you install from npm. The shadcn CLI copies each component into your project, so the code is yours to read and change.

### Why threadcn

- **The same API as shadcn/ui.** Same component names, parts and props. Code you wrote for shadcn/ui keeps working.
- **You own the code.** Every component lands in your `components/ui` folder, ready to edit.
- **Two looks, one set of components.** Light mode is Denim. Dark mode is Quilted night, a padded cloth sewn with white thread. Both use the `dark` class, the same one shadcn/ui uses.
- **Easy to restyle.** Your Tailwind classes always win. Each component also has settings you change with one class, like `[--_stitch:white]` for white thread. Want wool, knit or your own brand colors? A fabric is just a set of design tokens, so you can make your own without touching component code.
- **Accessible.** Works with the keyboard, screen readers, Windows high contrast mode and reduced motion. Every text color passes WCAG AA contrast (the common rule for readable text), and a test checks it.

### Built with

- [Base UI](https://base-ui.com) for behavior and accessibility
- [Tailwind CSS v4](https://tailwindcss.com) for styling
- [shadcn CLI](https://ui.shadcn.com/docs/cli) registry for installing
- [Next.js](https://nextjs.org) for the docs site, tested with [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com)

## Getting started

### Requirements

A React project with shadcn/ui and Tailwind CSS v4 set up. Starting fresh? Run `npx shadcn init` first.

### Install

1. Add the threadcn registry to your `components.json`. You only do this once.

   ```json
   "registries": {
     "@threadcn": "https://threadcn.vercel.app/r/{name}.json"
   }
   ```

2. Add any component. The threadcn parts and styles it needs come with it.

   ```bash
   npx shadcn add @threadcn/button
   ```

3. Put the fabric on your page.

   ```tsx
   <body className="tx-fabric">{children}</body>
   ```

### Use it

Import and use it like any shadcn/ui component:

```tsx
import { Button } from "@/components/ui/button"

export function AddToBag() {
  return <Button>Add to bag</Button>
}
```

Change the look of one component with a setting:

```tsx
<Button className="[--_stitch:white]">White thread</Button>
```

The full steps are in the [installation guide](https://threadcn.vercel.app/docs).

## Components

| Group | Components |
| --- | --- |
| **Form** | [Button](https://threadcn.vercel.app/docs/components/button), [Input](https://threadcn.vercel.app/docs/components/input), [Textarea](https://threadcn.vercel.app/docs/components/textarea), [Label](https://threadcn.vercel.app/docs/components/label), [Checkbox](https://threadcn.vercel.app/docs/components/checkbox), [Radio Group](https://threadcn.vercel.app/docs/components/radio-group), [Switch](https://threadcn.vercel.app/docs/components/switch), [Select](https://threadcn.vercel.app/docs/components/select), [Slider](https://threadcn.vercel.app/docs/components/slider), [Toggle](https://threadcn.vercel.app/docs/components/toggle), [Toggle Group](https://threadcn.vercel.app/docs/components/toggle-group) |
| **Overlay** | [Dialog](https://threadcn.vercel.app/docs/components/dialog), [Alert Dialog](https://threadcn.vercel.app/docs/components/alert-dialog), [Sheet](https://threadcn.vercel.app/docs/components/sheet), [Drawer](https://threadcn.vercel.app/docs/components/drawer), [Popover](https://threadcn.vercel.app/docs/components/popover), [Tooltip](https://threadcn.vercel.app/docs/components/tooltip), [Hover Card](https://threadcn.vercel.app/docs/components/hover-card), [Dropdown Menu](https://threadcn.vercel.app/docs/components/dropdown-menu), [Context Menu](https://threadcn.vercel.app/docs/components/context-menu) |
| **Feedback** | [Alert](https://threadcn.vercel.app/docs/components/alert), [Toast](https://threadcn.vercel.app/docs/components/toast), [Progress](https://threadcn.vercel.app/docs/components/progress), [Skeleton](https://threadcn.vercel.app/docs/components/skeleton), [Spinner](https://threadcn.vercel.app/docs/components/spinner), [Badge](https://threadcn.vercel.app/docs/components/badge) |
| **Layout and content** | [Card](https://threadcn.vercel.app/docs/components/card), [Separator](https://threadcn.vercel.app/docs/components/separator), [Accordion](https://threadcn.vercel.app/docs/components/accordion), [Collapsible](https://threadcn.vercel.app/docs/components/collapsible), [Table](https://threadcn.vercel.app/docs/components/table), [Scroll Area](https://threadcn.vercel.app/docs/components/scroll-area), [Avatar](https://threadcn.vercel.app/docs/components/avatar), [Kbd](https://threadcn.vercel.app/docs/components/kbd) |
| **Navigation** | [Tabs](https://threadcn.vercel.app/docs/components/tabs), [Breadcrumb](https://threadcn.vercel.app/docs/components/breadcrumb), [Pagination](https://threadcn.vercel.app/docs/components/pagination) |
| **Denim specials** | [Pocket Card](https://threadcn.vercel.app/docs/components/pocket-card), [Patch](https://threadcn.vercel.app/docs/components/patch), [Stitch](https://threadcn.vercel.app/docs/components/stitch) |

## Docs

Every component has its own guide: a live preview with its code, examples, a props table, a settings table and accessibility notes.

<a href="https://threadcn.vercel.app/docs/components/button">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/docs-dark.jpg">
    <img src=".github/assets/docs-light.jpg" alt="The Button guide on the docs site, with a sidebar of components, a live preview of four buttons and the install command." width="100%">
  </picture>
</a>

## Run it locally

```bash
git clone https://github.com/Ashikur540/threadcn.git
cd threadcn
pnpm install
pnpm dev          # the docs site at http://localhost:3000
pnpm test         # all tests
```

## Contributing

Bug reports, ideas and pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) shows how the project is set up and walks through adding a new component step by step.

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Found a security problem? Please report it privately, as [SECURITY.md](SECURITY.md) explains.

## Status

Version 0.1.0 is the first release, with 40 components. New components and fabrics are on the way. See [CHANGELOG.md](CHANGELOG.md) for what changed, and star or watch the repo to follow along.

## License

[MIT](LICENSE) &copy; 2026 MD. Ashikur Rahman
