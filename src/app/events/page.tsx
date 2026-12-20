import type { Metadata } from 'next'
import EventsExplorerClient, { type ActiveEventFilters } from '@/components/events/EventsExplorerClient'
import {
  fetchAllEventsServer,
  fetchCategoriesServer,
  fetchEventsServer,
  SEEDED_CATEGORIES_FALLBACK,
} from '@/lib/server-api'
import type { EventItem } from '@/lib/types'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 12

type EventsSearchParams = Promise<{
  category?: string
  search?: string
  sort?: string
  price?: string
  date?: string
  organizerId?: string
  page?: string
}>

export async function generateMetadata({
  searchParams,
}: {
  searchParams: EventsSearchParams
}): Promise<Metadata> {
  const sp = await searchParams
  const category = sp.category
  const search = sp.search

  if (search) {
    return {
      title: `Search: ${search} — Events in Dhaka`,
      description: `Browse Dhaka events matching "${search}" on Eventify.`,
    }
  }
  if (category && category !== 'All') {
    const label = category
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
    return {
      title: `${label} Events in Dhaka`,
      description: `Explore upcoming ${label.toLowerCase()} experiences and book seats in BDT on Eventify.`,
    }
  }
  return {
    title: 'All Events in Dhaka',
    description:
      'Search and filter upcoming concerts, tech events, workshops, and community gatherings across Dhaka in BDT.',
  }
}

function mapSortToApi(sort: string): { sortBy: string; order: 'asc' | 'desc' } {
  switch (sort) {
    case 'date-desc':
      return { sortBy: 'eventDate', order: 'desc' }
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' }
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' }
    case 'popular':
      return { sortBy: 'availableSeats', order: 'asc' }
    case 'date-asc':
    default:
      return { sortBy: 'eventDate', order: 'asc' }
  }
}

function applyClientSideSupplementalFilters(
  events: EventItem[],
  priceFilter: string,
  dateFilter: string,
  sort: string
): EventItem[] {
  const now = new Date()
  const nowMs = now.getTime()
  const weekMs = nowMs + 7 * 24 * 60 * 60 * 1000
  const monthMs = nowMs + 30 * 24 * 60 * 60 * 1000

  const filtered = events.filter((ev) => {
    if (priceFilter === 'free' && ev.price > 0) return false
    if (priceFilter === 'paid' && ev.price <= 0) return false
    if (priceFilter === 'under-1000' && (ev.price <= 0 || ev.price >= 1000)) return false

    const evMs = new Date(ev.eventDate).getTime()
    if (dateFilter === 'upcoming' && evMs < nowMs) return false
    if (dateFilter === 'this-week' && (evMs < nowMs || evMs > weekMs)) return false
    if (dateFilter === 'this-month' && (evMs < nowMs || evMs > monthMs)) return false

    return true
  })

  if (sort === 'popular') {
    filtered.sort((a, b) => {
      const aBooked = Math.max(0, a.totalSeats - a.availableSeats)
      const bBooked = Math.max(0, b.totalSeats - b.availableSeats)
      if (bBooked !== aBooked) return bBooked - aBooked
      return new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime()
    })
  } else if (sort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price)
  } else if (sort === 'date-desc') {
    filtered.sort(
      (a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
    )
  } else {
    filtered.sort(
      (a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime()
    )
  }

  return filtered
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: EventsSearchParams
}) {
  const sp = await searchParams

  const filters: ActiveEventFilters = {
    category: sp.category || 'All',
    search: sp.search || '',
    sort: sp.sort || 'date-asc',
    price: sp.price || 'all',
    date: sp.date || 'all',
    organizerId: sp.organizerId || '',
    page: Math.max(1, parseInt(sp.page || '1', 10) || 1),
  }

  const { sortBy, order } = mapSortToApi(filters.sort)
  const needsAllEventsPass =
    filters.price !== 'all' || filters.date !== 'all' || filters.sort === 'popular'

  const catsPromise = fetchCategoriesServer(60)

  let events: EventItem[] = []
  let totalEvents = 0
  let totalPages = 0
  let hasError = false

  if (needsAllEventsPass) {
    const [catsRes, allRes] = await Promise.all([
      catsPromise,
      fetchAllEventsServer(
        {
          category: filters.category !== 'All' ? filters.category : undefined,
          search: filters.search.trim() || undefined,
          organizerId: filters.organizerId || undefined,
          sortBy,
          order,
        },
        0
      ),
    ])

    hasError = !allRes.ok
    const processed = applyClientSideSupplementalFilters(
      allRes.events,
      filters.price,
      filters.date,
      filters.sort
    )
    totalEvents = processed.length
    totalPages = Math.ceil(totalEvents / PAGE_SIZE)
    const safePage = totalPages > 0 ? Math.min(filters.page, totalPages) : 1
    const startIdx = (safePage - 1) * PAGE_SIZE
    events = processed.slice(startIdx, startIdx + PAGE_SIZE)
    filters.page = safePage

    const categories =
      catsRes.categories.length > 0 ? catsRes.categories : SEEDED_CATEGORIES_FALLBACK
    const organizerName = events[0]?.organizer?.name || null

    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <header className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
            Dhaka Event Directory
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-5xl">
            Find your next experience.
          </h1>
          <p className="mt-3 text-base text-[#5C596E]">
            Browse concerts, workshops, tech summits, and weekend gatherings across Dhaka with real-time seat availability.
          </p>
        </header>

        <EventsExplorerClient
          events={events}
          categories={categories}
          totalEvents={totalEvents}
          currentPage={filters.page}
          totalPages={totalPages}
          hasError={hasError}
          filters={filters}
          organizerName={organizerName}
        />
      </main>
    )
  }

  const [catsRes, pageRes] = await Promise.all([
    catsPromise,
    fetchEventsServer(
      {
        category: filters.category !== 'All' ? filters.category : undefined,
        search: filters.search.trim() || undefined,
        organizerId: filters.organizerId || undefined,
        page: filters.page,
        limit: PAGE_SIZE,
        sortBy,
        order,
      },
      0
    ),
  ])

  hasError = !pageRes.ok
  events = pageRes.events
  totalEvents = pageRes.pagination.totalEvents ?? events.length
  totalPages = pageRes.pagination.totalPages ?? (events.length > 0 ? 1 : 0)

  const categories =
    catsRes.categories.length > 0 ? catsRes.categories : SEEDED_CATEGORIES_FALLBACK
  const organizerName = events[0]?.organizer?.name || null

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
          Dhaka Event Directory
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-5xl">
          Find your next experience.
        </h1>
        <p className="mt-3 text-base text-[#5C596E]">
          Browse concerts, workshops, tech summits, and weekend gatherings across Dhaka with real-time seat availability.
        </p>
      </header>

      <EventsExplorerClient
        events={events}
        categories={categories}
        totalEvents={totalEvents}
        currentPage={filters.page}
        totalPages={totalPages}
        hasError={hasError}
        filters={filters}
        organizerName={organizerName}
      />
    </main>
  )
}
