'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

const heroSlides = [
  { eyebrow: "Discover what moves you", title: "Make memories that last a lifetime.", text: "Find inspiring events, meet your people, and turn an ordinary day into a story worth telling.", cta: "Explore events", image: "/images/hero-1.jpg" },
  { eyebrow: "Ideas worth sharing", title: "Big conversations start here.", text: "Join curious minds and bold creators at experiences designed to spark your next great idea.", cta: "See what's on", image: "/images/hero-2.jpg" },
  { eyebrow: "Your next chapter", title: "Go where the good energy is.", text: "From rooftop sessions to sold-out stages, your perfect night is only a few clicks away.", cta: "Find your vibe", image: "/images/hero-3.jpg" },
]

const MotionImage = motion(Image)

export default function Hero() {
  const [active, setActive] = useState(0)
  const slide = heroSlides[active]

  useEffect(() => {
    const timer = setInterval(() => setActive((current) => (current + 1) % heroSlides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full overflow-hidden bg-background border-b border-white/5">
      {/* Background with fading mask */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <MotionImage 
            key={active}
            src={slide.image} 
            alt="" 
            fill
            priority
            sizes="100vw"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="object-cover scale-105" 
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-background/50 to-background z-10" />
      </div>

      <div className="relative z-10 flex min-h-[70vh] md:min-h-[calc(100vh-5rem)] items-center justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-20 mx-auto max-w-[80%]">
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center overflow-hidden w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={{
                initial: {},
                animate: {
                  transition: {
                    staggerChildren: 0.1
                  }
                },
                exit: {
                  transition: {
                    staggerChildren: 0.05,
                    staggerDirection: -1
                  }
                }
              }}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex flex-col items-center justify-center w-full"
            >
              <motion.span 
                variants={{
                  initial: { opacity: 0, y: -15 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-fuchsia-200 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
              >
                <span className="size-1.5 rounded-full bg-fuchsia-400 animate-ping" />
                {slide.eyebrow}
              </motion.span>
              
              <motion.h1 
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] } },
                  exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
                }}
                className="mt-6 text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl bg-gradient-to-b from-white to-zinc-300 bg-clip-text text-transparent"
              >
                {slide.title}
              </motion.h1>
              
              <motion.p 
                variants={{
                  initial: { opacity: 0, y: 15 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
                }}
                className="mt-6 max-w-lg text-base leading-relaxed text-zinc-200 sm:text-lg"
              >
                {slide.text}
              </motion.p>
              
              <motion.div 
                variants={{
                  initial: { opacity: 0, y: 15 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
                }}
                className="mt-8 flex flex-wrap gap-4 justify-center"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link href="/events">
                    <Button size="lg" className="relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110">
                      {slide.cta}
                      <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link href="/register">
                    <Button size="lg" variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-all text-white font-semibold">
                      Host an Event
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
