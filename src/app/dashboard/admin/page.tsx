'use client'

import React, { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'
import {
  Users as UsersIcon,
  CalendarDays,
  Ticket,
  DollarSign,
  FileSpreadsheet,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getUsers, getEvents, getBookings } from '@/lib/data'
import { EventItem } from '@/lib/types'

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

export default function AdminDashboardPage() {
  const { user } = useAuth()
  const [usersCount, setUsersCount] = useState(0)
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchAdminStats = async () => {
      try {
        const [usersRes, eventsRes, bookingsRes] = await Promise.all([
          getUsers(),
          getEvents(),
          getBookings()
        ])

        if (usersRes?.success) {
          setUsersCount(usersRes.data?.length || 0)
        }
        if (eventsRes?.success) {
          setEvents(eventsRes.data || [])
        }
        if (bookingsRes?.success) {
          setBookings(bookingsRes.data || [])
        }
      } catch (err) {
        console.error("Error loading admin stats:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchAdminStats()
  }, [user])

  const confirmedBookings = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'COMPLETED')
  const totalRevenue = confirmedBookings.reduce((acc, b) => acc + b.total, 0)

  const stats = [
    { label: 'Total Users', value: usersCount.toLocaleString(), change: 'Registered users', icon: UsersIcon },
    { label: 'Platform Events', value: events.length.toString(), change: 'Live listings', icon: CalendarDays },
    { label: 'Total Bookings', value: bookings.length.toString(), change: 'Tickets reserved', icon: Ticket },
    { label: 'Platform Revenue', value: `$${totalRevenue.toLocaleString()}`, change: 'Net transaction amount', icon: DollarSign },
  ]

  // Recent 5 events
  const recentEvents = events.slice(0, 5)
  // Recent 5 bookings
  const recentBookings = bookings.slice(0, 5)

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Header Skeleton */}
        <div className="space-y-2">
          <div className="h-4 w-24 bg-white/5 rounded" />
          <div className="h-8 w-64 bg-white/5 rounded" />
          <div className="h-4 w-48 bg-white/5 rounded" />
        </div>
        {/* Stats Skeleton */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-white/5 rounded-2xl border border-white/5" />
          ))}
        </div>
        {/* Grid Skeleton */}
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
          <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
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
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">System Command</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">
          Overview of platform health, system statistics, and platform activities.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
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

      <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
        {/* Recent Events Listings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">Recent Event Listings</h2>
              <p className="text-xs text-zinc-400 font-sans mt-0.5">Latest events published on the platform.</p>
            </div>
          </div>

          <div className="space-y-4">
            {recentEvents.length === 0 ? (
              <p className="text-zinc-500 font-sans text-sm">No events found.</p>
            ) : (
              recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border border-white/5 rounded-xl p-4 bg-white/[0.01]"
                >
                  <div>
                    <h3 className="font-semibold text-white">{event.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-sans mt-1">
                      <span>By {event.organizer?.name || 'Unknown'}</span>
                      <span className="size-1 rounded-full bg-zinc-600" />
                      <span>
                        {new Date(event.eventDate).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                      <span className="size-1 rounded-full bg-zinc-600" />
                      <span className="text-primary font-medium">{event.category?.name || 'General'}</span>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    event.availableSeats > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {event.availableSeats > 0 ? 'Active' : 'Sold Out'}
                  </span>
                </div>
              ))
            )}
          </div>
        </motion.div>

        {/* Recent Transactions / Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <FileSpreadsheet className="size-5 text-primary" />
            <div>
              <h2 className="text-lg font-bold text-white">Recent Purchases</h2>
              <p className="text-xs text-zinc-400 font-sans mt-0.5">Latest ticket bookings across all events.</p>
            </div>
          </div>

          <div className="space-y-4 font-sans">
            {recentBookings.length === 0 ? (
              <p className="text-zinc-500 text-sm">No ticket bookings recorded.</p>
            ) : (
              recentBookings.map((booking) => (
                <div key={booking.id} className="flex justify-between items-start gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-zinc-200">{booking.event?.title || 'Unknown Event'}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">By {booking.user?.name || 'Guest'} • {booking.quantity} seats</p>
                  </div>
                  <span className={`text-xs rounded-full px-2 py-0.5 font-medium ${
                    booking.status === 'CONFIRMED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    ${booking.total}
                  </span>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
