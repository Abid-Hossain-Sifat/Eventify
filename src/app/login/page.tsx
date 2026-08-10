import Link from 'next/link'
import { ArrowRight, CalendarDays, Globe2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-144px)] max-w-[80%] items-center justify-center py-16 px-5 lg:px-8">
      <div className="w-full max-w-md">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <CalendarDays className="size-5" />
            </span>
            eventify<span className="text-primary">.</span>
          </Link>
          <h1 className="mt-8 text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground font-sans">Pick up where you left off.</p>
        </div>
        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5">
          <Button variant="outline" className="w-full">
            <Globe2 data-icon="inline-start" />
            Continue with Google
          </Button>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground font-sans">
            <div className="h-px flex-1 bg-border" />
            or continue with
            <div className="h-px flex-1 bg-border" />
          </div>
          <form className="flex flex-col gap-4 font-sans">
            <label className="flex flex-col gap-2 text-sm font-medium">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="h-11 rounded-xl border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Password
              <input
                type="password"
                placeholder="••••••••"
                className="h-11 rounded-xl border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            <Button type="submit" className="mt-2 w-full">
              Log in <ArrowRight data-icon="inline-end" />
            </Button>
          </form>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground font-sans">
          New to Eventify?{' '}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  )
}
