'use client'

import React, { useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, CalendarDays, Mail, Lock, Sparkles, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { motion, Variants } from 'framer-motion'
import { toast } from 'react-toastify'
import { useAuth } from '@/context/AuthContext'
import { loginUser } from '@/lib/data'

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

function LoginFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams?.get('redirect')
  const { login } = useAuth()
  
  // State variables
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      toast.error("Email address is required.")
      return
    }
    if (!password) {
      toast.error("Password is required.")
      return
    }

    setLoading(true)

    try {
      const data = await loginUser({ email, password })

      if (!data.success) {
        throw new Error(data.message || "Login failed")
      }

      toast.success("Login successful! Redirecting...")

      if (data.data?.user) {
        login(data.data.user)
        const role = data.data.user.role.toLowerCase()
        setTimeout(() => {
          if (redirect) {
            router.push(redirect)
          } else if (role === 'admin') {
            router.push("/dashboard/admin")
          } else if (role === 'organizer') {
            router.push("/dashboard/organizer")
          } else {
            router.push("/dashboard/user")
          }
        }, 1500)
      } else {
        setTimeout(() => {
          if (redirect) {
            router.push(redirect)
          } else {
            router.push("/dashboard")
          }
        }, 1500)
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Something went wrong."
      toast.error(errMsg)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    window.location.href = process.env.NEXT_PUBLIC_API_URL_AUTH_GOOGLE || ''
  }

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
        className="max-w-5xl w-full grid md:grid-cols-2 rounded-3xl border border-white/5 bg-[#0c0a1a]/80 backdrop-blur-xl overflow-hidden shadow-2xl min-h-[620px]"
      >
        
        {/* Left Column: Image Panel (Hidden on mobile) */}
        <div className="hidden md:block relative h-full w-full overflow-hidden select-none border-r border-white/5">
          <MotionImage 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/images/login.jpg" 
            alt="Concert Crowd" 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070512]/90 via-black/20 to-transparent" />
          
          {/* Top Badge Pill */}
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute top-6 left-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-white border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
          >
            <Sparkles className="size-3.5 text-primary animate-pulse" />
            <span>Featured Experience</span>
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
              <span className="text-sm font-bold text-white">Neon Nights Festival</span>
            </div>
            <p className="text-xs text-zinc-300 font-sans leading-relaxed">Experience the biggest electronic music festival of the summer with world-class light shows and performers.</p>
          </motion.div>
        </div>

        {/* Right Column: Form Panel */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="w-full"
          >
            <motion.div variants={staggerItem} className="mb-8">
              <Link href="/" className="group inline-flex items-center gap-2 font-semibold tracking-tight mb-6">
                <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-fuchsia-500 text-primary-foreground shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                  <CalendarDays className="size-4" />
                </span>
                <span className="text-lg font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                  eventify<span className="text-primary">.</span>
                </span>
              </Link>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Welcome back</h1>
              <p className="mt-1.5 text-sm text-zinc-400 font-sans">Pick up where you left off.</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <motion.label variants={staggerItem} className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Email Address
                <div className="relative flex items-center mt-1">
                  <Mail className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </motion.label>

              <motion.label variants={staggerItem} className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Password
                <div className="relative flex items-center mt-1">
                  <Lock className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-zinc-500 hover:text-zinc-300 focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </motion.label>

              <motion.div variants={staggerItem} whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }}>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="mt-2 w-full relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Logging in..." : (
                    <>Log in <ArrowRight data-icon="inline-end" className="size-4 ml-1" /></>
                  )}
                </Button>
              </motion.div>
            </form>

            <motion.div variants={staggerItem} className="my-6 flex items-center gap-3 text-xs text-zinc-500 font-sans uppercase tracking-wider">
              <div className="h-px flex-1 bg-white/5" />
              <span>or continue with</span>
              <div className="h-px flex-1 bg-white/5" />
            </motion.div>

            <motion.div variants={staggerItem} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                type="button"
                onClick={handleGoogleLogin}
                variant="outline" 
                className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all font-sans font-semibold cursor-pointer"
              >
                <svg className="mr-2 size-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                </svg>
                Google
              </Button>
            </motion.div>

            <motion.p variants={staggerItem} className="mt-8 text-center text-sm text-zinc-400 font-sans">
              New to Eventify?{' '}
              <Link href="/register" className="font-semibold text-primary hover:text-fuchsia-400 transition-colors">
                Create an account
              </Link>
            </motion.p>
          </motion.div>
        </div>

      </motion.div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#070512] flex items-center justify-center text-zinc-400 font-sans animate-pulse">
        Loading...
      </div>
    }>
      <LoginFormContent />
    </Suspense>
  )
}
