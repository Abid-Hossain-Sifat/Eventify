'use client'

import React, { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getAllBookings, getAllEvents } from '@/lib/data'
import { formatEventDate, formatPriceBDT } from '@/lib/format'
import type { BookingItem, EventItem } from '@/lib/types'

export default function OrganizerBookingsClient() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<BookingItem[]>([])
  const [organizerEvents, setOrganizerEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const [selectedEventId, setSelectedEventId] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  useEffect(() => {
    if (!user) return
    const loadEvents = async () => {
      try {
        const res = await getAllEvents({ organizerId: user.id })
        if (res?.success) {
          setOrganizerEvents(res.data || [])
        }
      } catch (err) {
        console.error('Error fetching organizer events:', err)
      }
    }
    void loadEvents()
  }, [user])

  useEffect(() => {
    if (!user) return
    const loadBookings = async () => {
      setLoading(true)
      try {
        const res = await getAllBookings({
          eventId: selectedEventId || undefined,
          status: selectedStatus || undefined,
          from: fromDate || undefined,
          to: toDate || undefined,
        })
        if (res?.success) {
          const all: BookingItem[] = res.data || []
          setBookings(all.filter((b) => b.event?.organizerId === user.id))
        }
      } catch (err) {
        console.error('Error loading organizer bookings:', err)
      } finally {
        setLoading(false)
      }
    }
    void loadBookings()
  }, [user, selectedEventId, selectedStatus, fromDate, toDate])

  const filteredBookings = bookings.filter((b) => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.user?.name || '').toLowerCase().includes(term) ||
      (b.user?.email || '').toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

  const hasFilters = Boolean(selectedEventId || selectedStatus || fromDate || toDate)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          Tickets & Bookings
        </h1>
        <p className="mt-1 text-sm text-[#5C596E]">
          Review attendee reservations across all your hosted events.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-[20px] border border-[#E8E5DF] bg-white p-5 shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="filter-event"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
            >
              Event
            </label>
            <select
              id="filter-event"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9]"
            >
              <option value="">All Events</option>
              {organizerEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-status"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
            >
              Status
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9]"
            >
              <option value="">All Statuses</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PENDING">Pending</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-from"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
            >
              From Date
            </label>
            <input
              id="filter-from"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9]"
            />
          </div>

          <div>
            <label
              htmlFor="filter-to"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
            >
              To Date
            </label>
            <input
              id="filter-to"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9]"
            />
          </div>
        </div>

        {hasFilters && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSelectedEventId('')
                setSelectedStatus('')
                setFromDate('')
                setToDate('')
              }}
              className="text-xs font-semibold text-[#6C3CE9] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3.5">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="org-bookings-search" className="sr-only">
            Search bookings
          </label>
          <input
            id="org-bookings-search"
            type="search"
            placeholder="Search by attendee name, email, event, or booking ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center text-sm text-[#5C596E]">
              Loading bookings...
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#5C596E]">
              No bookings match the selected filters.
            </div>
          ) : (
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                <tr>
                  <th className="px-5 py-3.5">Booking ID</th>
                  <th className="px-5 py-3.5">Attendee</th>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Seats</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DF]">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#5C596E]">
                      {b.id.slice(0, 8).toUpperCase()}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#14121F]">
                        {b.user?.name || 'Guest'}
                      </p>
                      <p className="text-xs text-[#5C596E]">{b.user?.email || 'N/A'}</p>
                    </td>
                    <td className="px-5 py-4 text-[#5C596E]">
                      {b.event?.title || 'Event'}
                    </td>
                    <td className="px-5 py-4 text-[#5C596E]">
                      {b.quantity} {b.quantity === 1 ? 'seat' : 'seats'}
                    </td>
                    <td className="px-5 py-4 font-bold text-[#14121F]">
                      {formatPriceBDT(b.total)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          b.status === 'CONFIRMED' || b.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : b.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-xs text-[#5C596E]">
                      {formatEventDate(b.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

