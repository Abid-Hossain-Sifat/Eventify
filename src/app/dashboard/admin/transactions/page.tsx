'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Receipt, Download, Search, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AdminTransactionsPage() {
  const transactions = [
    { id: 'TXN-90210', user: 'Bruce Wayne', event: 'Future Forward Summit', amount: '$149.00', date: 'Sep 10, 2026', method: 'Stripe' },
    { id: 'TXN-76128', user: 'Peter Parker', event: 'Shape the Day', amount: '$32.00', date: 'Sep 09, 2026', method: 'PayPal' },
    { id: 'TXN-56291', user: 'Clark Kent', event: 'The Founders Table', amount: '$65.00', date: 'Sep 08, 2026', method: 'Google Pay' },
    { id: 'TXN-10928', user: 'Diana Prince', event: 'Neon Nights Festival', amount: '$170.00', date: 'Sep 08, 2026', method: 'Stripe' },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Transactions Audit</h1>
        <p className="mt-1.5 text-sm text-zinc-400 font-sans">Audit platform payment flows, ticketing logs, and automated payouts.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-3 gap-4 flex-wrap">
          <div className="flex items-center gap-2 max-w-md w-full">
            <Search className="size-4 text-zinc-500" />
            <input
              placeholder="Search by transaction ID, buyer, or event..."
              className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
            />
          </div>
          <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-xs text-zinc-300 cursor-pointer">
            <Download className="size-3.5 mr-1.5" /> Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm font-sans">
            <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
              <tr>
                <th className="px-5 py-3 font-medium">Txn ID</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Event Detail</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                  <td className="px-5 py-4 font-mono font-medium text-zinc-300">{txn.id}</td>
                  <td className="px-5 py-4 text-white font-semibold">{txn.user}</td>
                  <td className="px-5 py-4 text-zinc-400">{txn.event}</td>
                  <td className="px-5 py-4 text-white font-semibold">{txn.amount}</td>
                  <td className="px-5 py-4 text-zinc-500">{txn.date}</td>
                  <td className="px-5 py-4 text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 rounded-full px-2 py-0.5">
                      <CheckCircle className="size-3" /> Paid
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
