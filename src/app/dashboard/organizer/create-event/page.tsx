'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PlusCircle, Image as ImageIcon, Sparkles, MapPin, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getCategories, createEvent } from '@/lib/data'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import Image from 'next/image'

interface Category {
  id: string
  name: string
}

export default function OrganizerCreateEventPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  // Stateful inputs for live preview
  const [title, setTitle] = useState('')
  const [categoriesList, setCategoriesList] = useState<Category[]>([])
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('6:30 PM - 11:30 PM')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')
  const [capacity, setCapacity] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories()
        if (res && res.success) {
          const list = res.data || []
          setCategoriesList(list)
          if (list.length > 0) {
            setCategory(list[0].id)
          }
        }
      } catch (err) {
        console.error("Error fetching categories:", err)
      }
    }
    fetchCategories()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error("Please log in to publish events.")
      router.push('/login')
      return
    }

    if (!title.trim()) {
      toast.error("Event title is required.")
      return
    }
    if (!category) {
      toast.error("Category is required.")
      return
    }
    if (!date) {
      toast.error("Date is required.")
      return
    }
    if (!location.trim()) {
      toast.error("Location is required.")
      return
    }
    if (!capacity || Number(capacity) <= 0) {
      toast.error("Total capacity must be greater than 0.")
      return
    }

    setSubmitting(true)
    try {
      const eventDateISO = new Date(`${date}T18:30:00`).toISOString()

      const res = await createEvent({
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        eventDate: eventDateISO,
        price: Number(price) || 0,
        totalSeats: Number(capacity),
        image: image.trim() || undefined,
        categoryId: category,
        organizerId: user.id
      })

      if (res && res.success) {
        toast.success("Event published successfully!")
        router.push('/dashboard/organizer/events')
      } else {
        toast.error(res.message || "Failed to publish event.")
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred while publishing the event.")
    } finally {
      setSubmitting(false)
    }
  }

  const selectedCategoryObj = categoriesList.find(cat => cat.id === category)
  const categoryDisplayName = selectedCategoryObj ? selectedCategoryObj.name : 'Category'

  return (
    <div className="space-y-6 w-full">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Workspace Wizard</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Create New Event</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">Fill out the event details to host your next cosmic experience.</p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr] items-start w-full">
        {/* Left Column: Form Details */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6 space-y-6"
        >
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="size-5 text-primary" /> Event Details & Information
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 font-sans">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Event Title
                <input
                  type="text"
                  placeholder="e.g. Neon Nights Festival"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Category
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-[#090714] px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal cursor-pointer"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Date
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal cursor-pointer text-zinc-300"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Time
                <input
                  type="text"
                  placeholder="e.g. 6:30 PM - 11:30 PM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-650 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Location
                <input
                  type="text"
                  placeholder="e.g. Austin Center"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Ticket Price ($)
                <input
                  type="number"
                  placeholder="0 for free events"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Total Capacity (Seats)
                <input
                  type="number"
                  placeholder="e.g. 200"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-600 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Description
              <textarea
                placeholder="What is this event about?"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 p-4 w-full rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-zinc-600 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Banner Image URL
              <input
                type="text"
                placeholder="e.g. https://images.unsplash.com/photo-1540575467063-178a50c2df87"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-650 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
              />
            </label>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <Button 
                type="submit" 
                disabled={submitting}
                className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110 flex items-center gap-2"
              >
                {submitting ? (
                  <div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <PlusCircle className="size-4" />
                )}
                <span>Publish Event</span>
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Live Event Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="sticky top-28 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Live Preview</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          </div>

          <div className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden shadow-2xl flex flex-col justify-between h-[420px]">
            {/* Image Box Placeholder */}
            <div className="h-44 w-full bg-white/[0.02] flex items-center justify-center border-b border-white/5 relative select-none">
              {image ? (
                <Image 
                  src={image} 
                  alt="Preview" 
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover" 
                />
              ) : (
                <ImageIcon className="size-10 text-zinc-700 animate-pulse" />
              )}
              <div className="absolute top-4 left-4 z-10 rounded-full bg-black/40 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-primary border border-white/10">
                {categoryDisplayName}
              </div>
            </div>

            {/* Event Description Blocks */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white line-clamp-1">
                  {title || 'Untargeted Event Title'}
                </h3>
                <p className="text-xs text-zinc-400 font-sans line-clamp-2 leading-relaxed">
                  {description || 'Provide an event description inside the form editor to visualize the card text block.'}
                </p>
              </div>

              <div className="space-y-2 text-xs text-zinc-400 font-sans mt-4">
                <div className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-primary shrink-0" />
                  <span>{date || 'Select Date'} • {time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary shrink-0" />
                  <span className="line-clamp-1">{location || 'Enter Location'}</span>
                </div>
              </div>
            </div>

            {/* Footer Ticket Pricing Stub */}
            <div className="border-t border-white/5 p-4 bg-white/[0.01] flex items-center justify-between">
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-semibold font-sans">Price</p>
                <p className="text-base font-bold text-white mt-0.5">
                  {price && Number(price) > 0 ? `$${price}` : 'Free'}
                </p>
              </div>
              <Button disabled className="cursor-not-allowed bg-zinc-800 text-zinc-500 border border-zinc-750 text-xs font-semibold">
                Get Ticket
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
