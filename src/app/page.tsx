'use client'

import Link from 'next/link'
import { ArrowRight, Compass, Heart, Sparkles } from 'lucide-react'
import Hero from '@/components/Hero'
import EventCard from '@/components/EventCard'
import { StatsSection } from '@/components/StatsSection'
import { PopularOrganizers } from '@/components/PopularOrganizers'
import { FAQSection } from '@/components/FAQSection'
import { Button } from '@/components/ui/button'
import { events, testimonials } from '@/lib/mock-events'
import { motion, Variants } from 'framer-motion'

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
                <Button variant="ghost" className="text-zinc-300 hover:text-white hover:bg-white/5 transition-all">
                  View all <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {events.slice(0, 3).map((event) => (
              <motion.div key={event.id} variants={staggerItem}>
                <EventCard event={event} />
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center sm:hidden"
          >
            <Link href="/events">
              <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white">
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
