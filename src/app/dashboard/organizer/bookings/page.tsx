'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Ticket, Search, Mail, Phone, CalendarDays } from 'lucide-react'

export default function OrganizerBookingsPage() {
  const bookings = [
    { id: 'BK-1082', event: 'Neon Nights Festival', customer: 'Bruce Wayne', email: 'bruce@gotham.com', tickets: '2 tickets', date: 'Sep 08, 2026', total: '$170.00' },
    { id: 'BK-5910', event: 'Shape the Day', customer: 'Peter Parker', email: 'spidey@dailybugle.com', tickets: '1 ticket', date: 'Sep 09, 2026', total: '$32.00' },
    { id: 'BK-3912', event: 'Neon Nights Festival', customer: 'Clark Kent', email: 'clark@dailyplanet.com', tickets: '1 ticket', date: 'Sep 07, 2026', total: '$85.00' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Tickets & Bookings</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Track purchase registrations, manage attendee checklists, and verify pass issuances.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search bookings by customer name, email, or booking ID..."
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">Booking ID</th>
                <th className="px-5 py-3 font-medium">Customer Details</th>
                <th className="px-5 py-3 font-medium">Event Name</th>
                <th className="px-5 py-3 font-medium">Tickets</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                  <td className="px-5 py-4 font-mono text-zinc-300">{booking.id}</td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-semibold text-white">{booking.customer}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{booking.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-zinc-400">{booking.event}</td>
                  <td className="px-5 py-4 text-zinc-400">{booking.tickets}</td>
                  <td className="px-5 py-4 text-white font-semibold">{booking.total}</td>
                  <td className="px-5 py-4 text-right text-zinc-500">{booking.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
