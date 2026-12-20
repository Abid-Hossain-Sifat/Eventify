import type { Metadata } from 'next'
import { Suspense } from 'react'
import LoginClient from '@/components/auth/LoginClient'

export const metadata: Metadata = {
  title: 'Log In',
  description: 'Sign in to your Eventify account to manage event bookings, digital passes, and listings.',
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-3 border-[#6C3CE9] border-t-transparent" />
        </div>
      }
    >
      <LoginClient />
    </Suspense>
  )
}
