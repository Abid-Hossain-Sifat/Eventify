'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Compass, Heart, Sparkles } from 'lucide-react'
import Hero from '@/components/Hero'
import EventCard from '@/components/EventCard'
import { StatsSection } from '@/components/StatsSection'
import { PopularOrganizers } from '@/components/PopularOrganizers'
import { FAQSection } from '@/components/FAQSection'
import { Button } from '@/components/ui/button'
import { EventItem } from '@/lib/types'
import { motion, Variants } from 'framer-motion'
import { getEvents } from '@/lib/data'

const testimonials = [
  { quote: "Eventify makes finding something great feel effortless. I found my new favorite monthly event in under a minute.", name: "Maya Chen", role: "Product designer" },
  { quote: "The best events are the ones you almost didn't go to. Eventify gets me to those moments every time.", name: "Jordan Ellis", role: "Founder, Good Day" },
]

const fallbackEvents: EventItem[] = [
  {
    id: "future-forward",
    title: "Future Forward Summit",
    categoryId: "tech-id",
    category: { id: "tech-id", name: "Technology" },
    eventDate: "2026-10-18T09:00:00.000Z",
    location: "Austin Convention Center",
    price: 149,
    availableSeats: 458,
    totalSeats: 500,
    organizerId: "org-1",
    organizer: { id: "org-1", name: "Future Labs", email: "futurelabs@example.com" },
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85",
    description: "A full day of bold ideas, practical insights, and the people building what comes next. Meet founders, makers, and creative technologists shaping our shared future.",
    isDeleted: false,
    createdAt: "2026-08-11T00:00:00.000Z",
    updatedAt: "2026-08-11T00:00:00.000Z"
  },
  {
    id: "neon-nights",
    title: "Neon Nights Festival",
    categoryId: "music-id",
    category: { id: "music-id", name: "Music" },
    eventDate: "2026-11-07T18:30:00.000Z",
    location: "The Grove, Los Angeles",
    price: 85,
    availableSeats: 1072,
    totalSeats: 1200,
    organizerId: "org-2",
    organizer: { id: "org-2", name: "Sound & City", email: "soundcity@example.com" },
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
    description: "An electric evening of live music, late-night food, and unforgettable moments under the city lights.",
    isDeleted: false,
    createdAt: "2026-08-11T00:00:00.000Z",
    updatedAt: "2026-08-11T00:00:00.000Z"
  },
  {
    id: "founders-table",
    title: "The Founders Table",
    categoryId: "biz-id",
    category: { id: "biz-id", name: "Business" },
    eventDate: "2026-09-26T19:00:00.000Z",
    location: "The Hoxton, Chicago",
    price: 65,
    availableSeats: 62,
    totalSeats: 80,
    organizerId: "org-3",
    organizer: { id: "org-3", name: "Good Company", email: "goodcompany@example.com" },
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
    description: "An intimate dinner for ambitious builders to exchange hard-won lessons, honest stories, and meaningful introductions.",
    isDeleted: false,
    createdAt: "2026-08-11T00:00:00.000Z",
    updatedAt: "2026-08-11T00:00:00.000Z"
  }
]

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

const staggerContainer: Variants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08
    }
  }
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
}

