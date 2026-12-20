import Link from 'next/link'
import { CalendarX2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function EventNotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
        <CalendarX2 className="size-8" aria-hidden="true" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
        404 · Event unavailable
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#14121F] sm:text-4xl">
        Event not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5C596E]">
        This event may have been removed or the link might be incorrect. Explore other upcoming experiences happening across Dhaka.
      </p>
      <Link href="/events" className="mt-7">
        <Button size="lg">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Browse all events
        </Button>
      </Link>
    </main>
  )
}

