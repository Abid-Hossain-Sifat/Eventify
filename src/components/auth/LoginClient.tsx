'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, Eye, EyeOff, Lock, Mail, X } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { useAuth } from '@/context/AuthContext'
import { loginUser } from '@/lib/data'

function GoogleIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  )
}

export default function LoginClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams?.get('redirect')
  const authError = searchParams?.get('error')
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)

  const [errors, setErrors] = useState<{
    email?: string
    password?: string
    form?: string
  }>({})

  const isSafeRedirect = (url: string | null | undefined): url is string => {
    if (!url) return false
    return url.startsWith('/') && !url.startsWith('//')
  }

  const validate = () => {
    const next: { email?: string; password?: string } = {}
    if (!email.trim()) {
      next.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!password) {
      next.password = 'Password is required.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setErrors({})

    try {
      const data = await loginUser({ email: email.trim(), password })

      if (!data?.success) {
        const message = data?.message || 'Invalid email or password.'
        setErrors({ form: message })
        toast.error(message)
        return
      }

      if (data.data?.user) {
        login(data.data.user)
      }

      toast.success('Welcome back! Redirecting...')

      if (isSafeRedirect(redirect)) {
        router.push(redirect)
      } else {
        router.push('/')
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Something went wrong.'
      setErrors({ form: errMsg })
      toast.error(errMsg)
    } finally {
      setLoading(false)
    }
  }

  const googleAuthUrl = process.env.NEXT_PUBLIC_API_URL_AUTH_GOOGLE || ''

  return (
    <main className="mx-auto flex min-h-[calc(100vh-14rem)] w-full max-w-5xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-[24px] border border-[#E8E5DF] bg-white shadow-[0_24px_60px_-20px_rgba(20,18,31,0.12)] md:grid-cols-2">
        {/* Left Visual Panel */}
        <div className="relative hidden min-h-[560px] overflow-hidden bg-[#14121F] md:block">
          <Image
            src="/images/login.jpg"
            alt="Audience enjoying a live evening concert"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14121F] via-[#14121F]/35 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <span className="size-1.5 rounded-full bg-[#FF6B4A]" aria-hidden="true" />
              Dhaka’s event hub
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white">
              Your tickets, saved events, and organizer studio in one place.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-200">
              Sign in to manage bookings, view digital passes, or launch your next gathering.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex min-w-0 flex-col justify-center p-5 sm:p-10 lg:p-12">
          <Link href="/" className="w-fit" aria-label="Eventify home">
            <BrandLogo />
          </Link>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-[#5C596E]">
            Log in to manage your passes and bookings.
          </p>

          {(authError === 'google_auth_failed' || errors.form) && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {errors.form || 'Google authentication did not complete. Please try again.'}
            </div>
          )}

          {/* Google Sign-In */}
          <div className="mt-6">
            <a
              href={googleAuthUrl || '#'}
              onClick={(e) => {
                if (!googleAuthUrl) {
                  e.preventDefault()
                  toast.error('Google Sign-In URL is not configured.')
                }
              }}
              className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[#E8E5DF] bg-white px-4 text-sm font-semibold text-[#14121F] shadow-2xs transition-colors hover:bg-[#FAF9F7]"
            >
              <GoogleIcon />
              Continue with Google
            </a>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs font-medium text-[#5C596E]">
            <div className="h-px flex-1 bg-[#E8E5DF]" />
            <span>or sign in with email</span>
            <div className="h-px flex-1 bg-[#E8E5DF]" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
              >
                Email address
              </label>
              <div className="relative mt-1.5 flex items-center">
                <Mail className="pointer-events-none absolute left-3.5 size-4 text-[#5C596E]" aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'login-email-error' : undefined}
                  className="h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] pl-10 pr-4 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
              </div>
              {errors.email && (
                <p id="login-email-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-xs font-semibold text-[#6C3CE9] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative mt-1.5 flex items-center">
                <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#5C596E]" aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                  }}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                  className="h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] pl-10 pr-11 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p id="login-password-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.password}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" disabled={loading} className="mt-2 w-full">
              {loading ? 'Signing in...' : (
                <>
                  Log in <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-center text-[11px] leading-relaxed text-[#5C596E]">
            By logging in, you agree to Eventify’s community guidelines and privacy practices.
          </p>

          <p className="mt-5 text-center text-sm text-[#5C596E]">
            New to Eventify?{' '}
            <Link href="/register" className="font-semibold text-[#6C3CE9] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Password Recovery Helper Dialog */}
      {forgotOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14121F]/40 p-4 backdrop-blur-xs"
          onClick={() => setForgotOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              aria-label="Close password help dialog"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
            <h2 id="forgot-title" className="font-display text-xl font-bold text-[#14121F]">
              Reset your password
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C596E]">
              If you originally created your account with Google, simply use the{' '}
              <strong className="text-[#14121F]">Continue with Google</strong> button on the login page.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5C596E]">
              For email-and-password accounts, self-service reset tokens are not yet enabled on the server. Reach out to our Dhaka support team to regain access.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setForgotOpen(false)}>
                Close
              </Button>
              <a
                href={`mailto:support@eventify.bd?subject=${encodeURIComponent('Password Reset Request — Eventify')}&body=${encodeURIComponent(`Account email: ${email || 'your@email.com'}`)}`}
              >
                <Button size="sm">Email Support</Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

