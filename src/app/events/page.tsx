'use client'

import { useMemo, useState } from 'react'
import EventCard from '@/components/EventCard'
import SearchBar from '@/components/SearchBar'
import { categories, events } from '@/lib/mock-events'

export default function EventsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(
    () =>
      events.filter(
        (event) =>
          (category === 'All' || event.category === category) &&
          `${event.title} ${event.location} ${event.category}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, category],
  )

  return (
    <main className="mx-auto max-w-[80%] py-14 lg:py-20 px-5 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">The good stuff</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">Find your next favorite thing.</h1>
        <p className="mt-5 text-lg leading-7 text-muted-foreground font-sans">
          Curated gatherings, big ideas, and little reasons to get out there.
        </p>
      </div>
      <div className="mt-10">
        <SearchBar query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-4 py-2 text-sm transition-colors cursor-pointer ${
              category === item
                ? 'bg-foreground text-background font-semibold'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-sans">
          <span className="font-semibold text-foreground">{filtered.length}</span> experiences found
        </p>
      </div>
      {filtered.length ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-16 text-center">
          <h2 className="text-xl font-semibold">Nothing quite yet</h2>
          <p className="mt-2 text-muted-foreground font-sans">Try another search or category.</p>
        </div>
      )}
    </main>
  )
}
