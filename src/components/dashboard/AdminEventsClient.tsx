'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ExternalLink, Search, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { ConfirmModal } from '@/components/ui/ConfirmModal'
import { deleteEvent, getAllEvents } from '@/lib/data'
import { formatEventDate, formatEventTime, formatPriceBDT } from '@/lib/format'
import type { EventItem } from '@/lib/types'

export default function AdminEventsClient() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const [modalOpen, setModalOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await getAllEvents()
        if (res?.success) {
          setEvents(res.data || [])
        }
      } catch (err) {
        console.error('Admin load events error:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [refreshTrigger])

  const handleDelete = (id: string) => {
    setPendingAction(() => async () => {
      try {
        const res = await deleteEvent(id)
        if (res?.success) {
          toast.success('Event removed successfully.')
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

  const filteredEvents = events.filter((ev) => {
    const term = searchTerm.toLowerCase()
    return (
      ev.title.toLowerCase().includes(term) ||
      (ev.organizer?.name || '').toLowerCase().includes(term) ||
      (ev.category?.name || '').toLowerCase().includes(term)
    )
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          Manage Events
        </h1>
        <p className="mt-1 text-sm text-[#5C596E]">
          Review and moderate all published events across Eventify.
        </p>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3.5">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="admin-events-search" className="sr-only">
            Search platform events
          </label>
          <input
            id="admin-events-search"
            type="search"
            placeholder="Search events by title, organizer, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Organizer</th>
                <th className="px-5 py-3.5">Seats Booked</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DF]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-[#5C596E]">
                    Loading events...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-[#5C596E]">
                    No events found.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev) => {
                  const status = ev.isDeleted
                    ? 'Deleted'
                    : ev.availableSeats > 0
                    ? 'Active'
                    : 'Sold Out'
                  const booked = Math.max(0, ev.totalSeats - ev.availableSeats)

                  return (
                    <tr key={ev.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#14121F]">{ev.title}</p>
                        <p className="mt-0.5 text-xs text-[#5C596E]">
                          {ev.category?.name || 'Event'} · {formatEventDate(ev.eventDate)} ·{' '}
                          {formatEventTime(ev.eventDate)}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-[#5C596E]">
                        {ev.organizer?.name || 'Organizer'}
                      </td>
                      <td className="px-5 py-4 text-[#5C596E]">
                        {booked} / {ev.totalSeats}
                      </td>
                      <td className="px-5 py-4 font-bold text-[#14121F]">
                        {formatPriceBDT(ev.price)}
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
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={modalOpen}
        title="Delete Event"
        message="Are you sure you want to soft-delete this event? It will no longer appear in active listings."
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

