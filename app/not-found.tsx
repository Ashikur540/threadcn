import Link from "next/link"

import { buttonVariants } from "@/registry/threadcn/ui/button"
import { Stitch } from "@/registry/threadcn/ui/stitch"

export const metadata = { title: "Page not found · threadcn" }

export default function NotFound() {
  return (
    <main id="main" className="mx-auto grid w-full max-w-xl flex-1 content-center gap-4 px-4 py-24 text-center">
      <h1 className="font-(family-name:--tx-font-heading) text-4xl font-bold tracking-tight">This page came unstitched</h1>
      <p className="text-(--tx-muted-foreground)">There is nothing at this address. It may have moved, or the link has a typo.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Link href="/docs/components" className={buttonVariants()}>
          <Stitch />
          Browse components
        </Link>
        <Link href="/" className={buttonVariants({ variant: "ghost" })}>
          <Stitch />
          Home
        </Link>
      </div>
    </main>
  )
}
