'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '@/lib/mock-events'
import { Button } from '@/components/ui/button'

export default function Hero() {
  const [active, setActive] = useState(0)
  const slide = heroSlides[active]

  useEffect(() => {
    const timer = setInterval(() => setActive((current) => (current + 1) % heroSlides.length), 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full overflow-hidden bg-background border-b border-white/5">
      {/* Background with fading mask */}
      <div className="absolute inset-0 z-0">
        <img 
          src={slide.image} 
          alt="" 
          className="size-full object-cover opacity-65 transition-all duration-1000 scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
      </div>

      <div className="relative z-10 flex min-h-[60vh] md:min-h-[85vh] items-center justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-20 mx-auto max-w-[80%]">
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <span className="size-1.5 rounded-full bg-primary animate-ping" />
            {slide.eyebrow}
          </span>
          <h1 className="mt-6 text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl bg-gradient-to-b from-white to-zinc-300 bg-clip-text text-transparent">
            {slide.title}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
            {slide.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/events">
              <Button size="lg" className="relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110">
                {slide.cta}
                <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-all text-white font-semibold">
                Host an Event
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
