'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Edit3, ExternalLink, Plus, Search, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { ConfirmModal } from '@/components/ui/ConfirmModal'
import { useAuth } from '@/context/AuthContext'
import { deleteEvent, getAllBookings, getAllEvents } from '@/lib/data'
import {
  formatAmountBDT,
  formatEventDate,
  formatEventTime,
  formatPriceBDT,
} from '@/lib/format'
import type { BookingItem, EventItem } from '@/lib/types'

export default function OrganizerEventsClient() {
  const { user } = useAuth()
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<BookingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const [modalOpen, setModalOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)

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
        console.error('Error loading organizer events:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [user, refreshTrigger])

  const handleDelete = (id: string) => {
    setPendingAction(() => async () => {
      try {
        const res = await deleteEvent(id)
        if (res?.success) {
          toast.success('Event deleted successfully.')
          setRefreshTrigger((p) => p + 1)
        } else {
          toast.error(res?.message || 'Failed to delete event.')
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Error deleting event.'
        toast.error(msg)
      }
    })
    setModalOpen(true)
  }

  const filteredEvents = events.filter((ev) =>
    ev.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-9 w-52 rounded-lg bg-[#E8E5DF]" />
        <div className="h-72 rounded-[20px] border border-[#E8E5DF] bg-white" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            Manage Events
          </h1>
          <p className="mt-1 text-sm text-[#5C596E]">
            Edit event schedules, track seat availability, and manage listings.
          </p>
        </div>

        <Link href="/dashboard/organizer/create-event">
          <Button>
            <Plus className="size-4" aria-hidden="true" />
            Add Event
          </Button>
        </Link>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3.5">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="manage-events-search" className="sr-only">
            Search events by title
          </label>
          <input
            id="manage-events-search"
            type="search"
            placeholder="Search events by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="md:hidden">
          {filteredEvents.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-display text-base font-bold text-[#14121F]">
                No events found
              </p>
              <p className="mt-1 text-sm text-[#5C596E]">
                Click Add Event to publish your first gathering.
              </p>
              <Link href="/dashboard/organizer/create-event" className="mt-4 inline-block">
                <Button size="sm" className="min-h-[44px]">Create Event</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-4">
              {filteredEvents.map((ev) => {
                const evBookings = bookings.filter(
                  (b) =>
                    b.eventId === ev.id &&
                    (b.status === 'CONFIRMED' || b.status === 'PENDING' || b.status === 'COMPLETED')
                )
                const sold = evBookings.reduce((sum, b) => sum + b.quantity, 0)
                const revenue = evBookings.reduce((sum, b) => sum + b.total, 0)
                const status = ev.isDeleted
                  ? 'Deleted'
                  : ev.availableSeats > 0
                  ? 'Active'
                  : 'Sold Out'

                return (
                  <article
                    key={ev.id}
                    className="w-full max-w-full min-w-0 box-border overflow-hidden rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-4 space-y-3"
                  >
                    <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h2 className="font-display text-base font-bold text-[#14121F] line-clamp-2 break-words">
                          {ev.title}
                        </h2>
                        <p className="mt-0.5 truncate text-xs text-[#5C596E]">
                          {ev.category?.name || 'Event'}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : status === 'Sold Out'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-[#F3F1EC] text-[#5C596E]'
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs text-[#5C596E]">
                      <span className="break-words">
                        {formatEventDate(ev.eventDate)} · {formatEventTime(ev.eventDate)}
                      </span>
                      <span className="font-semibold text-[#14121F]">
                        {formatPriceBDT(ev.price)}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-[#E8E5DF] pt-3 text-xs">
                      <span className="text-[#5C596E]">
                        {sold} / {ev.totalSeats} seats ·{' '}
                        <strong className="text-[#14121F]">{formatAmountBDT(revenue)}</strong>
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link href={`/events/${ev.id}`}>
                          <Button variant="ghost" size="sm" className="min-h-[44px]" aria-label={`View ${ev.title}`}>
                            <ExternalLink className="size-4" aria-hidden="true" />
                          </Button>
                        </Link>
                        <Link href={`/dashboard/organizer/events/${ev.id}/edit`}>
                          <Button variant="outline" size="sm" className="min-h-[44px]">
                            <Edit3 className="size-3.5" aria-hidden="true" />
                            Edit
                          </Button>
                        </Link>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="min-h-[44px]"
                          onClick={() => handleDelete(ev.id)}
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>

        <div className="hidden overflow-x-auto md:block">
          {filteredEvents.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-display text-base font-bold text-[#14121F]">
                No events found
              </p>
              <p className="mt-1 text-sm text-[#5C596E]">
                Click Add Event to publish your first gathering.
              </p>
              <Link href="/dashboard/organizer/create-event" className="mt-4 inline-block">
                <Button size="sm">Create Event</Button>
              </Link>
            </div>
          ) : (
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                <tr>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Date & Time</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Seats Sold</th>
                  <th className="px-5 py-3.5">Revenue</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DF]">
                {filteredEvents.map((ev) => {
                  const evBookings = bookings.filter(
                    (b) =>
                      b.eventId === ev.id &&
                      (b.status === 'CONFIRMED' || b.status === 'PENDING' || b.status === 'COMPLETED')
                  )
                  const sold = evBookings.reduce((sum, b) => sum + b.quantity, 0)
                  const revenue = evBookings.reduce((sum, b) => sum + b.total, 0)
                  const status = ev.isDeleted
                    ? 'Deleted'
                    : ev.availableSeats > 0
                    ? 'Active'
                    : 'Sold Out'

                  return (
                    <tr key={ev.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#14121F]">{ev.title}</p>
                        <p className="text-xs text-[#5C596E]">{ev.category?.name || 'Event'}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#5C596E]">
                        {formatEventDate(ev.eventDate)} · {formatEventTime(ev.eventDate)}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#14121F]">
                        {formatPriceBDT(ev.price)}
                      </td>
                      <td className="px-5 py-4 text-[#5C596E]">
                        {sold} / {ev.totalSeats}
                      </td>
                      <td className="px-5 py-4 font-bold text-[#14121F]">
                        {formatAmountBDT(revenue)}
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
                            <Button variant="ghost" size="xs" aria-label={`View ${ev.title}`}>
                              <ExternalLink className="size-3.5" aria-hidden="true" />
                            </Button>
                          </Link>
                          <Link href={`/dashboard/organizer/events/${ev.id}/edit`}>
                            <Button variant="outline" size="xs">
                              <Edit3 className="size-3.5" aria-hidden="true" />
                              Edit
                            </Button>
                          </Link>
                          <Button
                            type="button"
                            variant="destructive"
                            size="xs"
                            onClick={() => handleDelete(ev.id)}
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                            Delete
                          </Button>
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

      <ConfirmModal
        isOpen={modalOpen}
        title="Delete Event"
        message="Are you sure you want to delete this event? It will no longer appear in public listings."
        confirmText="Delete Event"
        type="danger"
        onConfirm={() => {
          pendingAction?.()
          setModalOpen(false)
        }}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  )
}

