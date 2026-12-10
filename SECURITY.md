# Security

## Reporting a problem

Please don't open a public issue for a security problem. Report it privately instead:

1. Open the [Security tab](https://github.com/Ashikur540/threadcn/security) of this repository.
2. Click **Report a vulnerability** and describe what you found and how to see it happen.

You will get a reply within a week. Once it is fixed, the report can be made public, with credit to you if you want it.

## What counts

threadcn is a set of components that the shadcn CLI copies into your project. A security problem here is something in that code, or in the
registry files at `https://threadcn.vercel.app/r/`, that could harm a site using it. For example, a component that renders text a user typed
as HTML.

Only the latest version is supported.
