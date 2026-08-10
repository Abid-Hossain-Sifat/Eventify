'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Ticket, QrCode, MapPin, CalendarDays, Clock3 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function UserTicketsPage() {
  const myTickets = [
    { id: 'shape-the-day', title: 'Shape the Day (Yoga Reset)', date: 'Sat, Oct 03, 2026', time: '8:00 AM – 12:00 PM', location: 'Prospect Park, Brooklyn', quantity: 1, price: 32, ticketCode: 'EV-SHAPE-3982' },
    { id: 'neon-nights', title: 'Neon Nights Festival', date: 'Sat, Nov 07, 2026', time: '6:30 PM – 11:30 PM', location: 'The Grove, Los Angeles', quantity: 2, price: 170, ticketCode: 'EV-NEON-5901' },
    { id: 'future-forward', title: 'Future Forward Summit', date: 'Sun, Oct 18, 2026', time: '9:00 AM – 5:00 PM', location: 'Austin Convention Center', quantity: 1, price: 149, ticketCode: 'EV-FUTURE-1092' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">My Active Passes</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Present these digital passes at the entry gate of each event.</p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {myTickets.map((ticket, index) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-gradient-to-br from-[#0c0a1a] to-[#090714] overflow-hidden flex flex-col justify-between shadow-lg"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-white line-clamp-1">{ticket.title}</h3>
                <span className="shrink-0 rounded-full bg-primary/10 border border-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary font-sans">
                  Active Pass
                </span>
              </div>

              <div className="space-y-2.5 text-sm text-zinc-300 font-sans">
                <div className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-primary shrink-0" />
                  <span>{ticket.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock3 className="size-4 text-primary shrink-0" />
                  <span>{ticket.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary shrink-0" />
                  <span className="line-clamp-1">{ticket.location}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-dashed border-white/10 px-6 py-4 bg-white/[0.01] flex items-center justify-between gap-4">
              <div className="font-sans">
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">Pass Code</p>
                <p className="text-xs font-mono text-zinc-300 mt-0.5">{ticket.ticketCode}</p>
              </div>
              <Button variant="outline" size="sm" className="border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors text-xs font-semibold cursor-pointer">
                <QrCode className="size-3.5 mr-1.5" /> View Pass
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
