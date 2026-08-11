'use client'

import { Search, SlidersHorizontal } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
}

interface SearchBarProps {
  query?: string
  setQuery?: (value: string) => void
  category?: string
  setCategory?: (value: string) => void
  categoriesList?: Category[]
}

export default function SearchBar({
  query,
  setQuery,
  category,
  setCategory,
  categoriesList = [],
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-4 shadow-2xl backdrop-blur-md sm:flex-row focus-within:border-primary/30 transition-all duration-300">
      <div className="flex flex-1 items-center gap-3 px-3">
        <Search className="size-5 text-primary" />
        <input
          value={query ?? ''}
          onChange={(e) => setQuery?.(e.target.value)}
          placeholder="Search events, organizers, or cities..."
          className="h-10 w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500 font-sans"
        />
      </div>
      <div className="flex items-center gap-2 border-t border-white/5 px-3 pt-3 sm:border-l sm:border-t-0 sm:pt-0">
        <SlidersHorizontal className="size-4 text-primary" />
        <select
          value={category ?? 'All'}
          onChange={(e) => setCategory?.(e.target.value)}
          className="h-10 bg-transparent pr-8 text-sm font-semibold text-zinc-300 outline-none cursor-pointer hover:text-white transition-colors"
        >
          <option value="All" className="bg-[#0e0c1b] text-white">All categories</option>
          {categoriesList.map((c) => (
            <option key={c.id} value={c.slug} className="bg-[#0e0c1b] text-white">
              {c.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

