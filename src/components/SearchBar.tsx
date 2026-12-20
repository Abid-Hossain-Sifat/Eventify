'use client'

import React from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Category } from '@/lib/types'

interface SearchBarProps {
  query: string
  setQuery: (value: string) => void
  category: string
  setCategory: (value: string) => void
  categoriesList: Category[]
  onSubmit?: () => void
}

export default function SearchBar({
  query,
  setQuery,
  category,
  setCategory,
  categoriesList,
  onSubmit,
}: SearchBarProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.()
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex w-full max-w-full flex-col gap-2 rounded-2xl border border-[#E8E5DF] bg-white p-2 shadow-[0_6px_24px_-8px_rgba(20,18,31,0.08)] sm:flex-row sm:items-center focus-within:border-[#6C3CE9]/50 transition-colors"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3">
        <Search className="size-4.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
        <label htmlFor="events-search-input" className="sr-only">
          Search events by title, venue, or description
        </label>
        <input
          id="events-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search concerts, workshops, Banani, Gulshan..."
          className="h-11 w-full min-w-0 bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none sm:h-10"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search query"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-2 border-t border-[#E8E5DF] pt-2 sm:flex-nowrap sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
        <SlidersHorizontal className="ml-2 size-4 shrink-0 text-[#5C596E] sm:ml-0" aria-hidden="true" />
        <label htmlFor="events-category-select" className="sr-only">
          Filter by category
        </label>
        <select
          id="events-category-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-11 min-w-0 flex-1 bg-transparent pr-2 text-sm font-medium text-[#14121F] outline-none cursor-pointer sm:h-10 sm:flex-initial"
        >
          <option value="All">All categories</option>
          {categoriesList.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <Button
          type="submit"
          size="default"
          className="ml-auto min-h-[44px] shrink-0 rounded-xl px-5 sm:min-h-0 sm:h-10"
        >
          Search
        </Button>
      </div>
    </form>
  )
}
