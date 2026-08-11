'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import {
  Ticket,
  CheckCircle,
  DollarSign,
  QrCode,
  MapPin,
  CalendarDays,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { getBookings } from '@/lib/data'

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export default function UserDashboardPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchDashboardData = async () => {
      try {
        const res = await getBookings({ userId: user.id })
        if (res?.success) {
          setBookings(res.data || [])
        }
      } catch (err) {
        console.error("Error loading user dashboard:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [user])

  const today = new Date()

  // Derived calculations
  const upcomingBookings = bookings.filter(b => {
    const isFuture = b.event?.eventDate ? new Date(b.event.eventDate) >= today : true
    return (b.status === 'CONFIRMED' || b.status === 'PENDING') && isFuture
  })

  const attendedCount = bookings.filter(b => {
    const isPast = b.event?.eventDate ? new Date(b.event.eventDate) < today : false
    return (b.status === 'CONFIRMED' || b.status === 'COMPLETED') && isPast
  }).length

  const totalInvested = bookings
    .filter(b => b.status === 'CONFIRMED' || b.status === 'COMPLETED')
    .reduce((acc, b) => acc + b.total, 0)

  const stats = [
    { label: 'Upcoming Tickets', value: upcomingBookings.reduce((acc, b) => acc + b.quantity, 0).toString(), change: `Across ${upcomingBookings.length} bookings`, icon: Ticket },
    { label: 'Attended Events', value: attendedCount.toString(), change: 'Lifetime total', icon: CheckCircle },
    { label: 'Total Invested', value: `$${totalInvested.toLocaleString()}`, change: 'Confirmed orders', icon: DollarSign },
  ]

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-4 w-24 bg-white/5 rounded" />
            <div className="h-8 w-64 bg-white/5 rounded" />
            <div className="h-4 w-48 bg-white/5 rounded" />
          </div>
          <div className="h-10 w-36 bg-white/5 rounded-xl" />
        </div>
        {/* Stats Skeleton */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-white/5 rounded-2xl border border-white/5" />
          ))}
        </div>
        {/* Active Passes Skeleton */}
        <div className="space-y-4">
          <div className="h-6 w-36 bg-white/5 rounded" />
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map(i => (
              <div key={i} className="h-48 bg-white/5 rounded-2xl border border-white/5" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary font-sans">Attendee Portal</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">My Dashboard</h1>
          <p className="mt-2 text-sm text-zinc-400 font-sans">
            View your upcoming reservations, print digital tickets, and browse history.
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link href="/events">
            <Button className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">
              Browse More Events
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 sm:grid-cols-3"
      >
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              whileHover={{ y: -4, scale: 1.01 }}
              className="rounded-2xl border border-white/5 bg-[#090714] p-5 shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-400 font-sans">{stat.label}</span>
                <Icon className="size-5 text-primary" />
              </div>
              <p className="mt-4 text-3xl font-bold text-white tracking-tight">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold text-primary font-sans">
                {stat.change}
              </p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* My Tickets Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight">My Active Passes</h2>
        {upcomingBookings.length === 0 ? (
          <div className="rounded-2xl border border-white/5 bg-[#090714] p-8 text-center text-zinc-500 font-sans">
            No active passes. Explore new experiences and book one today!
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {upcomingBookings.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-white/5 bg-gradient-to-br from-[#0c0a1a] to-[#090714] overflow-hidden flex flex-col justify-between shadow-lg"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold text-white line-clamp-1">{booking.event?.title || 'Event'}</h3>
                    <span className="shrink-0 rounded-full bg-primary/10 border border-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary font-sans">
                      {booking.status}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm text-zinc-300 font-sans">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="size-4 text-primary shrink-0" />
                      <span>
                        {booking.event?.eventDate ? new Date(booking.event.eventDate).toLocaleDateString(undefined, {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        }) : 'N/A'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-4 text-primary shrink-0" />
                      <span className="line-clamp-1">{booking.event?.location || 'Virtual / TBA'}</span>
                    </div>
                    <div className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                      Quantity: {booking.quantity} {booking.quantity === 1 ? 'Pass' : 'Passes'}
                    </div>
                  </div>
                </div>

                {/* Stub Footer */}
                <div className="border-t border-dashed border-white/10 px-6 py-4 bg-white/[0.01] flex items-center justify-between gap-4">
                  <div className="font-sans">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Ticket Code</p>
                    <p className="text-xs font-mono text-zinc-300 mt-0.5">{booking.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                  <Button variant="outline" size="sm" className="border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors text-xs font-semibold cursor-pointer">
                    <QrCode className="size-3.5 mr-1.5" /> View Pass
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
