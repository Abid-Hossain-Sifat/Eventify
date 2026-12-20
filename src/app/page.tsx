import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Landmark,
  Mic2,
  Music,
  Palette,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trophy,
  Utensils,
} from 'lucide-react'
import Hero from '@/components/Hero'
import EventCard from '@/components/EventCard'
import { StatsSection } from '@/components/StatsSection'
import { PopularOrganizers, type RealOrganizerSummary } from '@/components/PopularOrganizers'
import { FAQSection } from '@/components/FAQSection'
import { Button } from '@/components/ui/button'
import {
  fetchAllEventsServer,
  fetchCategoriesServer,
  SEEDED_CATEGORIES_FALLBACK,
} from '@/lib/server-api'
import type { EventItem } from '@/lib/types'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Eventify — Discover Concerts, Tech Talks & Workshops in Dhaka',
  description:
    'Browse upcoming events in Dhaka, filter by category, check real-time seat availability, and reserve tickets transparently in BDT.',
}

function getCategoryIcon(slug: string) {
  switch (slug) {
    case 'music':
      return Music
    case 'concert':
      return Mic2
    case 'technology':
      return Cpu
    case 'business':
      return Briefcase
    case 'design':
      return Palette
    case 'wellness':
      return HeartPulse
    case 'sports':
      return Trophy
    case 'food-drink':
      return Utensils
    case 'arts-culture':
      return Landmark
    case 'health-fitness':
      return Dumbbell
    case 'education':
      return GraduationCap
    default:
      return Sparkles
  }
}

/**
 * Deterministic "Popular" ordering rule:
 * 1. Upcoming events come before past events.
 * 2. Most seats booked (totalSeats - availableSeats) descending.
 * 3. Soonest eventDate ascending as tie-breaker.
 */
function sortPopularEvents(events: EventItem[]): EventItem[] {
  const now = Date.now()
  return [...events].sort((a, b) => {
    const aTime = new Date(a.eventDate).getTime()
    const bTime = new Date(b.eventDate).getTime()
    const aUpcoming = aTime >= now ? 1 : 0
    const bUpcoming = bTime >= now ? 1 : 0
    if (bUpcoming !== aUpcoming) return bUpcoming - aUpcoming

    const aBooked = Math.max(0, a.totalSeats - a.availableSeats)
    const bBooked = Math.max(0, b.totalSeats - b.availableSeats)
    if (bBooked !== aBooked) return bBooked - aBooked

    return aTime - bTime
  })
}

