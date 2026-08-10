import Link from "next/link"
import { ArrowLeft, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-144px)] max-w-[80%] items-center justify-center py-20 text-center">
      <div>
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Compass className="size-8" />
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page wandered off.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          We could not find what you were looking for, but there is plenty more to discover.
        </p>
        <Link href="/" className="mt-8 inline-block">
          <Button>
            <ArrowLeft data-icon="inline-start" />
            Back to home
          </Button>
        </Link>
      </div>
    </main>
  )
}
