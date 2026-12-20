'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, LayoutDashboard, UserCircle2, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { SafeEventImage } from '@/components/ui/SafeEventImage'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { optimisticUser, logout } = useAuth()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setDropdownOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (pathname.startsWith('/dashboard')) return null

  const activeUser = optimisticUser

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'U'

  const getDashboardLink = () => {
    if (!activeUser) return '/dashboard'
    const role = activeUser.role.toLowerCase()
    if (role === 'admin') return '/dashboard/admin'
    if (role === 'organizer') return '/dashboard/organizer'
    return '/dashboard/user'
  }

  const getProfileLink = () => {
    if (!activeUser) return '/dashboard'
    const role = activeUser.role.toLowerCase()
    if (role === 'admin') return '/dashboard/admin/settings'
    if (role === 'organizer') return '/dashboard/organizer/settings'
    return '/dashboard/user/settings'
  }

  const links = [
    { href: '/', label: 'Home', match: (p: string) => p === '/' },
    {
      href: '/events',
      label: 'All Events',
      match: (p: string) => p === '/events' || p.startsWith('/events/'),
    },
    {
      href: getDashboardLink(),
      label: 'Dashboard',
      match: (p: string) => p.startsWith('/dashboard'),
    },
  ]

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E8E5DF] bg-[#FAF9F7]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Eventify home" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = link.match(pathname)
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative rounded-xl px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#6C3CE9]/10 text-[#6C3CE9] font-semibold'
                    : 'text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]'
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center justify-end gap-3 md:flex min-w-[180px]">
          {activeUser ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                aria-label="Open account menu"
                className="flex items-center gap-2.5 rounded-full border border-[#E8E5DF] bg-white py-1.5 pl-1.5 pr-3 shadow-xs transition-all hover:border-[#6C3CE9]/30 hover:shadow-sm"
              >
                {activeUser.profileImage ? (
                  <div className="relative size-7 overflow-hidden rounded-full bg-[#F3F1EC]">
                    <SafeEventImage
                      src={activeUser.profileImage}
                      alt={activeUser.name}
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#6C3CE9] text-xs font-bold text-white">
                    {getInitials(activeUser.name)}
                  </span>
                )}
                <span className="max-w-[120px] truncate text-sm font-semibold text-[#14121F]">
                  {activeUser.name}
                </span>
                <ChevronDown className="size-3.5 text-[#5C596E]" aria-hidden="true" />
              </button>

              {dropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setDropdownOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="menu"
                    className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-[#E8E5DF] bg-white p-1.5 shadow-[0_16px_40px_-12px_rgba(20,18,31,0.16)]"
                  >
                    <div className="border-b border-[#E8E5DF] px-3 py-2.5 mb-1">
                      <p className="truncate text-sm font-semibold text-[#14121F]">
                        {activeUser.name}
                      </p>
                      <p className="truncate text-xs text-[#5C596E]">{activeUser.email}</p>
                    </div>
                    <Link
                      href={getDashboardLink()}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#14121F] hover:bg-[#F3F1EC] transition-colors"
                    >
                      <LayoutDashboard className="size-4 text-[#6C3CE9]" aria-hidden="true" />
                      Dashboard
                    </Link>
                    <Link
                      href={getProfileLink()}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#14121F] hover:bg-[#F3F1EC] transition-colors"
                    >
                      <UserCircle2 className="size-4 text-[#6C3CE9]" aria-hidden="true" />
                      Profile & Settings
                    </Link>
                    <hr className="my-1 border-[#E8E5DF]" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setDropdownOpen(false)
                        void logout()
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="font-semibold text-[#14121F]">
                  Log in
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get started</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          className="inline-flex size-11 items-center justify-center rounded-xl border border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC] md:hidden transition-colors"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E8E5DF] bg-white px-4 py-5 md:hidden shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive = link.match(pathname)
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#6C3CE9]/10 text-[#6C3CE9] font-semibold'
                      : 'text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className="mt-4 border-t border-[#E8E5DF] pt-4">
            {activeUser ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 rounded-xl bg-[#FAF9F7] p-3">
                  {activeUser.profileImage ? (
                    <div className="relative size-10 overflow-hidden rounded-full bg-[#F3F1EC] shrink-0">
                      <SafeEventImage
                        src={activeUser.profileImage}
                        alt={activeUser.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#6C3CE9] text-sm font-bold text-white">
                      {getInitials(activeUser.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#14121F]">
                      {activeUser.name}
                    </p>
                    <p className="truncate text-xs text-[#5C596E]">{activeUser.email}</p>
                  </div>
                </div>
                <Link
                  href={getProfileLink()}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium text-[#14121F] hover:bg-[#F3F1EC]"
                >
                  Profile & Settings
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    void logout()
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="min-h-[44px] w-full">
                    Log in
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setOpen(false)}>
                  <Button className="min-h-[44px] w-full">Get started</Button>
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
