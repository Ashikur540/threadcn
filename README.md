# threadcn

Stitched, fabric-style components for [shadcn/ui](https://ui.shadcn.com). Denim in light mode, Quilted night in dark mode, built on Base UI and Tailwind CSS v4.

Install single components with the shadcn CLI, own the code, and restyle anything with Tailwind classes. Want wool, knit or your own brand colors? A fabric is just a set of design tokens, so you can make your own without touching component code.

## Install

threadcn uses the shadcn CLI. In a project that already has shadcn/ui set up (Base UI comes with the components):

1. Add the registry to `components.json`:

   ```json
   "registries": {
     "@threadcn": "https://threadcn.vercel.app/r/{name}.json"
   }
   ```

2. Add any component. Its threadcn parts and styles come with it:

   ```bash
   npx shadcn add @threadcn/button
   ```

3. Put the fabric on your page: `<body className="tx-fabric">`.

Every component has a guide with examples, props and accessibility notes: https://threadcn.vercel.app/docs/components

## Status

Version 0.1.0, the first release: 40 components. New components and fabrics are on the way. See [CHANGELOG.md](CHANGELOG.md) for what changed, and watch or star the repo to follow along.

## Contributing

Want to fix something or add a component? [CONTRIBUTING.md](CONTRIBUTING.md) shows how to run the project and walks through adding a new component step by step. Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Found a security problem? See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
