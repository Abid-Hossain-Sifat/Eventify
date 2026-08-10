'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, Menu, X, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const links = [
    { href: '/', label: 'Home' },
    { href: '/events', label: 'All events' },
    { href: '/dashboard', label: 'Dashboard' },
  ]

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

        <div className="hidden items-center gap-4 md:flex">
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
        </div>

        <button
          aria-label="Toggle navigation"
          className="rounded-xl border border-white/5 bg-white/5 p-2.5 text-white hover:bg-white/10 md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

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
            <Link href="/login" onClick={() => setOpen(false)} className="w-full">
              <Button variant="outline" className="w-full border-white/10 bg-white/5">Login</Button>
            </Link>
            <Link href="/register" onClick={() => setOpen(false)} className="w-full">
              <Button className="w-full bg-gradient-to-r from-primary to-fuchsia-500">Get Started</Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
