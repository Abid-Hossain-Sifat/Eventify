'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  QrCode,
  Ticket,
  Wallet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TicketPassModal } from '@/components/dashboard/TicketPassModal'
import { useAuth } from '@/context/AuthContext'
import { getAllBookings } from '@/lib/data'
import {
  formatAmountBDT,
  formatEventDate,
  formatEventTime,
  formatPriceBDT,
} from '@/lib/format'
import type { BookingItem } from '@/lib/types'

export default function UserDashboardClient() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<BookingItem[]>([])
  const [loadedAt, setLoadedAt] = useState(0)
  const [loading, setLoading] = useState(true)
  const [activePass, setActivePass] = useState<BookingItem | null>(null)

  useEffect(() => {
    if (!user) return
    const load = async () => {
      try {
        const res = await getAllBookings({ userId: user.id })
        if (res?.success) {
          setBookings(res.data || [])
          setLoadedAt(Date.now())
        }
      } catch (err) {
        console.error('Error loading user dashboard:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [user])

  const nowMs = loadedAt
  const upcomingBookings = bookings.filter((b) => {
    const isFuture = b.event?.eventDate
      ? new Date(b.event.eventDate).getTime() >= nowMs
      : true
    return (b.status === 'CONFIRMED' || b.status === 'PENDING') && isFuture
  })

  const attendedCount = bookings.filter((b) => {
    const isPast = b.event?.eventDate
      ? new Date(b.event.eventDate).getTime() < nowMs
      : false
    return (b.status === 'CONFIRMED' || b.status === 'COMPLETED') && isPast
  }).length

  const totalSpent = bookings
    .filter((b) => b.status === 'CONFIRMED' || b.status === 'COMPLETED')
    .reduce((sum, b) => sum + b.total, 0)

  const stats = [
    {
      label: 'Upcoming Passes',
      value: upcomingBookings.reduce((sum, b) => sum + b.quantity, 0).toLocaleString('en-BD'),
      sub: `Across ${upcomingBookings.length} ${upcomingBookings.length === 1 ? 'booking' : 'bookings'}`,
      icon: Ticket,
    },
    {
      label: 'Attended Events',
      value: attendedCount.toLocaleString('en-BD'),
      sub: 'Completed visits',
      icon: CheckCircle2,
    },
    {
      label: 'Total Spent',
      value: formatAmountBDT(totalSpent),
      sub: 'Confirmed orders in BDT',
      icon: Wallet,
    },
  ]

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-64 rounded-lg bg-[#E8E5DF]" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-[20px] border border-[#E8E5DF] bg-white" />
          ))}
        </div>
        <div className="h-56 rounded-[20px] border border-[#E8E5DF] bg-white" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
            Attendee Workspace
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            Welcome, {user?.name?.split(' ')[0] || 'Attendee'}
          </h1>
          <p className="mt-1 text-sm text-[#5C596E]">
            View your upcoming passes, ticket codes, and past Dhaka experiences.
          </p>
        </div>

        <Link href="/events">
          <Button>Browse Events</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-[20px] border border-[#E8E5DF] bg-white p-5 shadow-[0_2px_10px_rgba(20,18,31,0.03)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                  {stat.label}
                </span>
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-[#14121F]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#5C596E]">{stat.sub}</p>
            </div>
          )
        })}
      </div>

      {/* Upcoming Passes */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#14121F]">
            My Upcoming Passes
          </h2>
          {upcomingBookings.length > 0 && (
            <Link
              href="/dashboard/user/tickets"
              className="text-xs font-semibold text-[#6C3CE9] hover:underline"
            >
              View all tickets
            </Link>
          )}
        </div>

        {upcomingBookings.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[#D6D2C9] bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#14121F]">
              No upcoming bookings yet
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5C596E]">
              Explore concerts, tech talks, and weekend workshops across Dhaka and reserve your first seat.
            </p>
            <Link href="/events" className="mt-5 inline-block">
              <Button>Explore Events</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {upcomingBookings.map((booking) => (
              <article
                key={booking.id}
                className="flex w-full max-w-full min-w-0 box-border flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]"
              >
                <div className="min-w-0 p-5 space-y-4 sm:p-6">
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <Link
                      href={booking.event?.id ? `/events/${booking.event.id}` : '/events'}
                      className="min-w-0 flex-1 font-display text-lg font-bold text-[#14121F] hover:text-[#6C3CE9] transition-colors line-clamp-2 break-words"
                    >
                      {booking.event?.title || 'Event'}
                    </Link>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        booking.status === 'CONFIRMED'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-2 text-xs text-[#5C596E]">
                    <p className="flex min-w-0 items-center gap-2">
                      <CalendarDays className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                      <span className="min-w-0 break-words">
                        {booking.event?.eventDate
                          ? formatEventDate(booking.event.eventDate, { includeWeekday: true })
                          : 'Date TBA'}
                      </span>
                    </p>
                    <p className="flex min-w-0 items-center gap-2">
                      <Clock3 className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                      <span className="min-w-0 break-words">
                        {booking.event?.eventDate
                          ? `${formatEventTime(booking.event.eventDate)} (Dhaka)`
                          : 'Time TBA'}
                      </span>
                    </p>
                    <p className="flex min-w-0 items-start gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                      <span className="min-w-0 flex-1 break-words">{booking.event?.location || 'Dhaka Venue'}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#14121F]">
                    <span>
                      {booking.quantity} {booking.quantity === 1 ? 'Seat' : 'Seats'}
                    </span>
                    <span>{formatPriceBDT(booking.total)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#E8E5DF] bg-[#FAF9F7] px-5 py-3.5 sm:px-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5C596E]">
                      Pass Code
                    </p>
                    <p className="font-mono text-xs font-bold text-[#14121F]">
                      {booking.id.slice(0, 8).toUpperCase()}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-[44px] sm:min-h-0"
                    onClick={() => setActivePass(booking)}
                  >
                    <QrCode className="size-3.5" aria-hidden="true" />
                    View Pass
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <TicketPassModal
        booking={activePass}
        attendeeName={user?.name || 'Attendee'}
        onClose={() => setActivePass(null)}
      />
    </div>
  )
}

