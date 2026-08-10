import Link from 'next/link'
import { ArrowRight, CalendarDays, Globe2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function RegisterPage() {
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
          <h1 className="mt-8 text-3xl font-semibold tracking-tight">Make room for more</h1>
          <p className="mt-2 text-sm text-muted-foreground font-sans">Create an account and find your people.</p>
        </div>
        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5 font-sans">
          <Button variant="outline" className="w-full">
            <Globe2 data-icon="inline-start" />
            Continue with Google
          </Button>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            or continue with
            <div className="h-px flex-1 bg-border" />
          </div>
          <form className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium">
              Name
              <input
                placeholder="Alex Morgan"
                className="h-11 rounded-xl border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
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
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">I am joining as</legend>
              <div className="grid grid-cols-2 gap-2">
                {['Attendee', 'Organizer'].map((role) => (
                  <label
                    key={role}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-input p-3 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="role"
                      defaultChecked={role === 'Attendee'}
                      className="accent-primary"
                    />
                    {role}
                  </label>
                ))}
              </div>
            </fieldset>
            <Button type="submit" className="mt-2 w-full">
              Create account <ArrowRight data-icon="inline-end" />
            </Button>
          </form>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground font-sans">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  )
}
