'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { getBookings, cancelBooking } from '@/lib/data'
import { toast } from 'react-toastify'
import { ConfirmModal } from '@/components/ui/ConfirmModal'

export default function UserHistoryPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    if (!user) return

    const fetchHistory = async () => {
      try {
        const res = await getBookings({ userId: user.id })
        if (res?.success) {
          setBookings(res.data || [])
        }
      } catch (err) {
        console.error("Error fetching booking history:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [user, refreshTrigger])

  const [modalOpen, setModalOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'warning' as 'danger' | 'warning' | 'info' })

  const requestConfirm = (title: string, message: string, onConfirm: () => void, type: 'danger' | 'warning' | 'info' = 'warning') => {
    setModalConfig({ title, message, type })
    setPendingAction(() => onConfirm)
    setModalOpen(true)
  }

  const handleCancelBooking = (id: string) => {
    requestConfirm(
      "Cancel Booking",
      "Are you sure you want to cancel this booking? This will restore seats to the event and mark the booking as CANCELLED.",
      async () => {
        try {
          const res = await cancelBooking(id)
          if (res?.success) {
            toast.success("Booking cancelled successfully.")
            setRefreshTrigger(prev => prev + 1)
          } else {
            toast.error(res?.message || "Failed to cancel booking.")
          }
        } catch (err: any) {
          toast.error(err?.message || "An error occurred while cancelling the booking.")
        }
      },
      "danger"
    )
  }

  // Filter bookings by search term (event title or booking ID)
  const filteredBookings = bookings.filter(b => {
    const term = searchTerm.toLowerCase()
    return (
      b.id.toLowerCase().includes(term) ||
      (b.event?.title || '').toLowerCase().includes(term)
    )
  })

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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          {filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 font-sans">
              No booking records found.
            </div>
          ) : (
            <table className="w-full min-w-[650px] text-left text-sm font-sans">
              <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
                <tr>
                  <th className="px-5 py-3 font-medium">Order ID</th>
                  <th className="px-5 py-3 font-medium">Event Name</th>
                  <th className="px-5 py-3 font-medium">Tickets</th>
                  <th className="px-5 py-3 font-medium">Total Price</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => {
                  const showCancel = booking.status === 'PENDING' || booking.status === 'CONFIRMED'
                  return (
                    <tr key={booking.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                      <td className="px-5 py-4 font-mono text-zinc-350">{booking.id.slice(0, 8).toUpperCase()}</td>
                      <td className="px-5 py-4 font-semibold text-white">{booking.event?.title || 'N/A'}</td>
                      <td className="px-5 py-4 text-zinc-400">{booking.quantity} {booking.quantity === 1 ? 'ticket' : 'tickets'}</td>
                      <td className="px-5 py-4 text-white font-semibold">${booking.total.toLocaleString()}</td>
                      <td className="px-5 py-4 text-zinc-500">
                        {new Date(booking.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2.5 py-0.5 ${
                          booking.status === 'CONFIRMED' || booking.status === 'COMPLETED'
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : booking.status === 'PENDING'
                            ? 'bg-amber-500/10 text-amber-400'
                            : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        {showCancel && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleCancelBooking(booking.id)}
                            className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer"
                          >
                            Cancel
                          </Button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      <ConfirmModal
        isOpen={modalOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onConfirm={() => {
          if (pendingAction) pendingAction()
          setModalOpen(false)
        }}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  )
}
