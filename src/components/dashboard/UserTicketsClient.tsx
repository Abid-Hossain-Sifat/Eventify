'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarDays, Clock3, MapPin, QrCode } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TicketPassModal } from '@/components/dashboard/TicketPassModal'
import { useAuth } from '@/context/AuthContext'
import { getAllBookings } from '@/lib/data'
import { formatEventDate, formatEventTime, formatPriceBDT } from '@/lib/format'
import type { BookingItem } from '@/lib/types'

export default function UserTicketsClient() {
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
        console.error('Error fetching tickets:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [user])

  const nowMs = loadedAt
  const upcomingTickets = bookings.filter((b) => {
    const isFuture = b.event?.eventDate
      ? new Date(b.event.eventDate).getTime() >= nowMs
      : true
    return (b.status === 'CONFIRMED' || b.status === 'PENDING') && isFuture
  })

  const pastTickets = bookings.filter((b) => {
    const isPast = b.event?.eventDate
      ? new Date(b.event.eventDate).getTime() < nowMs
      : false
    return (b.status === 'CONFIRMED' || b.status === 'COMPLETED') && isPast
  })

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-9 w-48 rounded-lg bg-[#E8E5DF]" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 rounded-[20px] border border-[#E8E5DF] bg-white" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
              My Tickets
            </h1>
            <p className="mt-1 text-sm text-[#5C596E]">
              Present these digital passes at the venue entrance.
            </p>
          </div>
          <Link href="/events">
            <Button variant="outline">Browse more events</Button>
          </Link>
        </div>

        {upcomingTickets.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[#D6D2C9] bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#14121F]">
              No active passes right now
            </p>
            <p className="mt-1 text-sm text-[#5C596E]">
              Reserve seats for any upcoming event in Dhaka to see your pass here.
            </p>
            <Link href="/events" className="mt-5 inline-block">
              <Button>Find events</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {upcomingTickets.map((booking) => (
              <article
                key={booking.id}
                className="flex w-full max-w-full min-w-0 box-border flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]"
              >
                <div className="min-w-0 p-5 space-y-3.5">
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <h2 className="min-w-0 flex-1 font-display text-base font-bold text-[#14121F] line-clamp-2 break-words">
                      {booking.event?.title || 'Event'}
                    </h2>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                      {booking.status}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-1.5 text-xs text-[#5C596E]">
                    <p className="flex min-w-0 items-center gap-2">
                      <CalendarDays className="size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                      <span className="min-w-0 break-words">
                        {booking.event?.eventDate
                          ? formatEventDate(booking.event.eventDate)
                          : 'Date TBA'}
                      </span>
                    </p>
                    <p className="flex min-w-0 items-center gap-2">
                      <Clock3 className="size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                      <span className="min-w-0 break-words">
                        {booking.event?.eventDate
                          ? formatEventTime(booking.event.eventDate)
                          : 'Time TBA'}
                      </span>
                    </p>
                    <p className="flex min-w-0 items-start gap-2">
                      <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                      <span className="min-w-0 flex-1 break-words">{booking.event?.location || 'Dhaka'}</span>
                    </p>
                  </div>

                  <p className="text-xs font-semibold text-[#14121F]">
                    {booking.quantity} {booking.quantity === 1 ? 'Pass' : 'Passes'} ·{' '}
                    {formatPriceBDT(booking.total)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#E8E5DF] bg-[#FAF9F7] px-5 py-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5C596E]">
                      Code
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
      </div>

      {pastTickets.length > 0 && (
        <section className="space-y-4 border-t border-[#E8E5DF] pt-8">
          <h2 className="font-display text-xl font-bold text-[#14121F]">Past Passes</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pastTickets.map((booking) => (
              <article
                key={booking.id}
                className="flex w-full max-w-full min-w-0 box-border flex-col justify-between overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white/75 opacity-80"
              >
                <div className="min-w-0 p-5 space-y-2.5">
                  <div className="flex min-w-0 items-start justify-between gap-2">
                    <h3 className="min-w-0 flex-1 font-display text-base font-bold text-[#14121F] line-clamp-2 break-words">
                      {booking.event?.title || 'Event'}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[#F3F1EC] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#5C596E]">
                      Past
                    </span>
                  </div>
                  <p className="text-xs text-[#5C596E] break-words">
                    {booking.event?.eventDate
                      ? `${formatEventDate(booking.event.eventDate)} · ${formatEventTime(booking.event.eventDate)}`
                      : 'N/A'}
                  </p>
                  <p className="text-xs text-[#5C596E] break-words">
                    {booking.event?.location || 'Dhaka'}
                  </p>
                </div>
                <div className="border-t border-[#E8E5DF] bg-[#FAF9F7] px-5 py-3 text-xs font-mono text-[#5C596E]">
                  {booking.id.slice(0, 8).toUpperCase()}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <TicketPassModal
        booking={activePass}
        attendeeName={user?.name || 'Attendee'}
        onClose={() => setActivePass(null)}
      />
    </div>
  )
}

