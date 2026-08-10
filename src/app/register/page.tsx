'use client'

import Link from 'next/link'
import { ArrowRight, CalendarDays, User, Mail, Lock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { motion, Variants } from 'framer-motion'

const MotionImage = motion(Image)

const cardVariants: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] } 
  }
}

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2
    }
  }
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export default function RegisterPage() {
  return (
    <main className="relative min-h-[calc(100vh-280px)] w-full flex items-center justify-center py-12 px-4 sm:px-6 md:px-8">
      {/* Soft background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.12),transparent_50%)] -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(236,72,153,0.06),transparent_50%)] -z-10" />

      {/* Main card */}
      <motion.div 
        variants={cardVariants}
        initial="initial"
        animate="animate"
        className="max-w-5xl w-full grid md:grid-cols-2 rounded-3xl border border-white/5 bg-[#0c0a1a]/80 backdrop-blur-xl overflow-hidden shadow-2xl min-h-[650px]"
      >
        
        {/* Left Column: Form Panel */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="w-full"
          >
            <motion.div variants={staggerItem} className="mb-6">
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
            </motion.div>

            <form className="flex flex-col gap-3.5">
              {/* Role Toggle Pill Buttons */}
              <motion.div variants={staggerItem} className="flex flex-col gap-1.5">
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
              </motion.div>

              <motion.label variants={staggerItem} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Full Name
                <div className="relative flex items-center mt-1">
                  <User className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Alex Morgan"
                    className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </motion.label>

              <motion.label variants={staggerItem} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Email Address
                <div className="relative flex items-center mt-1">
                  <Mail className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </motion.label>

              <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
              </motion.div>

              <motion.div variants={staggerItem} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button type="submit" className="mt-2 w-full relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110 cursor-pointer">
                  Create account <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
                </Button>
              </motion.div>
            </form>

            <motion.p variants={staggerItem} className="mt-6 text-center text-sm text-zinc-400 font-sans">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-primary hover:text-fuchsia-400 transition-colors">
                Log in
              </Link>
            </motion.p>
          </motion.div>
        </div>

        {/* Right Column: Image Panel (Hidden on mobile) */}
        <div className="hidden md:block relative h-full w-full overflow-hidden select-none border-l border-white/5">
          <MotionImage 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/images/hero-1.jpg" 
            alt="Festival Crowd" 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070512]/90 via-black/20 to-transparent" />
          
          {/* Top Badge Pill */}
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-white border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
          >
            <Sparkles className="size-3.5 text-primary animate-pulse" />
            <span>Trending Event</span>
          </motion.div>

          {/* Bottom Overlay Caption Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute bottom-6 left-6 right-6 z-20 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <CalendarDays className="size-4 text-primary animate-pulse" />
              <span className="text-sm font-bold text-white">Future Forward Conference</span>
            </div>
            <p className="text-xs text-zinc-300 font-sans leading-relaxed">Join 10k+ tech enthusiasts exploring the next frontier of Web3 and Artificial Intelligence.</p>
          </motion.div>
        </div>

      </motion.div>
    </main>
  )
}
