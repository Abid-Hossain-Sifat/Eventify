'use client'

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { getCurrentUser, logoutUser } from '@/lib/data'
import type { User } from '@/lib/types'

const STORAGE_KEY = 'eventify_user_hint'
const STORE_EVENT = 'eventify-auth-hint-change'

let cachedRaw: string | null = null
let cachedParsed: User | null = null

function subscribeAuthHint(callback: () => void) {
  if (typeof window === 'undefined') return () => {}
  const handler = () => callback()
  window.addEventListener(STORE_EVENT, handler)
  window.addEventListener('storage', handler)
  return () => {
    window.removeEventListener(STORE_EVENT, handler)
    window.removeEventListener('storage', handler)
  }
}

function getAuthHintSnapshot(): User | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) return cachedParsed
    cachedRaw = raw
    cachedParsed = raw ? (JSON.parse(raw) as User) : null
    return cachedParsed
  } catch {
    return null
  }
}

function getAuthHintServerSnapshot(): User | null {
  return null
}

function writeAuthHint(userData: User | null) {
  if (typeof window === 'undefined') return
  try {
    if (userData) {
      const serialized = JSON.stringify(userData)
      cachedRaw = serialized
      cachedParsed = userData
      window.sessionStorage.setItem(STORAGE_KEY, serialized)
    } else {
      cachedRaw = null
      cachedParsed = null
      window.sessionStorage.removeItem(STORAGE_KEY)
    }
    window.dispatchEvent(new Event(STORE_EVENT))
  } catch {
    // Ignore storage quota or private mode issues
  }
}

interface AuthContextType {
  user: User | null
  optimisticUser: User | null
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

  const hintedUser = useSyncExternalStore(
    subscribeAuthHint,
    getAuthHintSnapshot,
    getAuthHintServerSnapshot
  )

  const refreshUser = useCallback(async () => {
    try {
      const data = await getCurrentUser()
      if (data && data.success && data.data) {
        setUser(data.data)
        writeAuthHint(data.data)
      } else {
        setUser(null)
        writeAuthHint(null)
      }
    } catch {
      setUser(null)
      writeAuthHint(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    getCurrentUser()
      .then((data) => {
        if (!active) return
        if (data && data.success && data.data) {
          setUser(data.data)
          writeAuthHint(data.data)
        } else {
          setUser(null)
          writeAuthHint(null)
        }
      })
      .catch(() => {
        if (!active) return
        setUser(null)
        writeAuthHint(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const login = useCallback((userData: User) => {
    setUser(userData)
    writeAuthHint(userData)
    setLoading(false)
  }, [])

  const logout = useCallback(async () => {
    try {
      const data = await logoutUser()
      if (!data || !data.success) {
        throw new Error('Logout failed on server')
      }
    } catch {
      // Clear local session state regardless of server logout response
    } finally {
      setUser(null)
      writeAuthHint(null)
      toast.success('Logged out successfully.')
      router.push('/login')
    }
  }, [router])

  const optimisticUser = user ?? (loading ? hintedUser : null)

  return (
    <AuthContext.Provider
      value={{
        user,
        optimisticUser,
        loading,
        login,
        logout,
        refreshUser,
      }}
    >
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
