'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Receipt,
  Settings,
  LogOut,
  Home,
  Menu,
  X,
  Tag,
} from 'lucide-react'

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { user, loading, logout } = useAuth()

  useEffect(() => {
    if (!loading && (!user || user.role !== 'ADMIN')) {
      if (!user) {
        router.push(`/login?redirect=${pathname}`)
      } else {
        router.push('/unauthorized')
      }
    }
  }, [user, loading, router, pathname])

  if (loading || !user || user.role !== 'ADMIN') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07070b] text-white">
        <div className="size-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const navLinks = [
    { name: 'Dashboard', href: '/dashboard/admin', icon: <LayoutDashboard className="size-5" /> },
    { name: 'Manage Users', href: '/dashboard/admin/users', icon: <Users className="size-5" /> },
    { name: 'Manage Categories', href: '/dashboard/admin/categories', icon: <Tag className="size-5" /> },
    { name: 'Manage Events', href: '/dashboard/admin/events', icon: <CalendarDays className="size-5" /> },
    { name: 'Transactions', href: '/dashboard/admin/transactions', icon: <Receipt className="size-5" /> },
    { name: 'Settings', href: '/dashboard/admin/settings', icon: <Settings className="size-5" /> },
  ]

  const sidebarContent = () => (
    <div className="flex flex-col justify-between h-full p-6 bg-[#090714] border-r border-white/5 select-none text-white">
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2 py-3">
          <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-fuchsia-500 text-primary-foreground shadow-[0_0_12px_rgba(168,85,247,0.4)]">
              <CalendarDays className="size-4" />
            </span>
            <span className="text-lg font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              eventify<span className="text-primary">.</span>
            </span>
          </Link>
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="space-y-1 relative">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium transition-colors duration-200 relative z-10 cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="adminActiveIndicator"
                    className="absolute inset-0 bg-primary/20 border border-primary/30 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.15)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.icon}
                <span className="text-[15px]">{link.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-white/5 pt-4 space-y-1">
        <Link 
          href="/"
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium text-zinc-400 hover:text-white hover:bg-white/[0.02] transition-colors cursor-pointer"
        >
          <Home className="size-5" />
          <span className="text-[15px]">Back to Home</span>
        </Link>

        <button 
          onClick={logout}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium text-zinc-400 hover:bg-red-950/20 hover:text-red-400 transition-colors cursor-pointer"
        >
          <LogOut className="size-5" />
          <span className="text-[15px]">Sign Out</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#07070b] relative overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r border-white/5 bg-[#090714] sticky top-0 h-screen">
        {sidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 w-64 bg-[#090714] z-50 shadow-2xl lg:hidden h-screen"
            >
              {sidebarContent()}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden w-full bg-[#090714]/80 backdrop-blur-md border-b border-white/5 p-4 flex items-center justify-between sticky top-0 z-30">
          <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-fuchsia-500 text-primary-foreground">
              <CalendarDays className="size-3.5" />
            </span>
            <span className="text-base font-bold text-white">
              eventify<span className="text-primary">.</span>
            </span>
          </Link>
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 rounded-xl bg-white/5 text-zinc-300 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Menu className="size-5" />
          </button>
        </header>

        {user?.isSuspended && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-3.5 text-amber-400 text-sm font-sans flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Your account is suspended — some actions are disabled. Contact support.</span>
          </div>
        )}

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
