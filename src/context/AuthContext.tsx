'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { getCurrentUser, logoutUser } from '@/lib/data'

interface User {
  id: string
  name: string
  email: string
  role: string
  profileImage?: string | null
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (user: User) => void
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const refreshUser = useCallback(async () => {
    try {
      const data = await getCurrentUser()
      if (data && data.success && data.data) {
        setUser(data.data)
      } else {
        setUser(null)
      }
    } catch (err) {
      console.error('Error fetching user profile:', err)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const init = async () => {
      await refreshUser()
    }
    init()
  }, [refreshUser])

  const login = useCallback((userData: User) => {
    setUser(userData)
  }, [])

  const logout = useCallback(async () => {
    try {
      const data = await logoutUser()
      if (!data || !data.success) {
        throw new Error('Logout failed on server')
      }
    } catch (err) {
      console.error('Server logout error:', err)
    } finally {
      setUser(null)
      toast.success('Logged out successfully.')
      router.push('/login')
    }
  }, [router])

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
