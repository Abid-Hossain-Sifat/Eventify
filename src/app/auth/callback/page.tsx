'use client'

import React, { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'

function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const token = searchParams.get('token')

    if (token) {
      localStorage.setItem('token', token)

      // Decode JWT to extract userId
      let userId = null
      try {
        const payloadBase64 = token.split('.')[1]
        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/')
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        )
        const payload = JSON.parse(jsonPayload)
        userId = payload.userId
      } catch (err) {
        console.error("JWT decoding error:", err)
      }

      if (!userId) {
        toast.error("Invalid token format received.", { position: "bottom-center" })
        router.push('/login')
        return
      }

      // Fetch user profile from the newly created GET /users/me endpoint
      fetch('http://localhost:5000/api/v1/users/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          localStorage.setItem('user', JSON.stringify(data.data))
          toast.success("Google Sign-In successful!", { position: "bottom-center" })
          router.push('/dashboard')
        } else {
          throw new Error(data.message || "Failed to fetch profile details.")
        }
      })
      .catch(err => {
        console.error("Google Auth error:", err)
        const errMsg = err instanceof Error ? err.message : "Google authentication failed."
        toast.error(errMsg, { position: "bottom-center" })
        router.push('/login')
      })
    } else {
      toast.error("Google authentication failed. No token received.", { position: "bottom-center" })
      router.push('/login')
    }
  }, [searchParams, router])

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="size-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-zinc-400 font-sans text-sm">Completing Google Sign-in...</p>
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <main className="min-h-[calc(100vh-280px)] w-full flex items-center justify-center bg-[#07070b] text-white">
      <Suspense fallback={
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-zinc-400 font-sans text-sm">Loading callback...</p>
        </div>
      }>
        <CallbackContent />
      </Suspense>
    </main>
  )
}
