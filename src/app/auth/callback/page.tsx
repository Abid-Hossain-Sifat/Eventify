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

    // Verify the Google session by calling the secure GET /users/me endpoint
    getCurrentUser()
    .then(data => {
      if (data.success && data.data) {
        login(data.data)
        toast.success("Google Sign-In successful!")
        const role = data.data.role.toLowerCase()
        if (role === 'admin') {
          router.push('/dashboard/admin')
        } else if (role === 'organizer') {
          router.push('/dashboard/organizer')
        } else {
          router.push('/dashboard/user')
        }
      } else {
        throw new Error(data.message || "Session not found.")
      }
    })
    .catch(err => {
      console.error("Google Auth callback error:", err)
      toast.error("Google authentication failed. Please try again.")
      router.push('/login')
    })
  }, [router, login])

  return (
    <main className="min-h-[calc(100vh-280px)] w-full flex items-center justify-center bg-[#07070b] text-white">
      <div className="flex flex-col items-center gap-3">
        <div className="size-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-zinc-400 font-sans text-sm">Completing Google Sign-in...</p>
      </div>
    </main>
  )
}
