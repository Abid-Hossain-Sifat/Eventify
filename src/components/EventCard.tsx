import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Clock3, MapPin, Users } from 'lucide-react'
import type { EventItem } from '@/lib/types'
import {
  formatEventDate,
  formatEventDateBadge,
  formatEventTime,
  formatPriceBDT,
} from '@/lib/format'
import { SafeEventImage } from '@/components/ui/SafeEventImage'

export default function EventCard({ event }: { event: EventItem }) {
  const { month, day } = formatEventDateBadge(event.eventDate)
  const formattedDate = formatEventDate(event.eventDate)
  const formattedTime = formatEventTime(event.eventDate, event.endTime)
  const priceLabel = formatPriceBDT(event.price)
  const isFree = priceLabel === 'Free'
  const isSoldOut = event.availableSeats <= 0
  const isLowSeats = event.availableSeats > 0 && event.availableSeats <= 10

  return (
    <Link
      href={`/events/${event.id}`}
      className="group block h-full w-full max-w-full min-w-0 box-border overflow-hidden rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3CE9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7]"
    >
      <article className="flex h-full w-full max-w-full min-w-0 box-border flex-col overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#6C3CE9]/35 group-hover:shadow-[0_18px_38px_-14px_rgba(20,18,31,0.14)]">
        {/* Hero Cover Image */}
        <div className="relative aspect-[16/10] w-full max-w-full overflow-hidden bg-[#F3F1EC]">
          <SafeEventImage
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14121F]/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

          {/* Bounded Image Overlay Badges */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="inline-flex min-w-0 max-w-[calc(100%-3.75rem)] items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#14121F] shadow-sm backdrop-blur-xs sm:px-3">
              <span className="size-1.5 shrink-0 rounded-full bg-[#6C3CE9]" aria-hidden="true" />
              <span className="truncate">{event.category?.name || 'Event'}</span>
            </span>

            <div
              aria-label={`Event date ${formattedDate}`}
              className="flex min-w-[44px] shrink-0 flex-col items-center rounded-xl bg-white/95 px-2 py-1 text-center shadow-sm backdrop-blur-xs sm:min-w-[46px] sm:px-2.5 sm:py-1.5"
            >
              <span className="text-[10px] font-bold tracking-wider text-[#C23B1E]">
                {month}
              </span>
              <span className="font-display text-sm font-extrabold leading-none text-[#14121F] sm:text-base">
                {day}
              </span>
            </div>
          </div>
        </div>

        {/* Card Content */}
        <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold leading-snug text-[#14121F] transition-colors group-hover:text-[#6C3CE9] line-clamp-2 break-words">
              {event.title}
            </h3>

            <div className="mt-3.5 flex min-w-0 flex-col gap-2 text-xs text-[#5C596E]">
              <p className="flex min-w-0 flex-wrap items-start gap-x-2 gap-y-0.5">
                <Clock3 className="mt-0.5 size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span className="min-w-0 flex-1 break-words">
                  {formattedDate} · {formattedTime}
                </span>
              </p>
              <p className="flex min-w-0 items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span className="min-w-0 flex-1 break-words line-clamp-2 sm:line-clamp-1">
                  {event.location}
                </span>
              </p>
            </div>
          </div>

          {/* Footer: Price & Seats */}
          <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-[#E8E5DF] pt-4">
            <div className="flex min-w-0 items-baseline gap-1.5">
              <span
                className={`font-display text-lg font-extrabold ${
                  isFree ? 'text-emerald-700' : 'text-[#14121F]'
                }`}
              >
                {priceLabel}
              </span>
              {!isFree && (
                <span className="whitespace-nowrap text-xs text-[#5C596E]">/ seat</span>
              )}
            </div>

            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`inline-flex max-w-full items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
                  isSoldOut
                    ? 'bg-red-50 text-red-700'
                    : isLowSeats
                    ? 'bg-[#FF6B4A]/15 text-[#B83218]'
                    : 'bg-[#F3F1EC] text-[#5C596E]'
                }`}
              >
                <Users className="size-3 shrink-0" aria-hidden="true" />
                {isSoldOut ? 'Sold out' : `${event.availableSeats} left`}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F3F1EC] text-[#14121F] transition-colors group-hover:bg-[#6C3CE9] group-hover:text-white"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
