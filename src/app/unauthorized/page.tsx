import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, LockKeyhole } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Access Restricted',
  description: 'You do not have permission to view this Eventify workspace.',
}

export default function UnauthorizedPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-[#FF6B4A]/15 text-[#C23B1E]">
        <LockKeyhole className="size-8" aria-hidden="true" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#C23B1E]">
        403 · Access restricted
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
        You don’t have permission here.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5C596E]">
        This workspace belongs to a different account role. Return to your dashboard or explore upcoming events.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard">
          <Button>Go to my dashboard</Button>
        </Link>
        <Link href="/">
          <Button variant="outline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Button>
        </Link>
      </div>
    </main>
  )
}
