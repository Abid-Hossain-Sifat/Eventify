'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Ticket, Search, Filter } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getBookings, getEvents } from '@/lib/data'

export default function OrganizerBookingsPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [organizerEvents, setOrganizerEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  // Filter States
  const [selectedEventId, setSelectedEventId] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  // Fetch organizer events once on mount/load
  useEffect(() => {
    if (!user) return
    const fetchEvents = async () => {
      try {
        const res = await getEvents({ organizerId: user.id })
        if (res?.success) {
          setOrganizerEvents(res.data || [])
        }
      } catch (err) {
        console.error("Error fetching organizer events:", err)
      }
    }
    fetchEvents()
  }, [user])

  // Fetch bookings with active filters
  useEffect(() => {
    if (!user) return

    const fetchBookings = async () => {
      setLoading(true)
      try {
        const params: any = {}
        if (selectedEventId) params.eventId = selectedEventId
        if (selectedStatus) params.status = selectedStatus
        if (fromDate) params.from = fromDate
        if (toDate) params.to = toDate

        const res = await getBookings(params)
        if (res?.success) {
          const allBookings = res.data || []
          // Safeguard: Filter bookings to ensure only current organizer's events are shown
          const filtered = allBookings.filter(
            (b: any) => b.event?.organizerId === user.id
          )
          setBookings(filtered)
        }
      } catch (err) {
        console.error("Error loading organizer bookings:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [user, selectedEventId, selectedStatus, fromDate, toDate])

  // Local client-side search query (customer name, email, event title, or booking ID)
  const filteredBookings = bookings.filter(b => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.user?.name || '').toLowerCase().includes(term) ||
      (b.user?.email || '').toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Tickets & Bookings</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Track purchase registrations, manage attendee checklists, and verify pass issuances.</p>
      </motion.div>

      {/* Server-side Filters Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 5 }} 
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-4 sm:grid-cols-4 font-sans bg-[#090714] border border-white/5 p-5 rounded-2xl"
      >
        {/* Event Selector */}
        <div className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Filter by Event
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-white/10 bg-[#090714] px-3 text-xs text-white outline-none focus:border-primary/50 transition-all cursor-pointer font-normal"
          >
            <option value="">All Events</option>
            {organizerEvents.map((evt) => (
              <option key={evt.id} value={evt.id}>
                {evt.title}
              </option>
            ))}
          </select>
        </div>

        {/* Status Selector */}
        <div className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Booking Status
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-white/10 bg-[#090714] px-3 text-xs text-white outline-none focus:border-primary/50 transition-all cursor-pointer font-normal"
          >
            <option value="">All Statuses</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="CANCELLED">CANCELLED</option>
            <option value="PENDING">PENDING</option>
          </select>
        </div>

        {/* Date From */}
        <div className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          From Date
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-white outline-none focus:border-primary/50 transition-all cursor-pointer font-normal text-zinc-300"
          />
        </div>

        {/* Date To */}
        <div className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          To Date
          <div className="relative flex items-center mt-1 w-full">
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-white outline-none focus:border-primary/50 transition-all cursor-pointer font-normal text-zinc-300"
            />
            {(selectedEventId || selectedStatus || fromDate || toDate) && (
              <button
                onClick={() => {
                  setSelectedEventId('')
                  setSelectedStatus('')
                  setFromDate('')
                  setToDate('')
                }}
                className="absolute -bottom-5 right-0 text-[10px] lowercase text-primary hover:underline font-semibold cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Main Search & Bookings Table Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search bookings by customer name, email, or booking ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-16 text-center text-zinc-400 font-sans animate-pulse">
              Loading bookings matching filters...
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-16 text-center text-zinc-500 font-sans">
              No bookings found matching selected filters.
            </div>
          ) : (
            <table className="w-full min-w-[650px] text-left text-sm font-sans">
              <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
                <tr>
                  <th className="px-5 py-3 font-medium">Booking ID</th>
                  <th className="px-5 py-3 font-medium">Customer Details</th>
                  <th className="px-5 py-3 font-medium">Event Name</th>
                  <th className="px-5 py-3 font-medium">Tickets</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                    <td className="px-5 py-4 font-mono text-zinc-350">{booking.id.slice(0, 8).toUpperCase()}</td>
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-semibold text-white">{booking.user?.name || 'Guest'}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{booking.user?.email || 'N/A'}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-zinc-400">{booking.event?.title || 'N/A'}</td>
                    <td className="px-5 py-4 text-zinc-400">
                      {booking.quantity} {booking.quantity === 1 ? 'ticket' : 'tickets'}
                    </td>
                    <td className="px-5 py-4 text-white font-semibold">${booking.total.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        booking.status === 'CONFIRMED'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : booking.status === 'PENDING'
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-zinc-500">
                      {new Date(booking.createdAt || booking.date).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>
    </div>
  )
}
