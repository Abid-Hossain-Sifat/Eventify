'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  CalendarDays,
  Edit3,
  ExternalLink,
  Percent,
  Plus,
  Search,
  Ticket,
  Wallet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { getAllBookings, getAllEvents } from '@/lib/data'
import { formatAmountBDT, formatEventDate, formatEventTime } from '@/lib/format'
import type { BookingItem, EventItem } from '@/lib/types'

const BookingBreakdownChart = dynamic(
  () => import('@/components/dashboard/BookingBreakdownChart'),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 animate-pulse rounded-[20px] border border-[#E8E5DF] bg-white" />
    ),
  }
)

export default function OrganizerDashboardClient() {
  const { user } = useAuth()
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<BookingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (!user) return
    const load = async () => {
      try {
        const [eventsRes, bookingsRes] = await Promise.all([
          getAllEvents({ organizerId: user.id }),
          getAllBookings(),
        ])
        if (eventsRes?.success) {
          setEvents(eventsRes.data || [])
        }
        if (bookingsRes?.success) {
          const all: BookingItem[] = bookingsRes.data || []
          setBookings(all.filter((b) => b.event?.organizerId === user.id))
        }
      } catch (err) {
        console.error('Error loading organizer dashboard:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [user])

  const activeBookings = bookings.filter(
    (b) => b.status === 'CONFIRMED' || b.status === 'PENDING' || b.status === 'COMPLETED'
  )
  const seatsSold = activeBookings.reduce((sum, b) => sum + b.quantity, 0)
  const totalCapacity = events.reduce((sum, ev) => sum + ev.totalSeats, 0)
  const bookingRate =
    totalCapacity > 0 ? `${((seatsSold / totalCapacity) * 100).toFixed(1)}%` : '0.0%'
  const totalRevenue = activeBookings.reduce((sum, b) => sum + b.total, 0)

  const stats = [
    {
      label: 'Created Events',
      value: events.length.toLocaleString('en-BD'),
      sub: `${events.filter((e) => !e.isDeleted).length} live listings`,
      icon: CalendarDays,
    },
    {
      label: 'Tickets Sold',
      value: seatsSold.toLocaleString('en-BD'),
      sub: `From ${activeBookings.length} bookings`,
      icon: Ticket,
    },
    {
      label: 'Fill Rate',
      value: bookingRate,
      sub: `Total capacity ${totalCapacity.toLocaleString('en-BD')}`,
      icon: Percent,
    },
    {
      label: 'Gross Earnings',
      value: formatAmountBDT(totalRevenue),
      sub: 'Confirmed revenue in BDT',
      icon: Wallet,
    },
  ]

  const chartItems = events
    .map((ev) => {
      const evBookings = activeBookings.filter((b) => b.eventId === ev.id)
      const rev = evBookings.reduce((sum, b) => sum + b.total, 0)
      const qty = evBookings.reduce((sum, b) => sum + b.quantity, 0)
      return {
        label: ev.title,
        value: rev,
        sublabel: `${qty} seats`,
      }
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  const filteredEvents = events.filter((ev) =>
    ev.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-64 rounded-lg bg-[#E8E5DF]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-[20px] border border-[#E8E5DF] bg-white" />
          ))}
        </div>
        <div className="h-72 rounded-[20px] border border-[#E8E5DF] bg-white" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
            Organizer Studio
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            Organizer Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#5C596E]">
            Publish Dhaka experiences, track seat sell-through, and monitor earnings in BDT.
          </p>
        </div>

        <Link href="/dashboard/organizer/create-event">
          <Button>
            <Plus className="size-4" aria-hidden="true" />
            Create New Event
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="min-w-0 rounded-[20px] border border-[#E8E5DF] bg-white p-5 shadow-[0_2px_10px_rgba(20,18,31,0.03)]"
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

      {/* Dynamic Chart */}
      <BookingBreakdownChart
        title="Top Events by Revenue"
        subtitle="Earnings breakdown across your recent events"
        items={chartItems}
      />

      {/* Events Table */}
      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="border-b border-[#E8E5DF] px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#14121F]">
            My Events
          </h2>
          <p className="text-xs text-[#5C596E]">
            Quick overview of schedule, ticket sales, and revenue.
          </p>
        </div>

        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="org-overview-search" className="sr-only">
            Search my events
          </label>
          <input
            id="org-overview-search"
            type="search"
            placeholder="Search events by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          {filteredEvents.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-display text-base font-bold text-[#14121F]">
                No events yet
              </p>
              <p className="mt-1 text-sm text-[#5C596E]">
                Create your first event to start accepting reservations.
              </p>
              <Link href="/dashboard/organizer/create-event" className="mt-4 inline-block">
                <Button size="sm">Create Event</Button>
              </Link>
            </div>
          ) : (
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                <tr>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Date & Time</th>
                  <th className="px-5 py-3.5">Seats Booked</th>
                  <th className="px-5 py-3.5">Revenue</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DF]">
                {filteredEvents.map((ev) => {
                  const evBookings = activeBookings.filter((b) => b.eventId === ev.id)
                  const sold = evBookings.reduce((sum, b) => sum + b.quantity, 0)
                  const rev = evBookings.reduce((sum, b) => sum + b.total, 0)
                  const status = ev.isDeleted
                    ? 'Deleted'
                    : ev.availableSeats > 0
                    ? 'Active'
                    : 'Sold Out'

                  return (
                    <tr key={ev.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                      <td className="px-5 py-4 font-semibold text-[#14121F]">
                        {ev.title}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#5C596E]">
                        {formatEventDate(ev.eventDate)} · {formatEventTime(ev.eventDate)}
                      </td>
                      <td className="px-5 py-4 text-[#5C596E]">
                        {sold} / {ev.totalSeats}
                      </td>
                      <td className="px-5 py-4 font-bold text-[#14121F]">
                        {formatAmountBDT(rev)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            status === 'Active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : status === 'Sold Out'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-[#F3F1EC] text-[#5C596E]'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link href={`/events/${ev.id}`}>
                            <Button variant="ghost" size="xs">
                              <ExternalLink className="size-3.5" aria-hidden="true" />
                              View
                            </Button>
                          </Link>
                          <Link href={`/dashboard/organizer/events/${ev.id}/edit`}>
                            <Button variant="outline" size="xs">
                              <Edit3 className="size-3.5" aria-hidden="true" />
                              Edit
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

