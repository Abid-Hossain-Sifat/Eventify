import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Users,
} from 'lucide-react'
import {
  fetchEventByIdServer,
  fetchEventsServer,
  fetchReviewsByEventServer,
} from '@/lib/server-api'
import {
  formatEventDate,
  formatEventTime,
  formatPriceBDT,
} from '@/lib/format'
import { SafeEventImage } from '@/components/ui/SafeEventImage'
import EventCard from '@/components/EventCard'
import EventActionsBar from '@/components/events/EventActionsBar'
import BookingCardClient from '@/components/events/BookingCardClient'
import EventReviewsClient from '@/components/events/EventReviewsClient'
import { Button } from '@/components/ui/button'

export const revalidate = 60

export async function generateStaticParams() {
  const { ok, events } = await fetchEventsServer({ page: 1, limit: 100 }, 60)
  if (!ok || events.length === 0) return []
  return events.map((ev) => ({ id: ev.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const result = await fetchEventByIdServer(id)

  if (!result.event) {
    return {
      title: 'Event Not Found',
      description: 'The requested event could not be found on Eventify.',
    }
  }

  const ev = result.event
  const dateLabel = formatEventDate(ev.eventDate)
  const priceLabel = formatPriceBDT(ev.price)
  const desc =
    ev.description?.trim() ||
    `${ev.title} on ${dateLabel} at ${ev.location}. Tickets ${priceLabel} on Eventify.`

  return {
    title: ev.title,
    description: desc.slice(0, 160),
    openGraph: {
      title: `${ev.title} | Eventify`,
      description: desc.slice(0, 160),
      type: 'article',
      images: [
        {
          url: ev.image || '/images/hero-1.jpg',
          alt: ev.title,
        },
      ],
    },
  }
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [eventRes, reviewsList] = await Promise.all([
    fetchEventByIdServer(id),
    fetchReviewsByEventServer(id),
  ])

  if (eventRes.status === 404) {
    notFound()
  }

  if (!eventRes.ok || !eventRes.event) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-[#14121F]">
          Could not load event details
        </h1>
        <p className="mt-2 text-sm text-[#5C596E]">
          The server is temporarily unreachable. Please check your connection and reload.
        </p>
        <Link href="/events" className="mt-6">
          <Button variant="outline">Back to all events</Button>
        </Link>
      </main>
    )
  }

  const event = eventRes.event
  const reviews =
    reviewsList.length > 0 ? reviewsList : event.reviews || []

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : null

  // Fetch related events in same category
  const relatedRes = event.category?.slug
    ? await fetchEventsServer(
        { category: event.category.slug, page: 1, limit: 4 },
        60
      )
    : { ok: false, events: [] }
  const relatedEvents = relatedRes.events
    .filter((item) => item.id !== event.id)
    .slice(0, 3)

  const formattedDate = formatEventDate(event.eventDate, {
    includeWeekday: true,
    shortMonth: false,
  })
  const formattedTime = formatEventTime(event.eventDate, event.endTime)
  const organizerInitial = event.organizer?.name
    ? event.organizer.name[0].toUpperCase()
    : 'E'

  const highlights = [
    `Hosted at ${event.location}`,
    `Capacity of ${event.totalSeats.toLocaleString('en-BD')} total seats (${event.availableSeats.toLocaleString('en-BD')} currently open)`,
    event.price <= 0
      ? 'Free admission — reserve your digital seat in advance'
      : `Transparent ticket pricing at ${formatPriceBDT(event.price)} per seat`,
    'Instant digital pass code accessible inside your Eventify dashboard',
  ]

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
      {/* Top Breadcrumb + Share/Save */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C596E] hover:text-[#6C3CE9] transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to all events
        </Link>

        <EventActionsBar eventId={event.id} eventTitle={event.title} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_0.75fr] lg:gap-10 lg:items-start">
        {/* Left Main Column */}
        <div className="min-w-0">
          {/* Hero Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[#E8E5DF] bg-[#F3F1EC] shadow-sm">
            <SafeEventImage
              src={event.image}
              alt={event.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          {/* Badges + Title */}
          <div className="mt-7 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              {event.category?.slug ? (
                <Link
                  href={`/events?category=${encodeURIComponent(event.category.slug)}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#6C3CE9]/10 px-3.5 py-1 text-xs font-bold text-[#6C3CE9] hover:bg-[#6C3CE9]/15 transition-colors"
                >
                  {event.category.name}
                </Link>
              ) : (
                <span className="inline-flex items-center rounded-full bg-[#6C3CE9]/10 px-3.5 py-1 text-xs font-bold text-[#6C3CE9]">
                  {event.category?.name || 'Event'}
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
                  event.availableSeats <= 0
                    ? 'bg-red-50 text-red-700'
                    : event.availableSeats <= 10
                    ? 'bg-[#FF6B4A]/15 text-[#B83218]'
                    : 'bg-[#F3F1EC] text-[#14121F]'
                }`}
              >
                <Users className="size-3.5" aria-hidden="true" />
                {event.availableSeats <= 0
                  ? 'Sold Out'
                  : `${event.availableSeats.toLocaleString('en-BD')} seats left`}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#14121F] break-words sm:text-5xl">
              {event.title}
            </h1>

            {/* Key Logistics Grid */}
            <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-[#E8E5DF] bg-white p-4 sm:grid-cols-3 sm:p-5">
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
                  <CalendarDays className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                    Date
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#14121F] break-words">
                    {formattedDate}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
                  <Clock3 className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                    Time (Dhaka)
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#14121F] break-words">
                    {formattedTime}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6C3CE9]/10 text-[#6C3CE9]">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                    Venue
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#14121F] break-words">
                    {event.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="mt-9">
              <h2 className="font-display text-2xl font-extrabold text-[#14121F]">
                About this event
              </h2>
              <p className="mt-3 whitespace-pre-line break-words text-base leading-relaxed text-[#5C596E]">
                {event.description?.trim() ||
                  'Join attendees across Dhaka for this curated gathering. Check the venue location and schedule details above before reserving your seat.'}
              </p>
            </section>

            {/* Highlights */}
            <section className="mt-9 rounded-2xl border border-[#E8E5DF] bg-white p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-[#14121F]">
                What to expect
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex min-w-0 items-start gap-2.5 text-sm text-[#5C596E]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[#6C3CE9]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Organizer Block */}
            {event.organizer && (
              <div className="mt-9 flex flex-col justify-between gap-4 rounded-2xl border border-[#E8E5DF] bg-white p-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#6C3CE9] font-display text-lg font-extrabold text-white">
                    {organizerInitial}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                      Organized by
                    </p>
                    <p className="truncate font-display text-lg font-bold text-[#14121F]">
                      {event.organizer.name}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/events?organizerId=${encodeURIComponent(event.organizer.id)}`}
                  className="inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#14121F] hover:border-[#6C3CE9]/40 hover:text-[#6C3CE9] transition-colors sm:min-h-0"
                >
                  View organizer events
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

            {/* Reviews */}
            <EventReviewsClient eventId={event.id} initialReviews={reviews} />
          </div>
        </div>

        {/* Sticky Booking Card + Mobile Bar */}
        <BookingCardClient
          event={event}
          averageRating={averageRating}
          reviewCount={reviews.length}
        />
      </div>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <section className="mt-16 border-t border-[#E8E5DF] pt-12">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
                More in {event.category?.name || 'Dhaka'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#14121F] sm:text-3xl">
                You might also like
              </h2>
            </div>
            <Link
              href={
                event.category?.slug
                  ? `/events?category=${encodeURIComponent(event.category.slug)}`
                  : '/events'
              }
              className="shrink-0 text-sm font-semibold text-[#6C3CE9] hover:underline"
            >
              See more
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedEvents.map((rel) => (
              <div key={rel.id} className="min-w-0">
                <EventCard event={rel} />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
