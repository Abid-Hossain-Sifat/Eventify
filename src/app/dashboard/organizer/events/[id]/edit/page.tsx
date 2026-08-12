'use client'

import React, { useState, useEffect, use } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, MapPin, CalendarDays, Upload, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getCategories, getEventById, updateEvent } from '@/lib/data'
import { useAuth } from '@/context/AuthContext'
import { useRouter, useParams } from 'next/navigation'
import { toast } from 'react-toastify'
import Image from 'next/image'
import Link from 'next/link'
import { compressImage } from '@/lib/compressImage'

interface Category {
  id: string
  name: string
}

export default function OrganizerEditEventPage() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Stateful inputs
  const [title, setTitle] = useState('')
  const [categoriesList, setCategoriesList] = useState<Category[]>([])
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('6:30 PM - 11:30 PM')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')
  const [capacity, setCapacity] = useState('')
  const [description, setDescription] = useState('')
  const [existingImageUrl, setExistingImageUrl] = useState('')

  // Upload state
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [bannerPreview, setBannerPreview] = useState<string | null>(null)
  const [bannerPreviewLoaded, setBannerPreviewLoaded] = useState(false)
  const [livePreviewLoaded, setLivePreviewLoaded] = useState(false)

  useEffect(() => {
    if (!id) return

    const loadData = async () => {
      try {
        const [catsRes, eventRes] = await Promise.all([
          getCategories(),
          getEventById(id)
        ])

        if (catsRes && catsRes.success) {
          setCategoriesList(catsRes.data || [])
        }

        if (eventRes.ok && eventRes.data?.success && eventRes.data?.data) {
          const ev = eventRes.data.data
          setTitle(ev.title)
          setCategory(ev.categoryId)
          if (ev.eventDate) {
            setDate(ev.eventDate.split('T')[0])
          }
          setLocation(ev.location)
          setPrice(ev.price.toString())
          setCapacity(ev.totalSeats.toString())
          setDescription(ev.description || '')
          if (ev.image) {
            setExistingImageUrl(ev.image)
            setBannerPreview(ev.image)
          }
        } else {
          toast.error("Failed to load event details.")
          router.push('/dashboard/organizer/events')
        }
      } catch (err) {
        console.error("Error loading edit page data:", err)
        toast.error("An error occurred while loading data.")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id, router])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setBannerPreview(url)
      setBannerPreviewLoaded(false)
      setLivePreviewLoaded(false)
    }
  }

  const uploadImageToImgbb = async (file: File): Promise<string | null> => {
    const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY
    if (!imgbbKey) {
      toast.error("IMGBB API key is missing.")
      return null
    }

    const formData = new FormData()
    formData.append("image", file)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_IMGBB_API_URL}?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`, {
        method: "POST",
        body: formData,
      })

      const result = await response.json()
      if (!result.success) {
        throw new Error(result.error?.message || "Upload failed")
      }

      return result.data.url
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err)
      console.error("ImgBB upload error:", err)
      toast.error("Banner upload failed: " + errMsg)
      return null
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error("Please log in to update your event.")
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
      let imageUrl = existingImageUrl
      if (selectedFile) {
        let fileToUpload = selectedFile
        try {
          fileToUpload = await compressImage(selectedFile)
        } catch (compressErr) {
          console.error("Compression failed, uploading original:", compressErr)
        }
        const uploadedUrl = await uploadImageToImgbb(fileToUpload)
        if (!uploadedUrl) {
          setSubmitting(false)
          return
        }
        imageUrl = uploadedUrl
      }

      const eventDateISO = new Date(`${date}T18:30:00`).toISOString()

      const res = await updateEvent(id, {
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        eventDate: eventDateISO,
        price: Number(price) || 0,
        totalSeats: Number(capacity),
        image: imageUrl || undefined,
        categoryId: category,
      })

      if (res && res.success) {
        toast.success("Event updated successfully!")
        router.push('/dashboard/organizer/events')
      } else {
        toast.error(res.message || "Failed to update event.")
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred while updating the event.")
    } finally {
      setSubmitting(false)
    }
  }

  const selectedCategoryObj = categoriesList.find(cat => cat.id === category)
  const categoryDisplayName = selectedCategoryObj ? selectedCategoryObj.name : 'Category'

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-white/5 rounded" />
        <div className="h-4 w-64 bg-white/5 rounded" />
        <div className="h-64 bg-white/5 rounded-2xl border border-white/5" />
      </div>
    )
  }

  return (
    <div className="space-y-6 w-full">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/organizer/events" className="text-zinc-400 hover:text-white transition-colors">
          <ArrowLeft className="size-5" />
        </Link>
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Workspace Wizard</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Edit Event</h1>
          <p className="mt-2 text-sm text-zinc-400 font-sans">Modify your cosmic experience settings and publish updates.</p>
        </motion.div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr] items-start w-full">
        {/* Left Column: Form Details */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6 space-y-6"
        >
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="size-5 text-primary" /> Edit Event Information
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 font-sans">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Event Title
                <input
                  type="text"
                  required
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
                  required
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
                  required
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
                  required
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

            <div className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Banner Image
              <div className="relative border border-dashed border-white/10 rounded-xl p-6 text-center flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.01] transition-colors mt-1 select-none">
                {bannerPreview ? (
                  <div className="relative aspect-[2] w-full max-w-lg mx-auto rounded-lg overflow-hidden border border-white/10 group">
                    <img 
                      src={bannerPreview} 
                      alt="Banner Preview" 
                      className={`size-full object-cover transition-opacity duration-300 ${bannerPreviewLoaded ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => setBannerPreviewLoaded(true)}
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="text-white text-xs font-semibold flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-full border border-white/10">
                        <Upload className="size-3.5" /> Change Banner
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 flex flex-col items-center justify-center gap-2">
                    <Upload className="size-8 text-zinc-500" />
                    <span className="text-zinc-300 font-semibold mt-1">Upload Event Banner</span>
                    <span className="text-zinc-500 text-[10px]">Supports JPEG, PNG, WebP up to 10MB</span>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange} 
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <Button type="submit" disabled={submitting} className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110">
                {submitting ? "Updating Event..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Dynamic Ticket Preview */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-4 lg:sticky lg:top-6"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Live Ticket Preview</span>
          
          <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0c0a18] to-[#090714] overflow-hidden shadow-2xl">
            {/* Ticket Image */}
            <div className="relative aspect-[1.8] w-full bg-white/5 flex items-center justify-center overflow-hidden border-b border-white/5">
              {bannerPreview ? (
                <img 
                  src={bannerPreview} 
                  alt="Ticket Event Banner" 
                  className={`size-full object-cover transition-opacity duration-300 ${livePreviewLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setLivePreviewLoaded(true)}
                />
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-zinc-500">
                  <Sparkles className="size-6 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold">No Media Uploaded</span>
                </div>
              )}
              <div className="absolute top-3 right-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur px-2.5 py-0.5 text-[10px] font-bold text-primary">
                {categoryDisplayName}
              </div>
            </div>

            {/* Ticket Info */}
            <div className="p-5 space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white tracking-tight line-clamp-1">
                  {title || 'Untitled Cosmic Gathering'}
                </h3>
                <p className="text-xs text-zinc-400 font-sans line-clamp-2">
                  {description || 'Provide a details description in the editor to populate this preview.'}
                </p>
              </div>

              <div className="grid gap-2 text-xs text-zinc-400 font-sans">
                <div className="flex items-center gap-2">
                  <CalendarDays className="size-3.5 text-primary" />
                  <span>
                    {date ? new Date(date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }) : 'Date not set'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-primary" />
                  <span className="line-clamp-1">{location || 'Location not specified'}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-sans">Pass Price</span>
                  <span className="text-lg font-extrabold text-white">
                    {price && Number(price) > 0 ? `$${Number(price).toLocaleString()}` : 'FREE ENTRY'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-sans">Available Passes</span>
                  <span className="text-sm font-semibold text-zinc-300">
                    {capacity ? `${Number(capacity).toLocaleString()} seats` : 'No Cap'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
