'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import {
  ShieldCheck,
  CalendarDays,
  User,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function DashboardPortal() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login?redirect=/dashboard')
      } else {
        const role = user.role.toLowerCase()
        if (role === 'admin') {
          router.push('/dashboard/admin')
        } else if (role === 'organizer') {
          router.push('/dashboard/organizer')
        } else {
          router.push('/dashboard/user')
        }
      }
    }
  }, [user, loading, router])

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07070b] text-white">
        <div className="size-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }
  const roles = [
    {
      title: 'Admin Command',
      description: 'Manage platform operations, review approval queues, configure settings, and audit system action logs.',
      href: '/dashboard/admin',
      icon: ShieldCheck,
      color: 'from-blue-600 to-indigo-600',
      shadow: 'rgba(59,130,246,0.25)',
      badge: 'System Control',
    },
    {
      title: 'Organizer Space',
      description: 'Host and publish premium experiences, manage event details, track active ticketing, and review earnings.',
      href: '/dashboard/organizer',
      icon: CalendarDays,
      color: 'from-primary to-fuchsia-600',
      shadow: 'rgba(168,85,247,0.25)',
      badge: 'Creator Studio',
    },
    {
      title: 'Attendee Portal',
      description: 'View active ticket passes, browse booking receipts, download pass QR codes, and search events.',
      href: '/dashboard/user',
      icon: User,
      color: 'from-rose-500 to-pink-600',
      shadow: 'rgba(244,63,94,0.25)',
      badge: 'My Account',
    },
  ]

  return (
    <main className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-center py-16 px-6 sm:px-8">
      {/* Soft cosmic backdrop glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(168,85,247,0.1),transparent_50%)] -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_65%,rgba(236,72,153,0.06),transparent_50%)] -z-10" />

      <div className="max-w-5xl w-full flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mb-12"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary shadow-[0_0_12px_rgba(168,85,247,0.15)] mb-4">
            <Sparkles className="size-3.5" />
            <span>Interactive Demo Roles</span>
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl bg-gradient-to-b from-white to-zinc-300 bg-clip-text text-transparent">
            Dashboard Hub
          </h1>
          <p className="mt-4 text-base text-zinc-400 font-sans leading-relaxed">
            Select a custom dashboard interface to explore distinct user layouts, roles, metrics, and configurations.
          </p>
        </motion.div>

        {/* Roles List Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid gap-6 w-full md:grid-cols-3"
        >
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <motion.div
                key={role.title}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative rounded-2xl border border-white/5 bg-[#0c0a18]/40 backdrop-blur-xl p-6 shadow-2xl flex flex-col justify-between hover:border-primary/20 transition-colors"
                style={{
                  boxShadow: `0 10px 40px -10px rgba(0,0,0,0.5), 0 0 25px -5px ${role.shadow}`,
                }}
              >
                <div className="space-y-6">
                  {/* Icon Block */}
                  <div className={`flex size-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${role.color} text-white shadow-lg`}>
                    <Icon className="size-6" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 font-sans">
                      {role.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                      {role.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {role.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5">
                  <Link
                    href={role.href}
                    className="inline-flex items-center gap-2 text-xs font-bold text-white group-hover:text-primary transition-colors cursor-pointer"
                  >
                    Enter Workspace <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </main>
  )
}
