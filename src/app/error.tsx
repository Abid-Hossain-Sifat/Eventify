'use client'

import Link from 'next/link'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-[65vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <AlertCircle className="size-7" aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-extrabold text-[#14121F]">
        Something went wrong
      </h1>
      <p className="mt-2.5 text-sm leading-relaxed text-[#5C596E]">
        An unexpected error occurred while loading this page. Try refreshing or return home.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </Button>
        <Link href="/">
          <Button variant="outline">Back to home</Button>
        </Link>
      </div>
    </main>
  )
}

