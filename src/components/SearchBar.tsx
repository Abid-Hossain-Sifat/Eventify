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
      className="flex flex-col gap-2 rounded-2xl border border-[#E8E5DF] bg-white p-2 shadow-[0_6px_24px_-8px_rgba(20,18,31,0.08)] sm:flex-row sm:items-center focus-within:border-[#6C3CE9]/50 transition-colors"
    >
      <div className="flex flex-1 items-center gap-2.5 px-3">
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
          className="h-10 w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search query"
            className="rounded-lg p-1 text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-[#E8E5DF] pt-2 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
        <SlidersHorizontal className="size-4 shrink-0 text-[#5C596E] ml-2 sm:ml-0" aria-hidden="true" />
        <label htmlFor="events-category-select" className="sr-only">
          Filter by category
        </label>
        <select
          id="events-category-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 bg-transparent pr-2 text-sm font-medium text-[#14121F] outline-none cursor-pointer"
        >
          <option value="All">All categories</option>
          {categoriesList.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <Button type="submit" size="default" className="ml-auto shrink-0 rounded-xl px-5">
          Search
        </Button>
      </div>
    </form>
  )
}
