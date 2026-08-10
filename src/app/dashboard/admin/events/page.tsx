'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, AlertTriangle, Check, Search, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { events } from '@/lib/mock-events'

export default function AdminEventsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Manage Events</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Moderate all events hosted on the platform, review reports, and flag issues.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search events by title, organizer, or category..."
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">Event Title</th>
                <th className="px-5 py-3 font-medium">Organizer</th>
                <th className="px-5 py-3 font-medium">Capacity</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-semibold text-white">{event.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{event.category} • {event.date}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-zinc-300">{event.organizer}</td>
                  <td className="px-5 py-4 text-zinc-400">
                    {event.capacity - event.seats}/{event.capacity} Booked
                  </td>
                  <td className="px-5 py-4 text-zinc-300 font-medium">${event.price}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-xs text-zinc-300 cursor-pointer">
                        View Page
                      </Button>
                      <Button variant="outline" size="sm" className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer">
                        <Trash2 className="size-3.5 mr-1" /> Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
