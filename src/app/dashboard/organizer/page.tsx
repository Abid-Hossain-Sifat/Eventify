'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import {
  CalendarDays,
  Plus,
  Ticket,
  Percent,
  DollarSign,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { getEvents, getBookings } from '@/lib/data'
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

export default function OrganizerDashboardPage() {
  const { user } = useAuth()
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (!user) return

    const fetchData = async () => {
      try {
        const [eventsRes, bookingsRes] = await Promise.all([
          getEvents({ organizerId: user.id }),
          getBookings()
        ])

        if (eventsRes?.success) {
          setEvents(eventsRes.data || [])
        }
        if (bookingsRes?.success) {
          // Filter bookings that belong to this organizer's events
          const allBookings = bookingsRes.data || []
          const filtered = allBookings.filter(
            (b: any) => b.event?.organizerId === user.id
          )
          setBookings(filtered)
        }
      } catch (err) {
        console.error("Error loading organizer dashboard stats:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  // Calculations
  const activeBookings = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'PENDING')
  const seatsSold = activeBookings.reduce((acc, b) => acc + b.quantity, 0)
  const totalCapacity = events.reduce((acc, e) => acc + e.totalSeats, 0)
  const bookingRate = totalCapacity > 0 ? ((seatsSold / totalCapacity) * 100).toFixed(1) + '%' : '0.0%'
  const totalRevenue = activeBookings.reduce((acc, b) => acc + b.total, 0)

  const stats = [
    { label: 'Created Events', value: events.length.toString(), change: `${events.filter(e => !e.isDeleted).length} active`, icon: CalendarDays },
    { label: 'Tickets Sold', value: seatsSold.toLocaleString(), change: `From ${activeBookings.length} bookings`, icon: Ticket },
    { label: 'Booking Rate', value: bookingRate, change: `Capacity: ${totalCapacity}`, icon: Percent },
    { label: 'Total Earnings', value: `$${totalRevenue.toLocaleString()}`, change: 'Net revenue', icon: DollarSign },
  ]

  // Filter events by search term
  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
          <div className="h-10 w-40 bg-white/5 rounded-xl" />
        </div>
        {/* Stats Grid Skeleton */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-white/5 rounded-2xl border border-white/5" />
          ))}
        </div>
        {/* Table Skeleton */}
        <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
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
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Creator Space</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Organizer Dashboard</h1>
          <p className="mt-2 text-sm text-zinc-400 font-sans">
            Create, publish, and manage all your host experiences.
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link href="/dashboard/organizer/create-event">
            <Button className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">
              <Plus className="size-4 mr-2" /> Create New Event
            </Button>
          </Link>
        </motion.div>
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

      {/* Events Table Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="border-b border-white/5 p-5">
          <h2 className="font-bold text-white text-lg">My Created Events</h2>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">Manage details, see sales, and modify statuses.</p>
        </div>

        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search my events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          {filteredEvents.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 font-sans">
              No events found. Click "Create New Event" to get started!
            </div>
          ) : (
            <table className="w-full min-w-[650px] text-left text-sm font-sans">
              <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
                <tr>
                  <th className="px-5 py-3 font-medium">Event</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Tickets Sold</th>
                  <th className="px-5 py-3 font-medium">Gross Revenue</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => {
                  const eventBookings = bookings.filter(b => b.eventId === event.id && (b.status === 'CONFIRMED' || b.status === 'PENDING'))
                  const eventSold = eventBookings.reduce((acc, b) => acc + b.quantity, 0)
                  const eventRevenue = eventBookings.reduce((acc, b) => acc + b.total, 0)
                  const status = event.isDeleted ? 'Deleted' : event.availableSeats > 0 ? 'Active' : 'Sold Out'
                  
                  return (
                    <tr
                      key={event.id}
                      className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors"
                    >
                      <td className="px-5 py-4 font-semibold text-white">{event.title}</td>
                      <td className="px-5 py-4 text-zinc-400">
                        {new Date(event.eventDate).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-5 py-4 text-zinc-400">
                        {eventSold} / {event.totalSeats}
                      </td>
                      <td className="px-5 py-4 text-zinc-400 font-medium">${eventRevenue.toLocaleString()}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : status === 'Sold Out'
                              ? 'bg-amber-500/10 text-amber-400'
                              : 'bg-zinc-500/10 text-zinc-400'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>
    </div>
  )
}
