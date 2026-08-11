'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import EventCard from '@/components/EventCard'
import SearchBar from '@/components/SearchBar'
import { EventItem } from '@/lib/types'
import { motion, Variants, AnimatePresence } from 'framer-motion'
import { getEvents, getCategories, GetEventsParams } from '@/lib/data'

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

function EventsPageContent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentCategory = searchParams.get('category') || 'All'
  const currentSearch = searchParams.get('search') || ''

  const [events, setEvents] = useState<EventItem[]>([])
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([])
  const [initialLoading, setInitialLoading] = useState(true)
  const [refetching, setRefetching] = useState(false)
  const [hasServerError, setHasServerError] = useState(false)
  const [retryTrigger, setRetryTrigger] = useState(0)

  // Local search input state (for instant visual typing feedback)
  const [query, setQuery] = useState(currentSearch)

  // Sync local query input with search param changes (e.g. browser navigation)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(currentSearch)
  }, [currentSearch])

  // Debounce and sync search query to URL params
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())
      if (query.trim() === '') {
        params.delete('search')
      } else {
        params.set('search', query.trim())
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }, 450)

    return () => clearTimeout(handler)
  }, [query, router, pathname, searchParams])

  // Set category selection in URL params
  const handleCategorySelect = (newCat: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (newCat === 'All') {
      params.delete('category')
    } else {
      params.set('category', newCat)
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  // Fetch categories list once on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories()
        if (data && data.success) {
          setCategories(data.data || [])
        }
      } catch (err) {
        console.error("Error loading categories:", err)
      }
    }
    fetchCategories()
  }, [])

  // Fetch filtered events when category, search query, or retry trigger changes
  useEffect(() => {
    const fetchEvents = async () => {
      if (initialLoading) {
        // Full page skeleton shown on mount
      } else {
        setRefetching(true)
      }
      setHasServerError(false)

      try {
        const params: GetEventsParams = {}
        if (currentCategory !== 'All') {
          params.category = currentCategory
        }
        if (currentSearch.trim() !== '') {
          params.search = currentSearch.trim()
        }
        const data = await getEvents(params)
        if (data && data.success) {
          setEvents(data.data || [])
        } else {
          setHasServerError(true)
        }
      } catch (err) {
        console.error("Error loading events:", err)
        setHasServerError(true)
      } finally {
        setInitialLoading(false)
        setRefetching(false)
      }
    }

    fetchEvents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCategory, currentSearch, retryTrigger])

  if (initialLoading) {
    return (
      <>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">The good stuff</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl text-white">Find your next favorite thing.</h1>
          <p className="mt-5 text-lg leading-7 text-muted-foreground font-sans">
            Curated gatherings, big ideas, and little reasons to get out there.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse rounded-2xl bg-[#0c0a18]/45 border border-white/5 h-[380px] flex flex-col p-6 gap-4">
              <div className="bg-white/5 rounded-xl aspect-[1.5] w-full" />
              <div className="h-4 bg-white/5 rounded w-1/3" />
              <div className="h-6 bg-white/5 rounded w-3/4" />
              <div className="h-4 bg-white/5 rounded w-1/2 mt-auto" />
            </div>
          ))}
        </div>
      </>
    )
  }

  if (hasServerError && events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-2xl font-bold text-rose-400">Something went wrong</h2>
        <p className="mt-2 text-zinc-400 font-sans text-center max-w-md">Failed to connect to the server. Please check your connection and try again.</p>
        <button 
          onClick={() => setRetryTrigger(prev => prev + 1)} 
          className="mt-6 px-4 py-2 bg-primary text-white rounded-xl font-semibold hover:brightness-110 transition-all cursor-pointer"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <>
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
        <SearchBar 
          query={query} 
          setQuery={setQuery} 
          category={currentCategory} 
          setCategory={handleCategorySelect} 
          categoriesList={categories} 
        />
      </motion.div>
      
      <motion.div 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="mt-8 flex flex-wrap gap-2"
      >
        <motion.button
          key="All"
          variants={staggerItem}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleCategorySelect('All')}
          className={`rounded-full px-4 py-2 text-sm transition-colors cursor-pointer ${
            currentCategory === 'All'
              ? 'bg-foreground text-background font-semibold'
              : 'bg-muted text-muted-foreground hover:text-foreground'
          }`}
        >
          All
        </motion.button>
        {categories.map((item) => (
          <motion.button
            key={item.id}
            variants={staggerItem}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCategorySelect(item.slug)}
            className={`rounded-full px-4 py-2 text-sm transition-colors cursor-pointer ${
              currentCategory === item.slug
                ? 'bg-foreground text-background font-semibold'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {item.name}
          </motion.button>
        ))}
      </motion.div>
      
      {refetching ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse rounded-2xl bg-[#0c0a18]/45 border border-white/5 h-[380px] flex flex-col p-6 gap-4">
              <div className="bg-white/5 rounded-xl aspect-[1.5] w-full" />
              <div className="h-4 bg-white/5 rounded w-1/3" />
              <div className="h-6 bg-white/5 rounded w-3/4" />
              <div className="h-4 bg-white/5 rounded w-1/2 mt-auto" />
            </div>
          ))}
        </div>
      ) : hasServerError ? (
        <div className="mt-10 flex flex-col items-center justify-center p-16 rounded-2xl border border-white/5 bg-[#0c0a18]/45">
          <h2 className="text-xl font-bold text-rose-400">Something went wrong</h2>
          <p className="mt-2 text-zinc-400 font-sans text-center max-w-md">Failed to load filtered events. Please try again.</p>
          <button 
            onClick={() => setRetryTrigger(prev => prev + 1)} 
            className="mt-4 px-4 py-2 bg-primary text-white rounded-xl font-semibold hover:brightness-110 transition-all cursor-pointer"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex items-center justify-between"
          >
            <p className="text-sm text-muted-foreground font-sans">
              <span className="font-semibold text-foreground">{events.length}</span> experiences found
            </p>
          </motion.div>
          
          <AnimatePresence mode="wait">
            {events.length ? (
              <motion.div 
                key={currentCategory + '-' + currentSearch}
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {events.map((event) => (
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
                <h2 className="text-xl font-semibold text-white">
                  No events found
                </h2>
                <p className="mt-2 text-muted-foreground font-sans">
                  Try another search or category.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  )
}

export default function EventsPage() {
  return (
    <main className="mx-auto max-w-[80%] py-14 lg:py-20 px-5 lg:px-8">
      <Suspense fallback={
        <>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">The good stuff</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl text-white">Find your next favorite thing.</h1>
            <p className="mt-5 text-lg leading-7 text-muted-foreground font-sans">
              Curated gatherings, big ideas, and little reasons to get out there.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl bg-[#0c0a18]/45 border border-white/5 h-[380px] flex flex-col p-6 gap-4">
                <div className="bg-white/5 rounded-xl aspect-[1.5] w-full" />
                <div className="h-4 bg-white/5 rounded w-1/3" />
                <div className="h-6 bg-white/5 rounded w-3/4" />
                <div className="h-4 bg-white/5 rounded w-1/2 mt-auto" />
              </div>
            ))}
          </div>
        </>
      }>
        <EventsPageContent />
      </Suspense>
    </main>
  )
}


