'use client'

import React, { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { useAuth } from '@/context/AuthContext'
import { getCurrentUser } from '@/lib/data'

export default function AuthCallbackPage() {
  const router = useRouter()
  const { login } = useAuth()
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    getCurrentUser()
      .then((data) => {
        if (data?.success && data?.data) {
          login(data.data)
          toast.success('Signed in with Google!')
          const role = String(data.data.role || '').toLowerCase()
          if (role === 'admin') {
            router.replace('/dashboard/admin')
          } else if (role === 'organizer') {
            router.replace('/dashboard/organizer')
          } else {
            router.replace('/dashboard/user')
          }
        } else {
          throw new Error(data?.message || 'Session not found.')
        }
      })
      .catch(() => {
        toast.error('Google sign-in failed. Please try again.')
        router.replace('/login')
      })
  }, [router, login])

  return (
    <main className="flex min-h-[65vh] w-full items-center justify-center bg-[#FAF9F7] px-4">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#E8E5DF] bg-white px-8 py-10 shadow-sm">
        <div
          aria-hidden="true"
          className="size-9 animate-spin rounded-full border-3 border-[#6C3CE9] border-t-transparent"
        />
        <p className="text-sm font-semibold text-[#14121F]">
          Completing Google sign-in...
        </p>
        <p className="text-xs text-[#5C596E]">Redirecting you to your workspace</p>
      </div>
    </main>
  )
}
