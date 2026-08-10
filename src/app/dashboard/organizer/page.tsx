'use client'

import React from 'react'
import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import {
  CalendarDays,
  Plus,
  Ticket,
  Percent,
  DollarSign,
  TrendingUp,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export default function OrganizerDashboardPage() {
  const stats = [
    { label: 'Created Events', value: '8', change: '2 active', icon: CalendarDays },
    { label: 'Tickets Sold', value: '1,280', change: '+18.4%', icon: Ticket },
    { label: 'Booking Rate', value: '85.3%', change: '+5.2%', icon: Percent },
    { label: 'Total Earnings', value: '$42,800', change: '+21.7%', icon: DollarSign },
  ]

  const myEvents = [
    { id: 'neon-nights', title: 'Neon Nights Festival', date: 'Nov 07, 2026', capacity: '1200', sold: '1072', revenue: '$91,120', status: 'Published' },
    { id: 'shape-the-day', title: 'Shape the Day', date: 'Oct 03, 2026', capacity: '150', sold: '74', revenue: '$2,368', status: 'Published' },
    { id: 'founders-table', title: 'The Founders Table', date: 'Sep 26, 2026', capacity: '80', sold: '62', revenue: '$4,030', status: 'Draft' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Creator Space</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Organizer Dashboard</h1>
          <p className="mt-2 text-sm text-zinc-400 font-sans">
            Create, publish, and manage all your host experiences.
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link href="/dashboard/organizer/create-event">
            <Button className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">
              <Plus className="size-4 mr-2" /> Create New Event
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              whileHover={{ y: -4, scale: 1.01 }}
              className="rounded-2xl border border-white/5 bg-[#090714] p-5 shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-400 font-sans">{stat.label}</span>
                <Icon className="size-5 text-primary" />
              </div>
              <p className="mt-4 text-3xl font-bold text-white tracking-tight">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold text-primary font-sans">
                {stat.change} <span className="font-normal text-zinc-500">from last month</span>
              </p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Events Table Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="border-b border-white/5 p-5">
          <h2 className="font-bold text-white text-lg">My Created Events</h2>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">Manage details, see sales, and modify statuses.</p>
        </div>

        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search my events..."
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">Event</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Tickets Sold</th>
                <th className="px-5 py-3 font-medium">Gross Revenue</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {myEvents.map((event) => (
                <tr
                  key={event.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors"
                >
                  <td className="px-5 py-4 font-semibold text-white">{event.title}</td>
                  <td className="px-5 py-4 text-zinc-400">{event.date}</td>
                  <td className="px-5 py-4 text-zinc-400">
                    {event.sold} / {event.capacity}
                  </td>
                  <td className="px-5 py-4 text-zinc-400 font-medium">{event.revenue}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        event.status === 'Published'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-zinc-500/10 text-zinc-400'
                      }`}
                    >
                      {event.status}
                    </span>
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
