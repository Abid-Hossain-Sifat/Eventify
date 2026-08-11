'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays, MapPin, Clock3 } from 'lucide-react'
import { EventItem } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export default function EventCard({ event }: { event: EventItem }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const dateObj = new Date(event.eventDate)
  
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(dateObj)

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(dateObj)

  const imageUrl = event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85"

  return (
    <motion.article 
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group backdrop-blur-md bg-[#0c0a18]/45 border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:border-primary/30 hover:shadow-[0_12px_40px_rgba(168,85,247,0.12)] overflow-hidden rounded-2xl flex flex-col h-full"
    >
      <Link href={`/events/${event.id}`} className="block overflow-hidden relative aspect-[1.5] w-full cursor-pointer bg-white/5">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-white/5 animate-pulse z-10" />
        )}
        <Image
          src={imageUrl}
          alt={event.title}
          fill
          unoptimized
          onLoad={() => setImgLoaded(true)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
      
      <div className="flex flex-col gap-4 p-6 flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="rounded-lg bg-primary/10 border border-primary/20 px-2.5 py-1 text-xs font-semibold text-primary shadow-[0_0_12px_rgba(168,85,247,0.15)]">
              {event.category?.name || "Event"}
            </span>
            <span className="text-xs font-medium text-zinc-400 font-sans">
              {event.availableSeats} spots left
            </span>
          </div>

          <Link href={`/events/${event.id}`}>
            <h3 className="text-xl font-bold tracking-tight text-white hover:text-primary transition-colors line-clamp-1">
              {event.title}
            </h3>
          </Link>
          
          <div className="mt-4 flex flex-col gap-2.5 text-xs text-zinc-400 font-sans">
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4 text-primary" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-2">
              <Clock3 className="size-4 text-primary" />
              {formattedTime}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" />
              {event.location}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
          <span className="font-bold text-white text-lg">
            ${event.price}
            <span className="ml-1 text-xs font-normal text-zinc-400 font-sans">/ ticket</span>
          </span>
          <Link href={`/events/${event.id}`} className="cursor-pointer">
            <Button size="sm" className="relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_2px_10px_rgba(168,85,247,0.2)] transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:brightness-110 cursor-pointer">
              Book Spot <ArrowUpRight className="size-3.5 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
