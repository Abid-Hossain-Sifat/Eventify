import Link from 'next/link'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { ArrowLeft, CalendarDays, Check, Clock3, MapPin, Minus, Plus, ShieldCheck, Star } from 'lucide-react'
import { getEvent, events } from '@/lib/mock-events'
import { Button } from '@/components/ui/button'

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }))
}

export default async function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = getEvent(id)
  if (!event) notFound()

  return (
    <main className="mx-auto max-w-[80%] py-8 lg:py-12 px-5 lg:px-8">
      <Link href="/events" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
        <ArrowLeft className="size-4" />
        Back to events
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_.7fr]">
        <div>
          <div className="relative aspect-[1.8] w-full overflow-hidden rounded-3xl">
            <Image 
              src={event.image} 
              alt={event.title} 
              fill
              sizes="(max-width: 1024px) 100vw, 70vw"
              priority
              className="object-cover" 
            />
          </div>
          <div className="mt-8">
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              {event.category}
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{event.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground font-sans">{event.description}</p>
            <div className="mt-8 grid gap-4 border-y border-border py-6 sm:grid-cols-3">
              <div className="flex gap-3">
                <CalendarDays className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Date</p>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{event.date}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Time</p>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{event.time}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Location</p>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{event.location}</p>
                </div>
              </div>
            </div>
            <h2 className="mt-10 text-2xl font-semibold">About this event</h2>
            <p className="mt-4 leading-7 text-muted-foreground font-sans">
              Come for the program, stay for the people. This experience is designed to leave you with fresh
              perspective, new connections, and a few stories you will be telling for a while.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
                {event.organizer[0]}
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-sans">Organized by</p>
                <p className="font-semibold">{event.organizer}</p>
              </div>
            </div>
          </div>
        </div>
        <BookingCard event={event} />
      </div>
    </main>
  )
}

function BookingCard({ event }: { event: NonNullable<ReturnType<typeof getEvent>> }) {
  return (
    <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5 lg:sticky lg:top-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-sans">Tickets from</p>
          <p className="mt-1 text-3xl font-semibold">${event.price}</p>
        </div>
        <span className="flex items-center gap-1 text-sm font-medium text-primary font-sans">
          <Star className="size-4 fill-primary" />
          4.9
        </span>
      </div>
      <div className="my-6 flex items-center justify-between rounded-xl bg-muted p-3">
        <span className="text-sm font-medium">Tickets</span>
        <div className="flex items-center gap-3">
          <button aria-label="Decrease tickets" className="flex size-8 items-center justify-center rounded-full bg-background cursor-pointer">
            <Minus className="size-4" />
          </button>
          <span className="text-sm font-semibold">1</span>
          <button aria-label="Increase tickets" className="flex size-8 items-center justify-center rounded-full bg-background cursor-pointer">
            <Plus className="size-4" />
          </button>
        </div>
      </div>
      <Button className="w-full cursor-pointer" size="lg">
        Reserve your spot
      </Button>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground font-sans">
        <ShieldCheck className="size-4" />
        Free cancellation up to 48 hours before
      </p>
      <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 text-sm text-muted-foreground font-sans">
        <span className="flex items-center gap-2">
          <Check className="size-4 text-primary" />
          Instant confirmation
        </span>
        <span className="flex items-center gap-2">
          <Check className="size-4 text-primary" />
          Digital ticket included
        </span>
      </div>
    </aside>
  )
}
