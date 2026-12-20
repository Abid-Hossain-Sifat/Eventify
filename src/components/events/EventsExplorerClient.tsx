'use client'

import React, { useState, useEffect, useTransition, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { ChevronLeft, ChevronRight, RotateCcw, SearchX, UserCheck, X } from 'lucide-react'
import EventCard from '@/components/EventCard'
import SearchBar from '@/components/SearchBar'
import { Button } from '@/components/ui/button'
import type { Category, EventItem } from '@/lib/types'

export interface ActiveEventFilters {
  category: string
  search: string
  sort: string
  price: string
  date: string
  organizerId: string
  page: number
}

interface EventsExplorerClientProps {
  events: EventItem[]
  categories: Category[]
  totalEvents: number
  currentPage: number
  totalPages: number
  hasError: boolean
  filters: ActiveEventFilters
  organizerName?: string | null
}

export default function EventsExplorerClient({
  events,
  categories,
  totalEvents,
  currentPage,
  totalPages,
  hasError,
  filters,
  organizerName,
}: EventsExplorerClientProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()
  const [queryInput, setQueryInput] = useState(filters.search)
  const [prevSearchProp, setPrevSearchProp] = useState(filters.search)

  if (filters.search !== prevSearchProp) {
    setPrevSearchProp(filters.search)
    setQueryInput(filters.search)
  }

  const pushFilters = useCallback(
    (patch: Partial<ActiveEventFilters>, resetPage = true) => {
      const merged: ActiveEventFilters = {
        ...filters,
        ...patch,
        page: resetPage ? 1 : (patch.page ?? filters.page),
      }
      const params = new URLSearchParams()
      if (merged.category && merged.category !== 'All') {
        params.set('category', merged.category)
      }
      if (merged.search.trim()) {
        params.set('search', merged.search.trim())
      }
      if (merged.sort && merged.sort !== 'date-asc') {
        params.set('sort', merged.sort)
      }
      if (merged.price && merged.price !== 'all') {
        params.set('price', merged.price)
      }
      if (merged.date && merged.date !== 'all') {
        params.set('date', merged.date)
      }
      if (merged.organizerId) {
        params.set('organizerId', merged.organizerId)
      }
      if (merged.page > 1) {
        params.set('page', String(merged.page))
      }
      const qs = params.toString()
      startTransition(() => {
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
      })
    },
    [filters, pathname, router]
  )

  // Debounced live search when typing
  useEffect(() => {
    const trimmedInput = queryInput.trim()
    const trimmedActive = filters.search.trim()
    if (trimmedInput === trimmedActive) return

    const timer = setTimeout(() => {
      pushFilters({ search: trimmedInput }, true)
    }, 420)

    return () => clearTimeout(timer)
  }, [queryInput, filters.search, pushFilters])

  const handleClearFilters = () => {
    setQueryInput('')
    startTransition(() => {
      router.push(pathname, { scroll: false })
    })
  }

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.search.trim() !== '' ||
    filters.sort !== 'date-asc' ||
    filters.price !== 'all' ||
    filters.date !== 'all' ||
    filters.organizerId !== ''

  const countText =
    totalEvents === 1 ? '1 experience found' : `${totalEvents.toLocaleString('en-BD')} experiences found`

  // Generate compact page numbers
  const getPageNumbers = (): (number | 'ellipsis')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    const pages: (number | 'ellipsis')[] = [1]
    if (currentPage > 3) pages.push('ellipsis')
    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)
    for (let p = start; p <= end; p += 1) pages.push(p)
    if (currentPage < totalPages - 2) pages.push('ellipsis')
    pages.push(totalPages)
    return pages
  }

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <SearchBar
        query={queryInput}
        setQuery={setQueryInput}
        category={filters.category}
        setCategory={(val) => pushFilters({ category: val }, true)}
        categoriesList={categories}
        onSubmit={() => pushFilters({ search: queryInput.trim() }, true)}
      />

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => pushFilters({ category: 'All' }, true)}
          aria-pressed={filters.category === 'All'}
          className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-xs font-semibold transition-all sm:min-h-0 ${
            filters.category === 'All'
              ? 'bg-[#14121F] text-white shadow-xs'
              : 'border border-[#E8E5DF] bg-white text-[#5C596E] hover:border-[#6C3CE9]/40 hover:text-[#14121F]'
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const isActive = filters.category === cat.slug
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => pushFilters({ category: cat.slug }, true)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-xs font-semibold transition-all sm:min-h-0 ${
                isActive
                  ? 'bg-[#6C3CE9] text-white shadow-xs'
                  : 'border border-[#E8E5DF] bg-white text-[#5C596E] hover:border-[#6C3CE9]/40 hover:text-[#14121F]'
              }`}
            >
              {cat.name}
            </button>
          )
        })}
      </div>

      {/* Sort & Secondary Filter Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E8E5DF] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <label htmlFor="sort-select" className="w-14 shrink-0 text-xs font-semibold text-[#5C596E] sm:w-auto">
              Sort by
            </label>
            <select
              id="sort-select"
              value={filters.sort}
              onChange={(e) => pushFilters({ sort: e.target.value }, true)}
              className="h-11 min-w-0 flex-1 rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9] sm:h-9 sm:flex-initial"
            >
              <option value="date-asc">Soonest Date</option>
              <option value="date-desc">Latest Date</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="popular">Most Seats Booked</option>
            </select>
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <label htmlFor="price-select" className="w-14 shrink-0 text-xs font-semibold text-[#5C596E] sm:w-auto">
              Price
            </label>
            <select
              id="price-select"
              value={filters.price}
              onChange={(e) => pushFilters({ price: e.target.value }, true)}
              className="h-11 min-w-0 flex-1 rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9] sm:h-9 sm:flex-initial"
            >
              <option value="all">All Prices</option>
              <option value="free">Free Only</option>
              <option value="under-1000">Under ৳1,000</option>
              <option value="paid">Paid Events</option>
            </select>
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <label htmlFor="date-select" className="w-14 shrink-0 text-xs font-semibold text-[#5C596E] sm:w-auto">
              When
            </label>
            <select
              id="date-select"
              value={filters.date}
              onChange={(e) => pushFilters({ date: e.target.value }, true)}
              className="h-11 min-w-0 flex-1 rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#14121F] outline-none focus:border-[#6C3CE9] sm:h-9 sm:flex-initial"
            >
              <option value="all">Any Time</option>
              <option value="upcoming">Upcoming</option>
              <option value="this-week">Next 7 Days</option>
              <option value="this-month">Next 30 Days</option>
            </select>
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:justify-end">
          {filters.organizerId && (
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#6C3CE9]/10 px-3 py-1 text-xs font-semibold text-[#6C3CE9]">
              <UserCheck className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Organizer: {organizerName || 'Selected host'}</span>
              <button
                type="button"
                onClick={() => pushFilters({ organizerId: '' }, true)}
                aria-label="Clear organizer filter"
                className="ml-0.5 shrink-0 rounded-full p-0.5 hover:bg-[#6C3CE9]/20"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </span>
          )}

          <p className="text-sm font-medium text-[#5C596E]">
            <span className="font-bold text-[#14121F]">{countText}</span>
          </p>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="min-h-[44px] text-xs text-[#6C3CE9] hover:text-[#5B2ED4] sm:min-h-0"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Area */}
      {hasError ? (
        <div className="rounded-[20px] border border-red-200 bg-white p-8 text-center sm:p-12">
          <h2 className="font-display text-xl font-bold text-[#14121F]">
            Could not load events right now
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5C596E]">
            The events server did not respond. Check that the backend API is running and try again.
          </p>
          <Button
            type="button"
            onClick={() => router.refresh()}
            className="mt-6 min-h-[44px]"
          >
            Try again
          </Button>
        </div>
      ) : isPending ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[380px] min-w-0 animate-pulse rounded-[20px] border border-[#E8E5DF] bg-white p-4 flex flex-col gap-4"
            >
              <div className="aspect-[16/10] w-full rounded-xl bg-[#F3F1EC]" />
              <div className="h-5 w-3/4 rounded bg-[#F3F1EC]" />
              <div className="h-4 w-1/2 rounded bg-[#F3F1EC]" />
              <div className="mt-auto h-8 w-full rounded bg-[#F3F1EC]" />
            </div>
          ))}
        </div>
      ) : events.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div key={event.id} className="min-w-0">
                <EventCard event={event} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Events pagination"
              className="flex flex-wrap items-center justify-center gap-2 pt-4"
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-h-[44px] sm:min-h-0"
                disabled={currentPage <= 1}
                onClick={() => {
                  pushFilters({ page: currentPage - 1 }, false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
                Previous
              </Button>

              {getPageNumbers().map((item, idx) =>
                item === 'ellipsis' ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-2 text-sm text-[#5C596E]"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    aria-current={item === currentPage ? 'page' : undefined}
                    onClick={() => {
                      pushFilters({ page: item }, false)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-semibold transition-colors sm:min-h-0 sm:size-9 ${
                      item === currentPage
                        ? 'bg-[#6C3CE9] text-white shadow-xs'
                        : 'border border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC]'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-h-[44px] sm:min-h-0"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  pushFilters({ page: currentPage + 1 }, false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Next
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </nav>
          )}
        </>
      ) : (
        <div className="rounded-[24px] border border-dashed border-[#D6D2C9] bg-white px-5 py-14 text-center sm:px-6 sm:py-16">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#F3F1EC] text-[#6C3CE9]">
            <SearchX className="size-7" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-[#14121F]">
            No matching events found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5C596E]">
            Try adjusting your search keywords, switching categories, or clearing the active filters to view all Dhaka events.
          </p>
          {hasActiveFilters && (
            <Button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 min-h-[44px]"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Clear all filters
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

