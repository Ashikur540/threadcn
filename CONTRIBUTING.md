# Contributing to threadcn

Thanks for helping. This guide shows how to run the project and how to add a new component.

## Run it on your machine

```bash
pnpm install
pnpm dev          # the site at http://localhost:3000
pnpm test         # all tests
pnpm typecheck
```

Work on a branch and open a pull request into `main`.

## Add a new component

The steps below use a made-up **Rating** component (stars) as the example. There are three parts. Part A is the component people install, Part B puts it on the site, and Part C is its written guide.

### A. The component

1. **Write the component** in `registry/threadcn/ui/rating.tsx`.
   - Keep shadcn/ui's names and props where they exist, and give each part a `data-slot`.
   - Put layout in Tailwind classes, and the fabric look in a `tx-rating` class.
   - Import other threadcn parts from `@/registry/threadcn/ui/<name>`, like `@/registry/threadcn/ui/stitch`.

2. **Write its look** in `registry/threadcn/styles/rating.css`, if it needs one.
   - Put the rules inside `@layer components`, so a user's own classes still win.
   - Start the file with a comment that lists its settings (the `--_` CSS variables) after the word `Knobs:`. The guide tests read this list.

   ```css
   /* Rating: stars sewn on like small patches.
    *
    * Knobs: --_stitch, --_thread
    */
   @layer components {
     .tx-rating { ... }
   }
   ```

   - If it animates, turn the animation off under `prefers-reduced-motion`.

3. **List it** in `scripts/build-registry.ts`, next to the others:

   ```ts
   component("rating", "Rating", "Stars to rate something, like a pair of jeans."),
   ```

   The description is shown on the site, so write it in plain words. If the component builds on a shared look that has no component file (like `modal`), add it with `{ needs: ["@threadcn/modal"] }`. Packages and other threadcn parts are found from the import lines, so you don't list them.

4. **Build the registry:**

   ```bash
   pnpm registry:build
   ```

   This writes `registry.json` and the files in `public/r/`. Commit them too.

### B. Show it on the site

5. **Add it to a group** in `app/_site/catalog.ts`, for example `Form`.

6. **Add a demo** in `app/docs/_demos/rating.tsx`. It is the live preview at the top of the page and on the component list. Then add one import line to `app/docs/_demos/index.ts`.

That is enough for a page. `/docs/components/rating` now shows Preview, Installation and Usage.

### C. Write its guide

Every component has a guide: examples, a Props table, a Settings table and an Accessibility list. You write only the content, and the page draws it.

7. **Make a folder** `app/docs/_guides/rating/` with **one file per example**, like `sizes.tsx` and `read-only.tsx`. Each file has a default export and is a complete, working example, because the Code tab shows the whole file for people to copy. Keep small helpers (like an icon) inside the file for the same reason.

8. **Add `guide.tsx`** in the same folder. It fills in the `Guide` shape from `app/docs/_guides/types.ts`:

   ```tsx
   import { C } from "../../_ui/page-shell"
   import type { Guide } from "../types"
   import RatingReadOnly from "./read-only"
   import RatingSizes from "./sizes"

   export default {
     examples: [
       { slug: "sizes", title: "Sizes", description: "`sm`, `default` and `lg`.", Component: RatingSizes },
       { slug: "read-only", title: "Read only", description: "Shows a score that can't be changed.", Component: RatingReadOnly },
     ],
     props: {
       intro: <p>Rating is a plain <C>&lt;div&gt;</C> with one button per star.</p>,
       rows: [
         { name: "size", type: '"sm" | "default" | "lg"', def: '"default"', what: "How big the stars are." },
       ],
     },
     settings: {
       rows: [
         ["--_stitch", "Thread color", "[--_stitch:white]"],
         ["--_thread", "How thick the thread is", "[--_thread:2px]"],
       ],
     },
     accessibility: [
       <>
         <strong>Keyboard.</strong> The arrow keys move between stars.
       </>,
     ],
   } satisfies Guide
   ```

   - `slug` is the example's file name without `.tsx`.
   - In a `description`, text in backticks is shown as code.
   - `props.more` adds text after the Props table, and `settings.intro` adds text before the Settings table.
   - Leave out `settings` when the component has none, and leave out `props.rows` when it adds no props.
   - Need a whole extra part with its own heading, like "Drawer or Sheet?"? Add it to `sections` with `place: "before-props"` or `place: "after-props"`.
   - Each accessibility item starts with a short bold lead, like `<strong>Keyboard.</strong>`.

9. **Add one line** to `app/docs/_guides/index.ts`:

   ```ts
   import ratingGuide from "./rating/guide"
   // ...
   "rating": ratingGuide,
   ```

You don't write any headings, tables or the "On this page" menu. `GuideNotes` and `guideToc` in `app/docs/_ui/guide-notes.tsx` draw them for every guide.

### Check your work

```bash
pnpm test && pnpm typecheck && pnpm build
```

The tests tell you if a step is missing. They fail when:

- the component has no group on the site, or no demo
- `registry.json` is out of date (run `pnpm registry:build`)
- a guide folder has an example file that `guide.tsx` doesn't list, or the other way around
- the Props table misses a variant or size, or the Settings table doesn't match the `Knobs:` list in the CSS
- two headings on a page share an id
- something animates without turning off under reduced motion

When you open a pull request, GitHub runs the same checks for you (the **Checks** job in `.github/workflows/ci.yml`). It also fails if the files in `public/r` are out of date. A pull request can only be merged once it passes.

## Writing style

Docs and descriptions use plain, everyday words, so anyone can follow them. Say what the user sees ("the stitch follows the corner") rather than how the code does it.
