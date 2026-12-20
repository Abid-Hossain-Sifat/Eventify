'use client'

import React, { useEffect } from 'react'
import { CalendarDays, Clock3, MapPin, Printer, Ticket, User, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatEventDate, formatEventTime, formatPriceBDT } from '@/lib/format'
import type { BookingItem } from '@/lib/types'

interface TicketPassModalProps {
  booking: BookingItem | null
  attendeeName: string
  onClose: () => void
}

export function TicketPassModal({
  booking,
  attendeeName,
  onClose,
}: TicketPassModalProps) {
  useEffect(() => {
    if (!booking) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [booking, onClose])

  if (!booking) return null

  const ticketCode = booking.id.slice(0, 8).toUpperCase()
  const eventDate = booking.event?.eventDate
    ? formatEventDate(booking.event.eventDate, { includeWeekday: true })
    : 'Date TBA'
  const eventTime = booking.event?.eventDate
    ? formatEventTime(booking.event.eventDate)
    : 'Time TBA'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-pass-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14121F]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-[24px] border border-[#E8E5DF] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#14121F] px-6 py-5 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close digital ticket pass"
            className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF6B4A]">
            <Ticket className="size-4" aria-hidden="true" />
            Digital Entry Pass
          </div>
          <h2 id="ticket-pass-title" className="mt-2 font-display text-xl font-extrabold text-white pr-6">
            {booking.event?.title || 'Event Pass'}
          </h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#5C596E]">Attendee</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#14121F]">
                <User className="size-3.5 text-[#6C3CE9]" aria-hidden="true" />
                {attendeeName}
              </p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#5C596E]">Seats</p>
              <p className="mt-1 text-sm font-bold text-[#14121F]">
                {booking.quantity} {booking.quantity === 1 ? 'Pass' : 'Passes'} ·{' '}
                {formatPriceBDT(booking.total)}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-4 text-xs text-[#14121F]">
            <p className="flex items-center gap-2 font-medium">
              <CalendarDays className="size-4 text-[#6C3CE9]" aria-hidden="true" />
              <span>{eventDate}</span>
            </p>
            <p className="flex items-center gap-2 font-medium">
              <Clock3 className="size-4 text-[#6C3CE9]" aria-hidden="true" />
              <span>{eventTime} (Dhaka)</span>
            </p>
            <p className="flex items-center gap-2 font-medium">
              <MapPin className="size-4 text-[#6C3CE9]" aria-hidden="true" />
              <span>{booking.event?.location || 'Dhaka Venue'}</span>
            </p>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#D6D2C9] bg-white px-4 py-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#5C596E]">
                Pass Verification Code
              </p>
              <p className="mt-0.5 font-mono text-lg font-extrabold tracking-widest text-[#14121F]">
                {ticketCode}
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {booking.status}
            </span>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="size-3.5" aria-hidden="true" />
              Print Pass
            </Button>
            <Button size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

