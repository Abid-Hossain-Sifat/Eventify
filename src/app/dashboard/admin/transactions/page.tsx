'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Receipt, Download, Search, CheckCircle, Clock, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getBookings } from '@/lib/data'

export default function AdminTransactionsPage() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchTransactionsList = async () => {
      try {
        const res = await getBookings()
        if (res?.success) {
          setBookings(res.data || [])
        }
      } catch (err) {
        console.error("Admin load transactions error:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchTransactionsList()
  }, [])

  // Filter bookings by search term
  const filteredBookings = bookings.filter(b => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.user?.name || '').toLowerCase().includes(term) ||
      (b.user?.email || '').toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

  // Export CSV
  const handleExportCSV = () => {
    if (filteredBookings.length === 0) return

    const headers = ['Transaction ID', 'User Name', 'User Email', 'Event Title', 'Amount', 'Date', 'Status']
    const rows = filteredBookings.map(b => [
      b.id.toUpperCase(),
      b.user?.name || 'Guest',
      b.user?.email || 'N/A',
      b.event?.title || 'N/A',
      `$${b.total}`,
      new Date(b.createdAt).toLocaleDateString(),
      b.status
    ])

    const csvContent = 
      "data:text/csv;charset=utf-8," + 
      [headers.join(','), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(','))].join('\n')

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `eventify_transactions_${Date.now()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-white/5 rounded" />
          <div className="h-4 w-64 bg-white/5 rounded" />
        </div>
        <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
      </div>
    )
  }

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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
            />
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleExportCSV}
            className="border-white/10 hover:bg-white/5 text-xs text-zinc-300 cursor-pointer"
          >
            <Download className="size-3.5 mr-1.5" /> Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          {filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 font-sans">
              No transactions recorded.
            </div>
          ) : (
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
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                    <td className="px-5 py-4 font-mono font-medium text-zinc-350">{booking.id.slice(0, 8).toUpperCase()}</td>
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-semibold text-white">{booking.user?.name || 'Guest'}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{booking.user?.email || 'N/A'}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-zinc-400">{booking.event?.title || 'N/A'}</td>
                    <td className="px-5 py-4 text-white font-semibold">${booking.total.toLocaleString()}</td>
                    <td className="px-5 py-4 text-zinc-500">
                      {new Date(booking.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5 ${
                        booking.status === 'CONFIRMED' || booking.status === 'COMPLETED'
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : booking.status === 'PENDING'
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {booking.status === 'CONFIRMED' || booking.status === 'COMPLETED' ? (
                          <CheckCircle className="size-3 shrink-0" />
                        ) : booking.status === 'PENDING' ? (
                          <Clock className="size-3 shrink-0" />
                        ) : (
                          <XCircle className="size-3 shrink-0" />
                        )}
                        <span className="capitalize">{booking.status.toLowerCase()}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>
    </div>
  )
}
