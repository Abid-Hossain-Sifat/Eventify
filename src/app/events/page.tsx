'use client'

import { useMemo, useState } from 'react'
import EventCard from '@/components/EventCard'
import SearchBar from '@/components/SearchBar'
import { categories, events } from '@/lib/mock-events'
import { motion, Variants, AnimatePresence } from 'framer-motion'

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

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
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">The good stuff</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl text-white">Find your next favorite thing.</h1>
        <p className="mt-5 text-lg leading-7 text-muted-foreground font-sans">
          Curated gatherings, big ideas, and little reasons to get out there.
        </p>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="mt-10"
      >
        <SearchBar query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
      </motion.div>
      
      <motion.div 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="mt-8 flex flex-wrap gap-2"
      >
        {categories.map((item) => (
          <motion.button
            key={item}
            variants={staggerItem}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCategory(item)}
            className={`rounded-full px-4 py-2 text-sm transition-colors cursor-pointer ${
              category === item
                ? 'bg-foreground text-background font-semibold'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {item}
          </motion.button>
        ))}
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-10 flex items-center justify-between"
      >
        <p className="text-sm text-muted-foreground font-sans">
          <span className="font-semibold text-foreground">{filtered.length}</span> experiences found
        </p>
      </motion.div>
      
      <AnimatePresence mode="wait">
        {filtered.length ? (
          <motion.div 
            key={category + '-' + query} // Dynamic key forces re-triggering entrance staggers on filter change
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((event) => (
              <motion.div key={event.id} variants={staggerItem}>
                <EventCard event={event} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="empty-state"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-10 rounded-2xl border border-dashed border-border p-16 text-center"
          >
            <h2 className="text-xl font-semibold text-white">Nothing quite yet</h2>
            <p className="mt-2 text-muted-foreground font-sans">Try another search or category.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
