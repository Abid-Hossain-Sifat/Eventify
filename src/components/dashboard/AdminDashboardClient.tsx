'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { CalendarDays, Ticket, Users, Wallet } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getAllBookings, getAllEvents, getUsers } from '@/lib/data'
import {
  formatAmountBDT,
  formatEventDate,
  formatEventTime,
  formatPriceBDT,
} from '@/lib/format'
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

export default function AdminDashboardClient() {
  const { user } = useAuth()
  const [usersCount, setUsersCount] = useState(0)
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<BookingItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const load = async () => {
      try {
        const [usersRes, eventsRes, bookingsRes] = await Promise.all([
          getUsers(),
          getAllEvents(),
          getAllBookings(),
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
        console.error('Error loading admin stats:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [user])

  const confirmedBookings = bookings.filter(
    (b) => b.status === 'CONFIRMED' || b.status === 'COMPLETED'
  )
  const totalRevenue = confirmedBookings.reduce((sum, b) => sum + b.total, 0)

  const stats = [
    {
      label: 'Registered Users',
      value: usersCount.toLocaleString('en-BD'),
      sub: 'Active accounts',
      icon: Users,
    },
    {
      label: 'Platform Events',
      value: events.length.toLocaleString('en-BD'),
      sub: 'Live listings',
      icon: CalendarDays,
    },
    {
      label: 'Total Bookings',
      value: bookings.length.toLocaleString('en-BD'),
      sub: `${confirmedBookings.length} confirmed`,
      icon: Ticket,
    },
    {
      label: 'Platform Revenue',
      value: formatAmountBDT(totalRevenue),
      sub: 'Confirmed orders in BDT',
      icon: Wallet,
    },
  ]

  // Top 5 events by confirmed booking revenue
  const eventRevMap = new Map<string, { label: string; value: number; seats: number }>()
  for (const b of confirmedBookings) {
    const key = b.eventId
    const title = b.event?.title || 'Event'
    const current = eventRevMap.get(key)
    if (current) {
      current.value += b.total
      current.seats += b.quantity
    } else {
      eventRevMap.set(key, { label: title, value: b.total, seats: b.quantity })
    }
  }
  const chartItems = Array.from(eventRevMap.values())
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map((item) => ({
      label: item.label,
      value: item.value,
      sublabel: `${item.seats} seats`,
    }))

  const recentEvents = events.slice(0, 5)
  const recentBookings = bookings.slice(0, 5)

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-64 rounded-lg bg-[#E8E5DF]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-[20px] border border-[#E8E5DF] bg-white" />
          ))}
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="h-64 rounded-[20px] border border-[#E8E5DF] bg-white" />
          <div className="h-64 rounded-[20px] border border-[#E8E5DF] bg-white" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
          Platform Operations
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#5C596E]">
          Monitor platform activity, users, event listings, and BDT transactions.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Chart */}
      <BookingBreakdownChart
        title="Highest-Grossing Events"
        subtitle="Confirmed BDT ticket sales across active platform listings"
        items={chartItems}
      />

      {/* Recent Lists */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#14121F]">
                Recent Events
              </h2>
              <p className="text-xs text-[#5C596E]">Latest listings across Dhaka</p>
            </div>
            <Link
              href="/dashboard/admin/events"
              className="text-xs font-semibold text-[#6C3CE9] hover:underline"
            >
              Manage all
            </Link>
          </div>

          <div className="divide-y divide-[#E8E5DF]">
            {recentEvents.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#5C596E]">No events found.</p>
            ) : (
              recentEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#14121F]">
                      {ev.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C596E]">
                      {ev.organizer?.name || 'Organizer'} · {formatEventDate(ev.eventDate)} ·{' '}
                      {formatEventTime(ev.eventDate)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      ev.availableSeats > 0
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {ev.availableSeats > 0 ? 'Active' : 'Sold Out'}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#14121F]">
                Recent Bookings
              </h2>
              <p className="text-xs text-[#5C596E]">Latest ticket reservations</p>
            </div>
            <Link
              href="/dashboard/admin/transactions"
              className="text-xs font-semibold text-[#6C3CE9] hover:underline"
            >
              View ledger
            </Link>
          </div>

          <div className="divide-y divide-[#E8E5DF]">
            {recentBookings.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#5C596E]">
                No bookings recorded yet.
              </p>
            ) : (
              recentBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#14121F]">
                      {b.event?.title || 'Event'}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C596E]">
                      {b.user?.name || 'Guest'} · {b.quantity}{' '}
                      {b.quantity === 1 ? 'seat' : 'seats'}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      b.status === 'CONFIRMED' || b.status === 'COMPLETED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : b.status === 'PENDING'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {formatPriceBDT(b.total)}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

