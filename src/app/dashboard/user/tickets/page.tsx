'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Ticket, QrCode, MapPin, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { getBookings } from '@/lib/data'

export default function UserTicketsPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchTickets = async () => {
      try {
        const res = await getBookings({ userId: user.id })
        if (res?.success) {
          setBookings(res.data || [])
        }
      } catch (err) {
        console.error("Error fetching tickets:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [user])

  const today = new Date()

  // Filter into upcoming and past active/confirmed/pending passes
  const upcomingTickets = bookings.filter(b => {
    const isFuture = b.event?.eventDate ? new Date(b.event.eventDate) >= today : true
    return (b.status === 'CONFIRMED' || b.status === 'PENDING') && isFuture
  })

  const pastTickets = bookings.filter(b => {
    const isPast = b.event?.eventDate ? new Date(b.event.eventDate) < today : false
    return (b.status === 'CONFIRMED' || b.status === 'COMPLETED') && isPast
  })

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-white/5 rounded" />
          <div className="h-4 w-64 bg-white/5 rounded" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-white/5 rounded-2xl border border-white/5" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      {/* Upcoming Section */}
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">My Active Passes</h1>
          <p className="mt-1.5 text-sm text-zinc-400 font-sans">Present these digital passes at the entry gate of each event.</p>
        </motion.div>

        {upcomingTickets.length === 0 ? (
          <div className="rounded-2xl border border-white/5 bg-[#090714] p-8 text-center text-zinc-500 font-sans">
            No active upcoming passes found.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingTickets.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ y: -4 }}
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

                <div className="border-t border-dashed border-white/10 px-6 py-4 bg-white/[0.01] flex items-center justify-between gap-4">
                  <div className="font-sans">
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Pass Code</p>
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

      {/* Past Passes Section */}
      {pastTickets.length > 0 && (
        <div className="space-y-6 border-t border-white/5 pt-8">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-bold text-white tracking-tight">Past Tickets</h2>
            <p className="mt-1.5 text-sm text-zinc-450 font-sans">History of events you have previously booked or attended.</p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 opacity-60">
            {pastTickets.map((booking, index) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden flex flex-col justify-between shadow-md"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold text-white line-clamp-1">{booking.event?.title || 'Event'}</h3>
                    <span className="shrink-0 rounded-full bg-zinc-500/10 border border-zinc-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 font-sans">
                      Past
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm text-zinc-400 font-sans">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="size-4 text-zinc-500 shrink-0" />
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
                      <MapPin className="size-4 text-zinc-500 shrink-0" />
                      <span className="line-clamp-1">{booking.event?.location || 'Virtual / TBA'}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/5 px-6 py-4 bg-white/[0.01] flex items-center justify-between gap-4">
                  <div className="font-sans">
                    <p className="text-[10px] text-zinc-600 uppercase font-semibold">Pass Code</p>
                    <p className="text-xs font-mono text-zinc-500 mt-0.5">{booking.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