export default function HomePage() {
  const [popularEvents, setPopularEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPopularEvents = async () => {
      setLoading(true)
      try {
        const data = await getEvents()
        if (data && data.success) {
          const allEvents: EventItem[] = data.data || []
          const sorted = [...allEvents].sort((a: EventItem, b: EventItem) => {
            const aRating = a.reviews && a.reviews.length > 0
              ? a.reviews.reduce((acc: number, r: { rating: number }) => acc + r.rating, 0) / a.reviews.length
              : 0
            const bRating = b.reviews && b.reviews.length > 0
              ? b.reviews.reduce((acc: number, r: { rating: number }) => acc + r.rating, 0) / b.reviews.length
              : 0
            
            if (bRating !== aRating) {
              return bRating - aRating
            }
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          })
          setPopularEvents(sorted.slice(0, 3))
        }
      } catch (err) {
        console.error("Failed to fetch popular events:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchPopularEvents()
  }, [])

  const displayEvents = popularEvents.length > 0 ? popularEvents : fallbackEvents

  return (
    <main className="overflow-hidden">
      <Hero />
      
      {/* Popular near you */}
      <section className="w-full bg-[#161624] border-b border-white/5 py-16 lg:py-24">
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <motion.div 
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-end justify-between gap-6"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Worth leaving the house for
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
                Popular near you
              </h2>
            </div>
            <Link href="/events" className="hidden sm:block">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button variant="ghost" className="text-zinc-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                  View all <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
          
          <motion.div 
            key={loading ? 'loading' : 'loaded'}
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl bg-[#0c0a18]/45 border border-white/5 h-[380px] flex flex-col p-6 gap-4">
                  <div className="bg-white/5 rounded-xl aspect-[1.5] w-full" />
                  <div className="h-4 bg-white/5 rounded w-1/3" />
                  <div className="h-6 bg-white/5 rounded w-3/4" />
                  <div className="h-4 bg-white/5 rounded w-1/2 mt-auto" />
                </div>
              ))
            ) : (
              displayEvents.map((event) => (
                <motion.div key={event.id} variants={staggerItem}>
                  <EventCard event={event} />
                </motion.div>
              ))
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center sm:hidden"
          >
            <Link href="/events">
              <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white cursor-pointer">
                View all events <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section 
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full bg-[#07070b] border-b border-white/5 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <StatsSection />
        </div>
      </motion.section>

      {/* Replaced bg-foreground block with beautiful cosmic gradient section */}
      <section className="relative border-b border-white/5 bg-gradient-to-b from-[#14102c]/85 to-background/50 py-20 lg:py-24">
        <div className="mx-auto max-w-[80%] px-5 lg:px-8 relative z-10">
          <motion.div 
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              It starts with a yes
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl text-white">
              A better way to spend your time.
            </h2>
            <p className="mt-5 leading-relaxed text-zinc-400 font-sans">
              Life is made of the moments between the big moments. We make it easier to find more of the good ones.
            </p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-16 grid gap-10 md:grid-cols-3 font-sans"
          >
            {[
              {
                icon: Compass,
                title: 'Find your people',
                text: 'Browse experiences built around the things that light you up.',
              },
              {
                icon: Sparkles,
                title: 'Choose your vibe',
                text: 'From low-key to all-in, filter by what feels right today.',
              },
              {
                icon: Heart,
                title: 'Make it count',
                text: 'Book in a few taps and show up ready for something new.',
              },
            ].map((item) => (
              <motion.div 
                key={item.title} 
                variants={staggerItem}
                className="group flex flex-col items-start"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-white/5 border border-white/5 text-primary group-hover:scale-105 transition-transform duration-300">
                  <item.icon className="size-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Organizers */}
      <motion.section 
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full bg-[#161624] border-b border-white/5 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <PopularOrganizers />
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section 
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full bg-[#07070b] border-b border-white/5 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <FAQSection />
        </div>
      </motion.section>

      {/* Newsletter / Call To Action banner */}
      <section className="w-full bg-[#161624] border-b border-white/5 py-16 lg:py-24">
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.97, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-r from-primary/10 via-background/40 to-transparent px-10 py-20 sm:px-20 sm:py-24 shadow-2xl hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] transition-all duration-500"
          >
            <div className="absolute inset-0 bg-background/10 backdrop-blur-3xl -z-10" />
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center relative z-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  Your calendar called
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
                  Make room for something good.
                </h2>
              </div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/events">
                  <Button size="lg" className="relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110">
                    Browse all events <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full bg-[#07070b] py-20 lg:py-28">
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Good words from good people
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              What attendees say
            </h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {testimonials.map((item) => (
              <motion.div 
                key={item.name} 
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="backdrop-blur-md bg-[#0c0a18]/45 border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:border-primary/30 hover:shadow-[0_12px_40px_rgba(168,85,247,0.12)] p-8 rounded-2xl flex flex-col justify-between h-full"
              >
                <p className="text-lg leading-relaxed text-zinc-300 italic font-sans">
                  “{item.quote}”
                </p>
                <footer className="mt-8 flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-xs">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-zinc-400 font-sans">{item.role}</p>
                  </div>
                </footer>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
