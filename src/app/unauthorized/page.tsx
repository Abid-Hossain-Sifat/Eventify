import Link from 'next/link'
import { ArrowLeft, LockKeyhole } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function UnauthorizedPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-144px)] max-w-[80%] items-center justify-center py-20 text-center px-5 lg:px-8">
      <div>
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LockKeyhole className="size-8" />
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Access needed</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">You do not have permission.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground font-sans">
          This corner is reserved for Eventify organizers. Head back and find something wonderful instead.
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