export default async function HomePage() {
  const [eventsResult, categoriesResult] = await Promise.all([
    fetchAllEventsServer({}, 60),
    fetchCategoriesServer(60),
  ])

  const allEvents = eventsResult.events
  const categories =
    categoriesResult.categories.length > 0
      ? categoriesResult.categories
      : SEEDED_CATEGORIES_FALLBACK

  const popularEvents = sortPopularEvents(allEvents).slice(0, 6)
  const spotlightEvent = popularEvents[0] || null

  // Real counts per category derived strictly from fetched events
  const categoryEventCounts = new Map<string, number>()
  for (const ev of allEvents) {
    const slug = ev.category?.slug
    if (slug) {
      categoryEventCounts.set(slug, (categoryEventCounts.get(slug) || 0) + 1)
    }
  }

  // Real organizers aggregated strictly from fetched events
  const organizerMap = new Map<string, RealOrganizerSummary>()
  for (const ev of allEvents) {
    if (ev.organizer?.id && ev.organizer?.name) {
      const existing = organizerMap.get(ev.organizer.id)
      if (existing) {
        existing.eventCount += 1
      } else {
        organizerMap.set(ev.organizer.id, {
          id: ev.organizer.id,
          name: ev.organizer.name,
          eventCount: 1,
        })
      }
    }
  }
  const realOrganizers = Array.from(organizerMap.values())
    .sort((a, b) => b.eventCount - a.eventCount)
    .slice(0, 4)

  const openSeatsCount = allEvents.reduce(
    (sum, ev) => sum + Math.max(0, ev.availableSeats),
    0
  )

  return (
    <main>
      <Hero categories={categories} spotlightEvent={spotlightEvent} />

      {/* Honest Live Stats Bar (only displayed when real events exist) */}
      {allEvents.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <StatsSection
            liveEventsCount={allEvents.length}
            categoriesCount={categories.length}
            openSeatsCount={openSeatsCount}
            organizersCount={organizerMap.size}
          />
        </section>
      )}

      {/* Browse by Category */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
              Browse by interest
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
              Explore categories in Dhaka
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#6C3CE9] hover:underline sm:min-h-0"
          >
            All events <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categories.slice(0, 12).map((cat) => {
            const Icon = getCategoryIcon(cat.slug)
            const count = categoryEventCounts.get(cat.slug) || 0
            return (
              <Link
                key={cat.id}
                href={`/events?category=${encodeURIComponent(cat.slug)}`}
                className="group flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-[#E8E5DF] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6C3CE9]/40 hover:shadow-[0_12px_28px_-12px_rgba(20,18,31,0.12)]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F1EC] text-[#14121F] transition-colors group-hover:bg-[#6C3CE9] group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#14121F] break-words group-hover:text-[#6C3CE9] transition-colors">
                    {cat.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C596E]">
                    {count > 0
                      ? `${count} ${count === 1 ? 'event' : 'events'}`
                      : 'Browse'}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Popular Events */}
      <section className="border-y border-[#E8E5DF] bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C23B1E]">
                Sorted by seats booked & upcoming dates
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
                Popular events right now
              </h2>
            </div>
            <Link href="/events" className="w-fit">
              <Button variant="outline" className="min-h-[44px] w-fit sm:min-h-0">
                View all events
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {popularEvents.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {popularEvents.map((event) => (
                <div key={event.id} className="min-w-0">
                  <EventCard event={event} />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[20px] border border-dashed border-[#E8E5DF] bg-[#FAF9F7] px-5 py-12 text-center sm:px-6 sm:py-14">
              <h3 className="font-display text-xl font-bold text-[#14121F]">
                No live events published yet
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C596E]">
                New concerts, workshops, and community meetups in Dhaka will appear here as soon as organizers publish them.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/events">
                  <Button variant="outline" className="min-h-[44px] sm:min-h-0">
                    Browse events directory
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="min-h-[44px] sm:min-h-0">Host the first event</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
            Simple from discovery to entry
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
            How Eventify works
          </h2>
          <p className="mt-3 text-base text-[#5C596E]">
            Whether you are planning your Friday night in Dhaka or launching a 300-seat tech conference, everything takes minutes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Compass,
              title: 'Discover curated listings',
              text: 'Filter upcoming Dhaka events by category, date, or BDT price range and inspect real-time remaining seat counts.',
            },
            {
              step: '02',
              icon: Ticket,
              title: 'Reserve seats in seconds',
              text: 'Select your ticket quantity, confirm your reservation in one click, and view your digital pass code anytime.',
            },
            {
              step: '03',
              icon: CheckCircle2,
              title: 'Attend & share feedback',
              text: 'Show your pass from your dashboard at the venue and leave an honest verified review afterward.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex min-w-0 flex-col justify-between rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_10px_rgba(20,18,31,0.03)]"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-extrabold text-[#C23B1E]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#14121F]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C596E]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Organizers (shown only when real events exist) */}
      {realOrganizers.length > 0 && (
        <section className="border-t border-[#E8E5DF] bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PopularOrganizers organizers={realOrganizers} />
          </div>
        </section>
      )}

      {/* Trust & Why Eventify Section (replaces fake testimonials) */}
      <section className="border-t border-[#E8E5DF] bg-[#FAF9F7] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
                Built for trust
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
                Transparent ticketing without the clutter.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C596E]">
                No surprise currency conversions, no guesswork on seat availability, and direct tools for both Dhaka attendees and local organizers.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Clear BDT pricing',
                  desc: 'Every ticket price is shown upfront in ৳ BDT, with free events clearly marked Free.',
                },
                {
                  title: 'Live seat inventory',
                  desc: 'Seat availability updates automatically as bookings are confirmed or cancelled.',
                },
                {
                  title: 'Flexible cancellations',
                  desc: 'Cancel active reservations right from your dashboard with instant seat restoration.',
                },
                {
                  title: 'Organizer workspace',
                  desc: 'Publish events, track revenue in BDT, and monitor attendee bookings in one dashboard.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="min-w-0 rounded-2xl border border-[#E8E5DF] bg-white p-5 shadow-[0_2px_8px_rgba(20,18,31,0.02)]"
                >
                  <div className="flex items-center gap-2 text-[#6C3CE9]">
                    <ShieldCheck className="size-4.5 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-[#14121F]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C596E]">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <FAQSection />
      </section>

      {/* Clean Call-to-Action Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#14121F] px-5 py-8 text-white shadow-[0_24px_60px_-20px_rgba(20,18,31,0.35)] sm:gap-8 sm:px-12 sm:py-14 md:flex-row md:items-center">
          <div className="min-w-0 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6B4A]">
              Hosting in Dhaka?
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Launch your next event and sell tickets in minutes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Join as an organizer to publish listings, set seat capacity, and track reservations in real time.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/events">
              <Button
                variant="outline"
                size="lg"
                className="min-h-[44px] border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                Explore events
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" className="min-h-[44px]">
                Start hosting
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
