'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

export default function DashboardPortalClient() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace('/login?redirect=/dashboard')
      } else {
        const role = user.role.toLowerCase()
        if (role === 'admin') {
          router.replace('/dashboard/admin')
        } else if (role === 'organizer') {
          router.replace('/dashboard/organizer')
        } else {
          router.replace('/dashboard/user')
        }
      }
    }
  }, [user, loading, router])

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#FAF9F7]">
      <div className="flex flex-col items-center gap-3">
        <div className="size-9 animate-spin rounded-full border-3 border-[#6C3CE9] border-t-transparent" />
        <p className="text-sm font-medium text-[#5C596E]">
          Opening your dashboard...
        </p>
      </div>
    </main>
  )
}

