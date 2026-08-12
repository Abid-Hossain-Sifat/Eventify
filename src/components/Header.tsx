'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, Menu, X, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import Image from 'next/image'

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { user, loading, logout } = useAuth()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [avatarLoaded, setAvatarLoaded] = useState(false)
  const [mobileAvatarLoaded, setMobileAvatarLoaded] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }

  const getProfileLink = () => {
    if (user?.role === 'ADMIN') return '/dashboard/admin/profile'
    if (user?.role === 'ORGANIZER') return '/dashboard/organizer/settings'
    return '/dashboard/user/settings'
  }

  const getDashboardLink = () => {
    if (!user) return '/dashboard'
    const role = user.role.toLowerCase()
    if (role === 'admin') return '/dashboard/admin'
    if (role === 'organizer') return '/dashboard/organizer'
    return '/dashboard/user'
  }

  const links = [
    { href: '/', label: 'Home' },
    { href: '/events', label: 'All events' },
    { href: getDashboardLink(), label: 'Dashboard' },
  ]

  if (pathname.startsWith('/dashboard')) return null

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/65 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-[80%] items-center justify-between px-5 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 font-semibold tracking-tight">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-fuchsia-500 text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.45)] transition-transform duration-300 group-hover:scale-105">
            <CalendarDays className="size-5" />
          </span>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent group-hover:text-white transition-all">
            eventify<span className="text-primary animate-pulse">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm font-medium transition-colors py-1 px-1',
                  isActive 
                    ? 'text-white' 
                    : 'text-muted-foreground hover:text-white'
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-fuchsia-500 shadow-[0_1px_8px_rgba(168,85,247,0.6)]" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Authentication Section */}
        <div className="hidden items-center gap-4 md:flex">
          {loading ? (
            <div className="h-9 w-24 bg-white/5 rounded-xl animate-pulse" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 rounded-full hover:bg-white/5 py-1.5 px-3 transition-all cursor-pointer focus:outline-none"
              >
                {user.profileImage ? (
                  <div className="relative size-8 rounded-full overflow-hidden border border-white/10 bg-white/5">
                    {!avatarLoaded && (
                      <div className="absolute inset-0 bg-white/5 animate-pulse z-10" />
                    )}
                    <Image
                      src={user.profileImage}
                      alt={user.name}
                      fill
                      unoptimized
                      onLoad={() => setAvatarLoaded(true)}
                      className={`object-cover transition-opacity duration-300 ${avatarLoaded ? 'opacity-100' : 'opacity-0'}`}
                    />
                  </div>
                ) : (
                  <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-fuchsia-500 text-xs font-bold text-white shadow-md">
                    {getInitials(user.name)}
                  </div>
                )}
                <span className="text-sm font-medium text-zinc-300 max-w-[120px] truncate hover:text-white">
                  {user.name}
                </span>
              </button>

              {dropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-white/5 bg-[#0c0a1a]/95 backdrop-blur-xl p-2 shadow-2xl z-20 animate-fade-in">
                    <Link 
                      href={getDashboardLink()} 
                      onClick={() => setDropdownOpen(false)}
                      className="flex w-full items-center px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-all font-sans"
                    >
                      Dashboard
                    </Link>
                    <Link 
                      href={getProfileLink()}
                      onClick={() => setDropdownOpen(false)}
                      className="flex w-full items-center px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-all font-sans"
                    >
                      Profile
                    </Link>
                    <hr className="my-1 border-white/5" />
                    <button
                      onClick={() => {
                        setDropdownOpen(false)
                        logout()
                      }}
                      className="flex w-full items-center px-4 py-2 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-all font-sans cursor-pointer text-left"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="outline" size="sm" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all">
                  <UserRound data-icon="inline-start" className="size-4" />
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_14px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:brightness-110">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        <button
          aria-label="Toggle navigation"
          className="rounded-xl border border-white/5 bg-white/5 p-2.5 text-white hover:bg-white/10 md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/5 bg-background/95 px-6 py-5 md:hidden animate-fade-in backdrop-blur-2xl">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-xl px-4 py-3 text-sm transition-all",
                pathname === link.href 
                  ? "bg-primary/10 text-white font-medium" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2 pt-4 border-t border-white/5">
            {loading ? (
              <div className="h-10 w-full bg-white/5 rounded-xl animate-pulse" />
            ) : user ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 mb-2">
                  {user.profileImage ? (
                    <div className="relative size-10 rounded-full overflow-hidden border border-white/10 bg-white/5">
                      {!mobileAvatarLoaded && (
                        <div className="absolute inset-0 bg-white/5 animate-pulse z-10" />
                      )}
                      <Image
                        src={user.profileImage}
                        alt={user.name}
                        fill
                        unoptimized
                        onLoad={() => setMobileAvatarLoaded(true)}
                        className={`object-cover transition-opacity duration-300 ${mobileAvatarLoaded ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </div>
                  ) : (
                    <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-fuchsia-500 text-sm font-bold text-white shadow-md">
                      {getInitials(user.name)}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white truncate max-w-[150px]">{user.name}</span>
                    <span className="text-xs text-zinc-400 truncate max-w-[150px]">{user.email}</span>
                  </div>
                </div>
                <Link
                  href={getDashboardLink()}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white transition-all font-sans"
                >
                  Dashboard
                </Link>
                <Link
                  href={getProfileLink()}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white transition-all font-sans"
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    setOpen(false)
                    logout()
                  }}
                  className="rounded-xl px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all font-sans text-left cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="w-full">
                  <Button variant="outline" className="w-full border-white/10 bg-white/5">Login</Button>
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className="w-full">
                  <Button className="w-full bg-gradient-to-r from-primary to-fuchsia-500">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
