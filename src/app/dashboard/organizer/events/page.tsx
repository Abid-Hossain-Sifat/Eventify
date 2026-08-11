'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Edit3, Trash2, Plus, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { getEvents, getBookings, deleteEvent } from '@/lib/data'
import { EventItem } from '@/lib/types'
import { toast } from 'react-toastify'
import { ConfirmModal } from '@/components/ui/ConfirmModal'

export default function OrganizerEventsPage() {
  const { user } = useAuth()
  const [events, setEvents] = useState<EventItem[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    if (!user) return

    const fetchData = async () => {
      try {
        const [eventsRes, bookingsRes] = await Promise.all([
          getEvents({ organizerId: user.id }),
          getBookings()
        ])

        if (eventsRes?.success) {
          setEvents(eventsRes.data || [])
        }
        if (bookingsRes?.success) {
          const allBookings = bookingsRes.data || []
          const filtered = allBookings.filter(
            (b: any) => b.event?.organizerId === user.id
          )
          setBookings(filtered)
        }
      } catch (err) {
        console.error("Error loading events list:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user, refreshTrigger])

  const [modalOpen, setModalOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'warning' as 'danger' | 'warning' | 'info' })

  const requestConfirm = (title: string, message: string, onConfirm: () => void, type: 'danger' | 'warning' | 'info' = 'warning') => {
    setModalConfig({ title, message, type })
    setPendingAction(() => onConfirm)
    setModalOpen(true)
  }

  const handleDelete = (id: string) => {
    requestConfirm(
      "Delete Event",
      "Are you sure you want to delete this event? This action will soft-delete the event.",
      async () => {
        try {
          const res = await deleteEvent(id)
          if (res?.success) {
            toast.success("Event deleted successfully.")
            setRefreshTrigger(prev => prev + 1)
          } else {
            toast.error(res?.message || "Failed to delete event.")
          }
        } catch (err: any) {
          toast.error(err?.message || "An error occurred while deleting the event.")
        }
      },
      "danger"
    )
  }

  // Filter events by search term
  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-white/5 rounded" />
            <div className="h-4 w-64 bg-white/5 rounded" />
          </div>
          <div className="h-10 w-32 bg-white/5 rounded-xl" />
        </div>
        <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
      </div>
    )
  }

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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          {filteredEvents.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 font-sans">
              No events found. Click "Add Event" to create one!
            </div>
          ) : (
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
                {filteredEvents.map((event) => {
                  const eventBookings = bookings.filter(b => b.eventId === event.id && (b.status === 'CONFIRMED' || b.status === 'PENDING'))
                  const eventSold = eventBookings.reduce((acc, b) => acc + b.quantity, 0)
                  const eventRevenue = eventBookings.reduce((acc, b) => acc + b.total, 0)
                  
                  return (
                    <tr key={event.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                      <td className="px-5 py-4 font-semibold text-white">{event.title}</td>
                      <td className="px-5 py-4 text-zinc-400">
                        {new Date(event.eventDate).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-5 py-4 text-zinc-400">
                        {eventSold} / {event.totalSeats} seats sold
                      </td>
                      <td className="px-5 py-4 text-zinc-300 font-semibold">${eventRevenue.toLocaleString()}</td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex gap-2">
                          <Link href={`/dashboard/organizer/events/${event.id}/edit`}>
                            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-xs text-zinc-300 cursor-pointer">
                              <Edit3 className="size-3.5 mr-1" /> Edit
                            </Button>
                          </Link>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleDelete(event.id)}
                            className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer"
                          >
                            <Trash2 className="size-3.5 mr-1" /> Delete
                          </Button>
                        </div>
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
