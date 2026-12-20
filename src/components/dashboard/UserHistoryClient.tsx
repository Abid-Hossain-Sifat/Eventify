'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { ConfirmModal } from '@/components/ui/ConfirmModal'
import { useAuth } from '@/context/AuthContext'
import { cancelBooking, getAllBookings } from '@/lib/data'
import { formatEventDate, formatPriceBDT } from '@/lib/format'
import type { BookingItem } from '@/lib/types'

export default function UserHistoryClient() {
  const { user } = useAuth()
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
        const res = await getAllBookings({ userId: user.id })
        if (res?.success) {
          setBookings(res.data || [])
        }
      } catch (err) {
        console.error('Error fetching booking history:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [user, refreshTrigger])

  const handleCancelBooking = (id: string) => {
    setPendingAction(() => async () => {
      try {
        const res = await cancelBooking(id)
        if (res?.success) {
          toast.success('Booking cancelled and seats restored.')
          setRefreshTrigger((p) => p + 1)
        } else {
          toast.error(res?.message || 'Failed to cancel booking.')
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Error cancelling booking.'
        toast.error(msg)
      }
    })
    setModalOpen(true)
  }

  const filteredBookings = bookings.filter((b) => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-9 w-56 rounded-lg bg-[#E8E5DF]" />
        <div className="h-64 rounded-[20px] border border-[#E8E5DF] bg-white" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          Booking History
        </h1>
        <p className="mt-1 text-sm text-[#5C596E]">
          Review your reservations, BDT totals, and cancel active bookings if plans change.
        </p>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3.5">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="history-search" className="sr-only">
            Search booking history
          </label>
          <input
            id="history-search"
            type="search"
            placeholder="Search by booking ID or event title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-display text-base font-bold text-[#14121F]">
                No booking records found
              </p>
              <p className="mt-1 text-sm text-[#5C596E]">
                Explore Dhaka events to make your first reservation.
              </p>
              <Link href="/events" className="mt-4 inline-block">
                <Button size="sm">Browse Events</Button>
              </Link>
            </div>
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                <tr>
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Seats</th>
                  <th className="px-5 py-3.5">Total</th>
                  <th className="px-5 py-3.5">Booked On</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DF]">
                {filteredBookings.map((booking) => {
                  const canCancel =
                    booking.status === 'PENDING' || booking.status === 'CONFIRMED'
                  return (
                    <tr key={booking.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-[#5C596E]">
                        {booking.id.slice(0, 8).toUpperCase()}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#14121F]">
                        {booking.event?.title || 'Event'}
                      </td>
                      <td className="px-5 py-4 text-[#5C596E]">
                        {booking.quantity} {booking.quantity === 1 ? 'seat' : 'seats'}
                      </td>
                      <td className="px-5 py-4 font-bold text-[#14121F]">
                        {formatPriceBDT(booking.total)}
                      </td>
                      <td className="px-5 py-4 text-[#5C596E]">
                        {formatEventDate(booking.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            booking.status === 'CONFIRMED' || booking.status === 'COMPLETED'
                              ? 'bg-emerald-50 text-emerald-700'
                              : booking.status === 'PENDING'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        {canCancel && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="xs"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            Cancel
                          </Button>
                        )}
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
        title="Cancel Reservation"
        message="Are you sure you want to cancel this booking? Your seats will be returned to the event availability pool."
        confirmText="Cancel Booking"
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

