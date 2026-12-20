'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Minus, Plus, ShieldCheck, Star, Users } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { createBooking } from '@/lib/data'
import { formatPriceBDT } from '@/lib/format'
import type { EventItem } from '@/lib/types'

interface BookingCardClientProps {
  event: EventItem
  averageRating: number | null
  reviewCount: number
}

export default function BookingCardClient({
  event,
  averageRating,
  reviewCount,
}: BookingCardClientProps) {
  const { user } = useAuth()
  const router = useRouter()

  const [availableSeats, setAvailableSeats] = useState(event.availableSeats)
  const [quantity, setQuantity] = useState(event.availableSeats > 0 ? 1 : 0)
  const [bookingLoading, setBookingLoading] = useState(false)

  const isSoldOut = availableSeats <= 0
  const maxSeats = Math.max(1, Math.min(availableSeats, 10))
  const isFree = event.price <= 0

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }

  const handleIncrease = () => {
    if (quantity < maxSeats) {
      setQuantity((prev) => prev + 1)
    }
  }

  const handleReserve = async () => {
    if (!user) {
      toast.info('Please log in to reserve your seats.')
      router.push(`/login?redirect=/events/${event.id}`)
      return
    }

    if (isSoldOut || quantity <= 0) return

    setBookingLoading(true)
    try {
      const res = await createBooking(user.id, event.id, quantity)
      if (res && res.success) {
        toast.success('Reservation confirmed! Your pass is ready in your dashboard.')
        const remaining = Math.max(0, availableSeats - quantity)
        setAvailableSeats(remaining)
        setQuantity(remaining > 0 ? 1 : 0)
        router.refresh()
      } else {
        toast.error(res?.message || 'Failed to complete reservation.')
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred during reservation.'
      toast.error(msg)
    } finally {
      setBookingLoading(false)
    }
  }

  const totalFormatted = isFree
    ? 'Free'
    : formatPriceBDT(event.price * Math.max(1, quantity))

  const ctaLabel = bookingLoading
    ? 'Reserving...'
    : isSoldOut
    ? 'Sold Out'
    : user?.isSuspended
    ? 'Account Suspended'
    : isFree
    ? 'Reserve Free Spot'
    : 'Reserve your spot'

  return (
    <>
      {/* Desktop Sticky Booking Card */}
      <aside className="h-fit w-full max-w-full min-w-0 rounded-[20px] border border-[#E8E5DF] bg-white p-5 shadow-[0_16px_40px_-14px_rgba(20,18,31,0.1)] sm:p-6 lg:sticky lg:top-24">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
              {quantity > 1 && !isFree
                ? `Total (${quantity} seats)`
                : isFree
                ? 'Admission'
                : 'Ticket price'}
            </p>
            <p
              className={`mt-1 font-display text-3xl font-extrabold ${
                isFree ? 'text-emerald-700' : 'text-[#14121F]'
              }`}
            >
              {totalFormatted}
            </p>
            {!isFree && quantity > 1 && (
              <p className="mt-0.5 text-xs text-[#5C596E]">
                {formatPriceBDT(event.price)} per seat
              </p>
            )}
          </div>

          {averageRating !== null && reviewCount > 0 && (
            <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FAF9F7] border border-[#E8E5DF] px-2.5 py-1 text-xs font-bold text-[#14121F]">
              <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{averageRating.toFixed(1)}</span>
              <span className="font-normal text-[#5C596E]">({reviewCount})</span>
            </div>
          )}
        </div>

        {/* Real Seats Left Indicator */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF9F7] border border-[#E8E5DF] px-3.5 py-2.5 text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-[#14121F]">
            <Users className="size-4 text-[#6C3CE9]" aria-hidden="true" />
            Availability
          </span>
          <span
            className={`font-bold ${
              isSoldOut
                ? 'text-red-600'
                : availableSeats <= 10
                ? 'text-[#C23B1E]'
                : 'text-emerald-700'
            }`}
          >
            {isSoldOut
              ? 'Sold out'
              : `${availableSeats.toLocaleString('en-BD')} of ${event.totalSeats.toLocaleString('en-BD')} seats left`}
          </span>
        </div>

        {/* Quantity Stepper */}
        <div className="my-5 flex items-center justify-between rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] p-3">
          <span className="text-sm font-semibold text-[#14121F]">Seats</span>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Decrease seats"
              onClick={handleDecrease}
              disabled={quantity <= 1 || isSoldOut || bookingLoading || user?.isSuspended}
              className="flex size-11 items-center justify-center rounded-lg border border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC] disabled:opacity-40 sm:size-8"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[20px] text-center font-display text-sm font-bold text-[#14121F]">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase seats"
              onClick={handleIncrease}
              disabled={quantity >= maxSeats || isSoldOut || bookingLoading || user?.isSuspended}
              className="flex size-11 items-center justify-center rounded-lg border border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC] disabled:opacity-40 sm:size-8"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          className="min-h-[44px] w-full"
          disabled={isSoldOut || bookingLoading || user?.isSuspended}
          onClick={handleReserve}
        >
          {ctaLabel}
        </Button>

        {user?.isSuspended && (
          <p className="mt-3 text-center text-xs font-medium text-amber-700">
            Your account is suspended and cannot reserve tickets at this time.
          </p>
        )}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-[#5C596E]">
          <ShieldCheck className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
          Free cancellation up to 48 hours before start
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-[#E8E5DF] pt-5 text-xs text-[#5C596E]">
          <li className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
            Instant confirmation and pass code
          </li>
          <li className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
            Digital ticket stored in your dashboard
          </li>
          <li className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
            Transparent ৳ BDT pricing, zero hidden fees
          </li>
        </ul>
      </aside>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E8E5DF] bg-white/95 px-4 py-3 shadow-[0_-10px_30px_rgba(20,18,31,0.1)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-extrabold text-[#14121F]">
              {totalFormatted}
            </p>
            <p className="truncate text-xs font-medium text-[#5C596E]">
              {isSoldOut ? 'Sold out' : `${availableSeats} seats left · ${quantity} selected`}
            </p>
          </div>
          <Button
            type="button"
            size="default"
            disabled={isSoldOut || bookingLoading || user?.isSuspended}
            onClick={handleReserve}
            className="min-h-[44px] shrink-0 px-5"
          >
            {bookingLoading ? 'Reserving...' : isSoldOut ? 'Sold Out' : 'Reserve'}
          </Button>
        </div>
      </div>
    </>
  )
}

