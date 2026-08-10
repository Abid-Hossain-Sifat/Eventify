import Link from 'next/link'
import { ArrowRight, CalendarDays, User, Mail, Lock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function RegisterPage() {
  return (
    <main className="relative min-h-[calc(100vh-280px)] w-full flex items-center justify-center py-12 px-4 sm:px-6 md:px-8">
      {/* Soft background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.12),transparent_50%)] -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(236,72,153,0.06),transparent_50%)] -z-10" />

      {/* Main card */}
      <div className="max-w-5xl w-full grid md:grid-cols-2 rounded-3xl border border-white/5 bg-[#0c0a1a]/80 backdrop-blur-xl overflow-hidden shadow-2xl min-h-[650px]">
        
        {/* Left Column: Form Panel */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <div className="w-full">
            <div className="mb-6">
              <Link href="/" className="group inline-flex items-center gap-2 font-semibold tracking-tight mb-4">
                <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-fuchsia-500 text-primary-foreground shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                  <CalendarDays className="size-4" />
                </span>
                <span className="text-lg font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                  eventify<span className="text-primary">.</span>
                </span>
              </Link>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Create account</h1>
              <p className="mt-1 text-sm text-zinc-400 font-sans">Find your next favorite experience.</p>
            </div>

            <form className="flex flex-col gap-3.5">
              {/* Role Toggle Pill Buttons */}
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">I am joining as</span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-white/5 border border-white/5 rounded-xl font-sans mt-0.5">
                  {['Attendee', 'Organizer'].map((role) => (
                    <label
                      key={role}
                      className="flex cursor-pointer items-center justify-center py-2 px-3 rounded-lg text-xs font-semibold transition-all border border-transparent text-zinc-400 hover:text-white has-[:checked]:bg-primary has-[:checked]:text-white has-[:checked]:shadow-sm"
                    >
                      <input
                        type="radio"
                        name="role"
                        defaultChecked={role === 'Attendee'}
                        className="sr-only"
                      />
                      {role}
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Full Name
                <div className="relative flex items-center mt-1">
                  <User className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Alex Morgan"
                    className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Email Address
                <div className="relative flex items-center mt-1">
                  <Mail className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Password
                  <div className="relative flex items-center mt-1">
                    <Lock className="absolute left-3.5 size-4 text-zinc-500" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Confirm Password
                  <div className="relative flex items-center mt-1">
                    <Lock className="absolute left-3.5 size-4 text-zinc-500" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                    />
                  </div>
                </label>
              </div>

              <Button type="submit" className="mt-2 w-full relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110">
                Create account <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
              </Button>
            </form>

            <div className="my-4 flex items-center gap-3 text-xs text-zinc-500 font-sans uppercase tracking-wider">
              <div className="h-px flex-1 bg-white/5" />
              <span>or continue with</span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all font-sans font-semibold">
              <svg className="mr-2 size-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
              Google
            </Button>

            <p className="mt-6 text-center text-sm text-zinc-400 font-sans">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-primary hover:text-fuchsia-400 transition-colors">
                Log in
              </Link>
            </p>
          </div>
        </div>

        {/* Right Column: Image Panel (Hidden on mobile) */}
        <div className="hidden md:block relative h-full w-full overflow-hidden select-none border-l border-white/5">
          <img 
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200" 
            alt="Festival Crowd" 
            className="absolute inset-0 size-full object-cover scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070512]/90 via-black/20 to-transparent" />
          
          {/* Top Badge Pill */}
          <div className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-white border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
            <Sparkles className="size-3.5 text-primary animate-pulse" />
            <span>Trending Event</span>
          </div>

          {/* Bottom Overlay Caption Card */}
          <div className="absolute bottom-6 left-6 right-6 z-20 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
            <div className="flex items-center gap-2 mb-1.5">
              <CalendarDays className="size-4 text-primary animate-pulse" />
              <span className="text-sm font-bold text-white">Future Forward Conference</span>
            </div>
            <p className="text-xs text-zinc-300 font-sans leading-relaxed">Join 10k+ tech enthusiasts exploring the next frontier of Web3 and Artificial Intelligence.</p>
          </div>
        </div>

      </div>
    </main>
  )
}
