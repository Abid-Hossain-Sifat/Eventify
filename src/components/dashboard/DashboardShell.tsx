'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Home, LogOut, Menu, X, AlertTriangle } from 'lucide-react'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { SafeEventImage } from '@/components/ui/SafeEventImage'
import { useAuth } from '@/context/AuthContext'

export interface DashboardNavItem {
  name: string
  href: string
  icon: React.ReactNode
}

interface DashboardShellProps {
  requiredRole: 'USER' | 'ORGANIZER' | 'ADMIN'
  roleLabel: string
  navLinks: DashboardNavItem[]
  children: React.ReactNode
}

export function DashboardShell({
  requiredRole,
  roleLabel,
  navLinks,
  children,
}: DashboardShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, loading, logout } = useAuth()

  useEffect(() => {
    if (!loading && (!user || user.role !== requiredRole)) {
      if (!user) {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`)
      } else {
        router.replace('/unauthorized')
      }
    }
  }, [user, loading, requiredRole, router, pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  if (loading || !user || user.role !== requiredRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F7]">
        <div className="flex flex-col items-center gap-3">
          <div className="size-9 animate-spin rounded-full border-3 border-[#6C3CE9] border-t-transparent" />
          <p className="text-sm font-medium text-[#5C596E]">Loading workspace...</p>
        </div>
      </div>
    )
  }

  const initials =
    user.name
      ?.split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'U'

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-white p-5 text-[#14121F]">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1 pt-1">
          <Link href="/" aria-label="Eventify home">
            <BrandLogo />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC] lg:hidden"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* Role & Profile Summary */}
        <div className="flex items-center gap-3 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-3">
          {user.profileImage ? (
            <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-[#F3F1EC]">
              <SafeEventImage
                src={user.profileImage}
                alt={user.name}
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
          ) : (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#6C3CE9] text-xs font-bold text-white">
              {initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#14121F]">{user.name}</p>
            <span className="inline-block rounded-full bg-[#6C3CE9]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6C3CE9]">
              {roleLabel}
            </span>
          </div>
        </div>

        <nav aria-label="Dashboard navigation" className="space-y-1">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== `/dashboard/${requiredRole.toLowerCase()}` &&
                pathname.startsWith(`${link.href}/`))
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#6C3CE9]/10 text-[#6C3CE9] font-semibold'
                    : 'text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]'
                }`}
              >
                <span className="shrink-0">{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="space-y-1 border-t border-[#E8E5DF] pt-4">
        <Link
          href="/"
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F] transition-colors"
        >
          <Home className="size-4.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <button
          type="button"
          onClick={() => void logout()}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="size-4.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#FAF9F7] text-[#14121F]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-[#E8E5DF] bg-white lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#14121F]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-10 w-68 border-r border-[#E8E5DF] bg-white shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E8E5DF] bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <Link href="/" aria-label="Eventify home">
            <BrandLogo />
          </Link>
          <button
            type="button"
            aria-label="Open dashboard menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="flex size-10 items-center justify-center rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] text-[#14121F] hover:bg-[#F3F1EC]"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </header>

        {user.isSuspended && (
          <div
            role="alert"
            className="flex items-center gap-2.5 border-b border-amber-200 bg-amber-50 px-6 py-3 text-xs font-semibold text-amber-900"
          >
            <AlertTriangle className="size-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>
              Your account is currently suspended — ticket booking and event publishing are disabled. Contact support@eventify.bd for help.
            </span>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

