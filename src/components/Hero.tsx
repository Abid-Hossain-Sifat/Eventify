'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Search, ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Category, EventItem } from '@/lib/types'
import { formatEventDate, formatPriceBDT } from '@/lib/format'

interface HeroProps {
  categories: Category[]
  spotlightEvent?: EventItem | null
}

export default function Hero({ categories, spotlightEvent }: HeroProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    if (trimmed) {
      router.push(`/events?search=${encodeURIComponent(trimmed)}`)
    } else {
      router.push('/events')
    }
  }

  const chipCategories = categories.slice(0, 6)

  return (
    <section className="relative overflow-hidden border-b border-[#E8E5DF] bg-[#FAF9F7]">
      {/* Subtle ambient background highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#6C3CE9]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-[#FF6B4A]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left Editorial Column */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14121F] shadow-xs">
              <span className="size-2 rounded-full bg-[#FF6B4A]" aria-hidden="true" />
              <span>Dhaka, Bangladesh · Event Discovery & Booking</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#14121F] leading-[1.06] sm:text-5xl lg:text-[3.5rem]">
              Discover Dhaka’s best concerts, talks & weekend gatherings.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C596E] sm:text-lg">
              Find curated live music, tech summits, creative workshops, and community meetups across the city. Transparent BDT pricing and instant digital passes.
            </p>

            {/* Working Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-8 flex flex-col gap-2 rounded-2xl border border-[#E8E5DF] bg-white p-2 shadow-[0_12px_32px_-12px_rgba(20,18,31,0.12)] sm:flex-row sm:items-center focus-within:border-[#6C3CE9]/50 transition-colors"
            >
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="size-5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <label htmlFor="hero-search" className="sr-only">
                  Search events in Dhaka
                </label>
                <input
                  id="hero-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by event, artist, or area (Banani, Gulshan...)"
                  className="h-11 w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
                />
              </div>
              <Button type="submit" size="lg" className="rounded-xl px-6 shrink-0">
                Explore events
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>

            {/* Category Chips */}
            {chipCategories.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold text-[#5C596E]">Popular:</span>
                {chipCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/events?category=${encodeURIComponent(cat.slug)}`}
                    className="rounded-full border border-[#E8E5DF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14121F] transition-all hover:border-[#6C3CE9]/40 hover:bg-[#6C3CE9]/5 hover:text-[#6C3CE9]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Visual Column */}
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-[#F3F1EC] shadow-[0_24px_60px_-20px_rgba(20,18,31,0.18)] lg:aspect-[4/4.3]">
              <Image
                src="/images/hero-1.jpg"
                alt="Live crowd enjoying an evening cultural and music gathering"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14121F]/65 via-[#14121F]/10 to-transparent" />

              {/* Floating Real Spotlight Event or Quick Browse Link */}
              {spotlightEvent ? (
                <Link
                  href={`/events/${spotlightEvent.id}`}
                  className="group absolute bottom-4 left-4 right-4 rounded-2xl border border-white/25 bg-white/95 p-4 shadow-lg backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B4A]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#B83218]">
                        Featured in {spotlightEvent.category?.name || 'Dhaka'}
                      </span>
                      <p className="mt-1.5 truncate font-display text-base font-bold text-[#14121F] group-hover:text-[#6C3CE9] transition-colors">
                        {spotlightEvent.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C596E]">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="size-3.5 text-[#6C3CE9]" aria-hidden="true" />
                          {formatEventDate(spotlightEvent.eventDate)}
                        </span>
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="size-3.5 text-[#6C3CE9]" aria-hidden="true" />
                          {spotlightEvent.location}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-xl bg-[#14121F] px-3 py-1.5 font-display text-sm font-bold text-white">
                      {formatPriceBDT(spotlightEvent.price)}
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/25 bg-white/95 p-4 shadow-lg backdrop-blur-md">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#6C3CE9]">
                        Curated in Dhaka
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#14121F]">
                        Ready for your next night out?
                      </p>
                    </div>
                    <Link href="/register">
                      <Button size="sm">Host an event</Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
