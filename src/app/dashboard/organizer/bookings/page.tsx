'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Ticket, Search } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getBookings } from '@/lib/data'

export default function OrganizerBookingsPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (!user) return

    const fetchBookings = async () => {
      try {
        const res = await getBookings()
        if (res?.success) {
          // Filter bookings where the booked event belongs to this organizer
          const allBookings = res.data || []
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
  }, [user])

  // Filter bookings by search term (customer name, email, event title, or booking ID)
  const filteredBookings = bookings.filter(b => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.user?.name || '').toLowerCase().includes(term) ||
      (b.user?.email || '').toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-white/5 rounded" />
          <div className="h-4 w-64 bg-white/5 rounded" />
        </div>
        <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Tickets & Bookings</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Track purchase registrations, manage attendee checklists, and verify pass issuances.</p>
      </motion.div>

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
          {filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 font-sans">
              No bookings found.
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
