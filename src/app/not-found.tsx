import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
        <Compass className="size-8" aria-hidden="true" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
        404 · Page not found
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
        This page wandered off.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5C596E]">
        We could not find the page you requested, but there are plenty of experiences waiting in Dhaka.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Button>
        </Link>
        <Link href="/events">
          <Button variant="outline">Browse events</Button>
        </Link>
      </div>
    </main>
  )
}
