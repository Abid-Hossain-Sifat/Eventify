'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { History, Receipt, ArrowUpRight, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function UserHistoryPage() {
  const history = [
    { id: 'ORD-99120', title: 'Creative Campfire', date: 'Dec 05, 2025', price: '$40.00', tickets: '1 ticket', status: 'Attended' },
    { id: 'ORD-77128', title: 'UX Design Masterclass', date: 'Nov 12, 2025', price: '$65.00', tickets: '1 ticket', status: 'Attended' },
    { id: 'ORD-55019', title: 'Future Forward Summit', date: 'Oct 18, 2025', price: '$149.00', tickets: '1 ticket', status: 'Cancelled' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Booking History</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Access receipts, review past tickets, and download order invoices.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search booking history by order ID or event title..."
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">Order ID</th>
                <th className="px-5 py-3 font-medium">Event Name</th>
                <th className="px-5 py-3 font-medium">Tickets</th>
                <th className="px-5 py-3 font-medium">Total Price</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((order) => (
                <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                  <td className="px-5 py-4 font-mono text-zinc-300">{order.id}</td>
                  <td className="px-5 py-4 font-semibold text-white">{order.title}</td>
                  <td className="px-5 py-4 text-zinc-400">{order.tickets}</td>
                  <td className="px-5 py-4 text-white font-semibold">{order.price}</td>
                  <td className="px-5 py-4 text-zinc-500">{order.date}</td>
                  <td className="px-5 py-4 text-right">
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2.5 py-0.5 ${
                      order.status === 'Attended' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {order.status}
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
