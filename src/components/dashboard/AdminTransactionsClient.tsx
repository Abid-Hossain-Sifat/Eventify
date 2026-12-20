'use client'

import React, { useEffect, useState } from 'react'
import { CheckCircle2, Clock, Download, Search, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getAllBookings } from '@/lib/data'
import { formatEventDate, formatPriceBDT } from '@/lib/format'
import type { BookingItem } from '@/lib/types'

export default function AdminTransactionsClient() {
  const [bookings, setBookings] = useState<BookingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAllBookings()
        if (res?.success) {
          setBookings(res.data || [])
        }
      } catch (err) {
        console.error('Admin load transactions error:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])

  const filteredBookings = bookings.filter((b) => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.user?.name || '').toLowerCase().includes(term) ||
      (b.user?.email || '').toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

  const handleExportCSV = () => {
    if (filteredBookings.length === 0) return

    const headers = [
      'Transaction ID',
      'User Name',
      'User Email',
      'Event Title',
      'Amount (BDT)',
      'Date',
      'Status',
    ]
    const rows = filteredBookings.map((b) => [
      b.id.toUpperCase(),
      b.user?.name || 'Guest',
      b.user?.email || 'N/A',
      b.event?.title || 'N/A',
      formatPriceBDT(b.total),
      formatEventDate(b.createdAt),
      b.status,
    ])

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [
        headers.join(','),
        ...rows.map((row) =>
          row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(',')
        ),
      ].join('\n')

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `eventify_transactions_${Date.now()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-9 w-56 rounded-lg bg-[#E8E5DF]" />
        <div className="h-72 rounded-[20px] border border-[#E8E5DF] bg-white" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          Transactions Audit
        </h1>
        <p className="mt-1 text-sm text-[#5C596E]">
          Review booking payments in BDT and export CSV reports.
        </p>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E5DF] px-5 py-3.5">
          <div className="flex flex-1 min-w-[240px] items-center gap-2.5">
            <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
            <label htmlFor="admin-tx-search" className="sr-only">
              Search transactions
            </label>
            <input
              id="admin-tx-search"
              type="search"
              placeholder="Search by transaction ID, buyer, or event..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={filteredBookings.length === 0}
            onClick={handleExportCSV}
          >
            <Download className="size-3.5" aria-hidden="true" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#5C596E]">
              No transactions recorded.
            </div>
          ) : (
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                <tr>
                  <th className="px-5 py-3.5">Txn ID</th>
                  <th className="px-5 py-3.5">Buyer</th>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DF]">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#5C596E]">
                      {b.id.slice(0, 8).toUpperCase()}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#14121F]">
                        {b.user?.name || 'Guest'}
                      </p>
                      <p className="text-xs text-[#5C596E]">{b.user?.email || 'N/A'}</p>
                    </td>
                    <td className="px-5 py-4 text-[#5C596E]">
                      {b.event?.title || 'Event'}
                    </td>
                    <td className="px-5 py-4 font-bold text-[#14121F]">
                      {formatPriceBDT(b.total)}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#5C596E]">
                      {formatEventDate(b.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          b.status === 'CONFIRMED' || b.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : b.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {b.status === 'CONFIRMED' || b.status === 'COMPLETED' ? (
                          <CheckCircle2 className="size-3" aria-hidden="true" />
                        ) : b.status === 'PENDING' ? (
                          <Clock className="size-3" aria-hidden="true" />
                        ) : (
                          <XCircle className="size-3" aria-hidden="true" />
                        )}
                        <span className="capitalize">{b.status.toLowerCase()}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

