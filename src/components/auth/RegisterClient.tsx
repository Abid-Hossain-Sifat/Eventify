'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check, Eye, EyeOff, Lock, Mail, User } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { registerUser } from '@/lib/data'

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

export default function RegisterClient() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<'USER' | 'ORGANIZER'>('USER')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
    form?: string
  }>({})

  const hasMinLength = password.length >= 6
  const passwordsMatch = Boolean(confirmPassword) && password === confirmPassword

  const validate = () => {
    const next: typeof errors = {}
    if (!name.trim()) {
      next.name = 'Full name is required.'
    } else if (name.trim().length < 2) {
      next.name = 'Name must be at least 2 characters.'
    }
    if (!email.trim()) {
      next.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!password) {
      next.password = 'Password is required.'
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.'
    }
    if (!confirmPassword) {
      next.confirmPassword = 'Please confirm your password.'
    } else if (password !== confirmPassword) {
      next.confirmPassword = 'Passwords do not match.'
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
      const data = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      })

      if (!data?.success) {
        const message = data?.message || 'Registration failed. Please try again.'
        setErrors({ form: message })
        toast.error(message)
        return
      }

      toast.success('Account created! Redirecting to log in...')
      router.push('/login')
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
        {/* Left Form Panel */}
        <div className="flex min-w-0 flex-col justify-center p-5 sm:p-10 lg:p-12">
          <Link href="/" className="w-fit" aria-label="Eventify home">
            <BrandLogo />
          </Link>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-[#5C596E]">
            Book tickets across Dhaka or start hosting your own events.
          </p>

          {errors.form && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {errors.form}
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

          <div className="my-5 flex items-center gap-3 text-xs font-medium text-[#5C596E]">
            <div className="h-px flex-1 bg-[#E8E5DF]" />
            <span>or register with email</span>
            <div className="h-px flex-1 bg-[#E8E5DF]" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Account Role Selector */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                I am joining as
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2 rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] p-1">
                {(
                  [
                    { label: 'Attendee', val: 'USER' },
                    { label: 'Organizer', val: 'ORGANIZER' },
                  ] as const
                ).map((item) => {
                  const selected = role === item.val
                  return (
                    <label
                      key={item.val}
                      className={`flex cursor-pointer items-center justify-center rounded-lg py-2 text-xs font-semibold transition-all ${
                        selected
                          ? 'bg-[#6C3CE9] text-white shadow-xs'
                          : 'text-[#5C596E] hover:text-[#14121F]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={item.val}
                        checked={selected}
                        onChange={() => setRole(item.val)}
                        className="sr-only"
                      />
                      {item.label}
                    </label>
                  )
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="register-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
              >
                Full name
              </label>
              <div className="relative mt-1.5 flex items-center">
                <User className="pointer-events-none absolute left-3.5 size-4 text-[#5C596E]" aria-hidden="true" />
                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  placeholder="Tariq Rahman"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'register-name-error' : undefined}
                  className="h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] pl-10 pr-4 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
              </div>
              {errors.name && (
                <p id="register-name-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="register-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
              >
                Email address
              </label>
              <div className="relative mt-1.5 flex items-center">
                <Mail className="pointer-events-none absolute left-3.5 size-4 text-[#5C596E]" aria-hidden="true" />
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'register-email-error' : undefined}
                  className="h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] pl-10 pr-4 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
              </div>
              {errors.email && (
                <p id="register-email-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="register-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Password
                </label>
                <div className="relative mt-1.5 flex items-center">
                  <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#5C596E]" aria-hidden="true" />
                  <input
                    id="register-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                    }}
                    placeholder="Min. 6 characters"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby="password-requirements"
                    className="h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] pl-10 pr-10 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="register-confirm-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Confirm password
                </label>
                <div className="relative mt-1.5 flex items-center">
                  <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#5C596E]" aria-hidden="true" />
                  <input
                    id="register-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value)
                      if (errors.confirmPassword) {
                        setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
                      }
                    }}
                    placeholder="Repeat password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    className="h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] pl-10 pr-10 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    className="absolute right-2 rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            {/* Password Requirements Checklist */}
            <div id="password-requirements" className="flex flex-wrap gap-3 text-xs">
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  hasMinLength ? 'text-emerald-700' : 'text-[#5C596E]'
                }`}
              >
                <Check className="size-3.5" aria-hidden="true" />
                At least 6 characters
              </span>
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  passwordsMatch ? 'text-emerald-700' : 'text-[#5C596E]'
                }`}
              >
                <Check className="size-3.5" aria-hidden="true" />
                Passwords match
              </span>
            </div>

            <Button type="submit" size="lg" disabled={loading} className="w-full">
              {loading ? 'Creating account...' : (
                <>
                  Create account <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-center text-[11px] leading-relaxed text-[#5C596E]">
            By creating an account, you agree to Eventify’s community guidelines and privacy practices. You can customize your profile photo anytime in settings.
          </p>

          <p className="mt-5 text-center text-sm text-[#5C596E]">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-[#6C3CE9] hover:underline">
              Log in
            </Link>
          </p>
        </div>

        {/* Right Visual Panel */}
        <div className="relative hidden min-h-[580px] overflow-hidden bg-[#14121F] md:block">
          <Image
            src="/images/hero-2.jpg"
            alt="Attendees networking at an inspiring event venue"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14121F] via-[#14121F]/35 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <span className="size-1.5 rounded-full bg-[#FF6B4A]" aria-hidden="true" />
              Attend or host
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white">
              Discover live events or publish your own in minutes.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-200">
              Join attendees and local organizers across Dhaka with instant BDT ticketing and verified reviews.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

