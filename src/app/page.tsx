import Link from 'next/link'
import { ArrowRight, Compass, Heart, Sparkles } from 'lucide-react'
import Hero from '@/components/Hero'
import EventCard from '@/components/EventCard'
import { StatsSection } from '@/components/StatsSection'
import { PopularOrganizers } from '@/components/PopularOrganizers'
import { FAQSection } from '@/components/FAQSection'
import { Button } from '@/components/ui/button'
import { events, testimonials } from '@/lib/mock-events'

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Hero />
      
      <section className="mx-auto max-w-[80%] pb-6 lg:pb-8 px-5 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Worth leaving the house for
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Popular near you
            </h2>
          </div>
          <Link href="/events" className="hidden sm:block">
            <Button variant="ghost" className="text-zinc-300 hover:text-white hover:bg-white/5 transition-all">
              View all <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
            </Button>
          </Link>
        </div>
        
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        
        <div className="mt-12 text-center sm:hidden">
          <Link href="/events">
            <Button variant="outline" className="w-full border-white/10 bg-white/5 text-white">
              View all events <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-[80%] pb-6 lg:pb-8 px-5 lg:px-8">
        <StatsSection />
      </div>

      {/* Replaced bg-foreground block with beautiful cosmic gradient section */}
      <section className="relative border-y border-white/5 bg-gradient-to-b from-[#0c0a1a]/80 to-background/50 py-20 lg:py-24">
        <div className="mx-auto max-w-[80%] px-5 lg:px-8 relative z-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              It starts with a yes
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl text-white">
              A better way to spend your time.
            </h2>
            <p className="mt-5 leading-relaxed text-zinc-400 font-sans">
              Life is made of the moments between the big moments. We make it easier to find more of the good ones.
            </p>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3 font-sans">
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
              <div key={item.title} className="group flex flex-col items-start">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-white/5 border border-white/5 text-primary group-hover:scale-105 transition-transform duration-300">
                  <item.icon className="size-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[80%] flex-col gap-16 py-16 lg:gap-24 lg:py-20 px-5 lg:px-8">
        <PopularOrganizers />
        <FAQSection />
        
        {/* Newsletter / Call To Action banner */}
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-r from-primary/10 via-background/40 to-transparent px-10 py-20 sm:px-20 sm:py-24 shadow-2xl hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] transition-all duration-500">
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
            <Link href="/events">
              <Button size="lg" className="relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110">
                Browse all events <ArrowRight data-icon="inline-end" className="size-4 ml-1" />
              </Button>
            </Link>
          </div>
        </section>
      </div>

      {/* Testimonials */}
      <section className="border-t border-white/5 bg-white/[0.01] py-20 lg:py-28">
        <div className="mx-auto max-w-[80%] px-5 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Good words from good people
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              What attendees say
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <div key={item.name} className="backdrop-blur-md bg-[#0c0a18]/45 border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 ease-in-out hover:border-primary/30 hover:shadow-[0_12px_40px_rgba(168,85,247,0.12)] hover:-translate-y-1 p-8 rounded-2xl flex flex-col justify-between h-full">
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
