'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Edit3, Trash2, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function OrganizerEventsPage() {
  const myEvents = [
    { id: 'neon-nights', title: 'Neon Nights Festival', date: 'Nov 07, 2026', capacity: '1200', sold: '1072', revenue: '$91,120', status: 'Published' },
    { id: 'shape-the-day', title: 'Shape the Day', date: 'Oct 03, 2026', capacity: '150', sold: '74', revenue: '$2,368', status: 'Published' },
    { id: 'founders-table', title: 'The Founders Table', date: 'Sep 26, 2026', capacity: '80', sold: '62', revenue: '$4,030', status: 'Draft' },
  ]

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Manage Events</h1>
          <p className="mt-1.5 text-sm text-zinc-400 font-sans">Review ticket sales, publish drafts, and modify event profiles.</p>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link href="/dashboard/organizer/create-event">
            <Button className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)]">
              <Plus className="size-4 mr-2" /> Add Event
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search events by title..."
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">Event Details</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Progress</th>
                <th className="px-5 py-3 font-medium">Sales Revenue</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myEvents.map((event) => (
                <tr key={event.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                  <td className="px-5 py-4 font-semibold text-white">{event.title}</td>
                  <td className="px-5 py-4 text-zinc-400">{event.date}</td>
                  <td className="px-5 py-4 text-zinc-400">
                    {event.sold} / {event.capacity} seats sold
                  </td>
                  <td className="px-5 py-4 text-zinc-300 font-semibold">{event.revenue}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-xs text-zinc-300 cursor-pointer">
                        <Edit3 className="size-3.5 mr-1" /> Edit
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
