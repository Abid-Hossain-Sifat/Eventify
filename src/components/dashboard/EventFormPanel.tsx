'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  PlusCircle,
  Save,
  Sparkles,
  Upload,
  Users,
  X,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { SafeEventImage } from '@/components/ui/SafeEventImage'
import { useAuth } from '@/context/AuthContext'
import { compressImage } from '@/lib/compressImage'
import {
  createEvent,
  getCategories,
  getEventById,
  updateEvent,
} from '@/lib/data'
import {
  combineDhakaDateTimeToISO,
  extractDhakaDateInput,
  extractDhakaTimeInput,
  formatEventDate,
  formatEventDateBadge,
  formatEventTime,
  formatPriceBDT,
} from '@/lib/format'
import type { Category, EventItem } from '@/lib/types'

interface EventFormPanelProps {
  mode: 'create' | 'edit'
  eventId?: string
}

interface FormErrors {
  title?: string
  categoryId?: string
  date?: string
  startTime?: string
  endTime?: string
  location?: string
  price?: string
  capacity?: string
  description?: string
}

export function EventFormPanel({ mode, eventId }: EventFormPanelProps) {
  const { user } = useAuth()
  const router = useRouter()

  const [loading, setLoading] = useState(mode === 'edit')
  const [submitting, setSubmitting] = useState(false)

  const [categories, setCategories] = useState<Category[]>([])
  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('0')
  const [capacity, setCapacity] = useState('')
  const [description, setDescription] = useState('')

  const [existingImageUrl, setExistingImageUrl] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [bannerPreview, setBannerPreview] = useState<string | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    let cancelled = false

    const init = async () => {
      try {
        if (mode === 'edit' && eventId) {
          const [catsRes, evRes] = await Promise.all([
            getCategories(),
            getEventById(eventId),
          ])
          if (cancelled) return

          if (catsRes?.success) {
            setCategories(catsRes.data || [])
          }

          if (evRes?.ok && evRes.data?.success && evRes.data?.data) {
            const ev: EventItem = evRes.data.data
            setTitle(ev.title || '')
            setCategoryId(ev.categoryId || '')
            if (ev.eventDate) {
              setDate(extractDhakaDateInput(ev.eventDate))
              setStartTime(extractDhakaTimeInput(ev.eventDate))
            }
            setEndTime(ev.endTime || '')
            setLocation(ev.location || '')
            setPrice(String(ev.price ?? 0))
            setCapacity(String(ev.totalSeats ?? ''))
            setDescription(ev.description || '')
            if (ev.image) {
              setExistingImageUrl(ev.image)
              setBannerPreview(ev.image)
            }
          } else {
            toast.error('Could not load event details.')
            router.replace('/dashboard/organizer/events')
          }
        } else {
          const catsRes = await getCategories()
          if (cancelled) return
          if (catsRes?.success) {
            const list: Category[] = catsRes.data || []
            setCategories(list)
            if (list.length > 0) {
              setCategoryId(list[0].id)
            }
          }
        }
      } catch (err) {
        console.error('Error loading event form:', err)
        toast.error('Failed to load form data.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void init()
    return () => {
      cancelled = true
    }
  }, [mode, eventId, router])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setSelectedFile(file)
    setBannerPreview(URL.createObjectURL(file))
  }

  const uploadImageToImgbb = async (file: File): Promise<string | null> => {
    const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY
    if (!imgbbKey) {
      toast.error('Image upload API key is missing.')
      return null
    }
    const formData = new FormData()
    formData.append('image', file)
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_IMGBB_API_URL}?key=${imgbbKey}`,
        { method: 'POST', body: formData }
      )
      const result = await response.json()
      if (!result?.success) {
        throw new Error(result?.error?.message || 'Image upload failed')
      }
      return result.data.url
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      toast.error(`Banner upload failed: ${msg}`)
      return null
    }
  }

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (!title.trim()) next.title = 'Event title is required.'
    if (!categoryId) next.categoryId = 'Please select a category.'
    if (!date) next.date = 'Event date is required.'
    if (!startTime) next.startTime = 'Start time is required.'
    if (startTime && endTime && endTime <= startTime) {
      next.endTime = 'End time must be after start time.'
    }
    if (!location.trim()) next.location = 'Venue location is required.'

    const numericPrice = Number(price)
    if (price === '' || Number.isNaN(numericPrice) || numericPrice < 0) {
      next.price = 'Price must be 0 (free) or a positive BDT amount.'
    }

    const numericCap = Number(capacity)
    if (!capacity || Number.isNaN(numericCap) || numericCap <= 0) {
      next.capacity = 'Capacity must be at least 1 seat.'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please log in to manage events.')
      router.push('/login')
      return
    }
    if (!validate()) return

    setSubmitting(true)
    try {
      let finalImageUrl: string | undefined = existingImageUrl || undefined

      if (selectedFile) {
        let fileToUpload = selectedFile
        try {
          fileToUpload = await compressImage(selectedFile)
        } catch {
          // Fall back to original file
        }
        const uploadedUrl = await uploadImageToImgbb(fileToUpload)
        if (!uploadedUrl) {
          setSubmitting(false)
          return
        }
        finalImageUrl = uploadedUrl
      }

      const eventDateISO = combineDhakaDateTimeToISO(date, startTime)

      if (mode === 'create') {
        const res = await createEvent({
          title: title.trim(),
          description: description.trim(),
          location: location.trim(),
          eventDate: eventDateISO,
          price: Number(price) || 0,
          totalSeats: Number(capacity),
          image: finalImageUrl,
          categoryId,
          organizerId: user.id,
        })

        if (res?.success) {
          toast.success('Event published successfully!')
          router.push('/dashboard/organizer/events')
        } else {
          toast.error(res?.message || 'Failed to create event.')
        }
      } else if (eventId) {
        const res = await updateEvent(eventId, {
          title: title.trim(),
          description: description.trim(),
          location: location.trim(),
          eventDate: eventDateISO,
          price: Number(price) || 0,
          totalSeats: Number(capacity),
          image: finalImageUrl,
          categoryId,
        })

        if (res?.success) {
          toast.success('Event updated successfully!')
          router.push('/dashboard/organizer/events')
        } else {
          toast.error(res?.message || 'Failed to update event.')
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.'
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-9 w-56 rounded-lg bg-[#E8E5DF]" />
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="h-[520px] rounded-[20px] border border-[#E8E5DF] bg-white" />
          <div className="h-[400px] rounded-[20px] border border-[#E8E5DF] bg-white" />
        </div>
      </div>
    )
  }

  const selectedCategoryName =
    categories.find((c) => c.id === categoryId)?.name || 'Category'
  const previewISO =
    date && startTime ? combineDhakaDateTimeToISO(date, startTime) : null
  const badgeParts = previewISO
    ? formatEventDateBadge(previewISO)
    : { month: 'DATE', day: '--' }
  const previewDateLabel = previewISO ? formatEventDate(previewISO) : 'Select date'
  const previewTimeLabel = previewISO
    ? formatEventTime(previewISO, endTime || null)
    : 'Select start time'
  const previewPrice = formatPriceBDT(price === '' ? 0 : Number(price))

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        {mode === 'edit' && (
          <Link
            href="/dashboard/organizer/events"
            aria-label="Back to manage events"
            className="mt-1 flex size-9 items-center justify-center rounded-xl border border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        )}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
            {mode === 'create' ? 'New Listing' : 'Edit Listing'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            {mode === 'create' ? 'Create Event' : 'Edit Event'}
          </h1>
          <p className="mt-1 text-sm text-[#5C596E]">
            {mode === 'create'
              ? 'Publish a new Dhaka event with real schedule details and BDT pricing.'
              : 'Update your event details, date, time, or capacity.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_0.65fr] items-start">
        {/* Form Card */}
        <div className="min-w-0 rounded-[20px] border border-[#E8E5DF] bg-white p-5 shadow-[0_2px_10px_rgba(20,18,31,0.03)] sm:p-6">
          <div className="mb-6 flex items-center gap-2 border-b border-[#E8E5DF] pb-4">
            <Sparkles className="size-5 text-[#6C3CE9]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#14121F]">
              Event Details
            </h2>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="event-title"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Event Title *
                </label>
                <input
                  id="event-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value)
                    if (errors.title) setErrors((p) => ({ ...p, title: undefined }))
                  }}
                  placeholder="e.g. Dhaka Indie Acoustic Night"
                  aria-invalid={Boolean(errors.title)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.title && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.title}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="event-category"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Category *
                </label>
                <select
                  id="event-category"
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(e.target.value)
                    if (errors.categoryId) setErrors((p) => ({ ...p, categoryId: undefined }))
                  }}
                  aria-invalid={Boolean(errors.categoryId)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                >
                  {categories.length === 0 && <option value="">Select category</option>}
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.categoryId && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.categoryId}</p>
                )}
              </div>
            </div>

            {/* Date, Start Time, End Time */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="event-date"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Event Date *
                </label>
                <input
                  id="event-date"
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value)
                    if (errors.date) setErrors((p) => ({ ...p, date: undefined }))
                  }}
                  aria-invalid={Boolean(errors.date)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.date && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.date}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="event-start-time"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Start Time *
                </label>
                <input
                  id="event-start-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => {
                    setStartTime(e.target.value)
                    if (errors.startTime) setErrors((p) => ({ ...p, startTime: undefined }))
                  }}
                  aria-invalid={Boolean(errors.startTime)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.startTime && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.startTime}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="event-end-time"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  End Time (Optional)
                </label>
                <input
                  id="event-end-time"
                  type="time"
                  value={endTime}
                  onChange={(e) => {
                    setEndTime(e.target.value)
                    if (errors.endTime) setErrors((p) => ({ ...p, endTime: undefined }))
                  }}
                  aria-invalid={Boolean(errors.endTime)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.endTime && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.endTime}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="event-location"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
              >
                Venue & Area in Dhaka *
              </label>
              <input
                id="event-location"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value)
                  if (errors.location) setErrors((p) => ({ ...p, location: undefined }))
                }}
                placeholder="e.g. Krishibid Institution (KIB), Farmgate, Dhaka"
                aria-invalid={Boolean(errors.location)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
              />
              {errors.location && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.location}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="event-price"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Ticket Price (BDT / ৳)
                </label>
                <input
                  id="event-price"
                  type="number"
                  min={0}
                  step="1"
                  value={price}
                  onChange={(e) => {
                    setPrice(e.target.value)
                    if (errors.price) setErrors((p) => ({ ...p, price: undefined }))
                  }}
                  placeholder="0 for free events"
                  aria-invalid={Boolean(errors.price)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.price ? (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.price}</p>
                ) : (
                  <p className="mt-1 text-[11px] text-[#5C596E]">
                    Enter 0 to list this event as Free.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="event-capacity"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Total Seat Capacity *
                </label>
                <input
                  id="event-capacity"
                  type="number"
                  min={1}
                  step="1"
                  value={capacity}
                  onChange={(e) => {
                    setCapacity(e.target.value)
                    if (errors.capacity) setErrors((p) => ({ ...p, capacity: undefined }))
                  }}
                  placeholder="e.g. 150"
                  aria-invalid={Boolean(errors.capacity)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.capacity && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.capacity}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="event-description"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
              >
                Description
              </label>
              <textarea
                id="event-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share what attendees can expect, schedule highlights, and entry guidelines..."
                className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] p-3.5 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
              />
            </div>

            {/* Banner Image Upload */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                Cover Banner Image
              </span>
              <div className="relative mt-1.5 rounded-2xl border border-dashed border-[#D6D2C9] bg-[#FAF9F7] p-4 transition-colors hover:border-[#6C3CE9]/50">
                {bannerPreview ? (
                  <div className="space-y-3">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F3F1EC]">
                      <SafeEventImage
                        src={bannerPreview}
                        alt="Event cover preview"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E8E5DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#14121F] hover:bg-[#F3F1EC]">
                        <Upload className="size-3.5 text-[#6C3CE9]" aria-hidden="true" />
                        Replace image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="sr-only"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFile(null)
                          setExistingImageUrl('')
                          setBannerPreview(null)
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <X className="size-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center py-8 text-center">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-white text-[#6C3CE9] shadow-2xs">
                      <Upload className="size-5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-sm font-semibold text-[#14121F]">
                      Click to upload cover image
                    </span>
                    <span className="mt-1 text-xs text-[#5C596E]">
                      Recommended 16:9 ratio (1200 × 675 px)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E8E5DF] pt-5">
              <Link href="/dashboard/organizer/events">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
              <Button
                type="submit"
                disabled={submitting || user?.isSuspended}
              >
                {mode === 'create' ? (
                  <>
                    <PlusCircle className="size-4" aria-hidden="true" />
                    {submitting
                      ? 'Publishing...'
                      : user?.isSuspended
                      ? 'Account Suspended'
                      : 'Publish Event'}
                  </>
                ) : (
                  <>
                    <Save className="size-4" aria-hidden="true" />
                    {submitting ? 'Saving...' : 'Save Changes'}
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Live Card Preview */}
        <aside className="min-w-0 space-y-3 lg:sticky lg:top-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5C596E]">
            Live Card Preview
          </p>

          <div className="w-full max-w-full min-w-0 box-border overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_12px_32px_-12px_rgba(20,18,31,0.1)]">
            <div className="relative aspect-[16/10] w-full max-w-full overflow-hidden bg-[#F3F1EC]">
              <SafeEventImage
                src={bannerPreview}
                alt={title || 'Event banner preview'}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                <span className="inline-flex min-w-0 max-w-[calc(100%-3.75rem)] items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#14121F] shadow-sm sm:px-3">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#6C3CE9]" aria-hidden="true" />
                  <span className="truncate">{selectedCategoryName}</span>
                </span>
                <div className="flex min-w-[44px] shrink-0 flex-col items-center rounded-xl bg-white/95 px-2 py-1 text-center shadow-sm sm:min-w-[46px] sm:px-2.5 sm:py-1.5">
                  <span className="text-[10px] font-bold tracking-wider text-[#C23B1E]">
                    {badgeParts.month}
                  </span>
                  <span className="font-display text-sm font-extrabold leading-none text-[#14121F] sm:text-base">
                    {badgeParts.day}
                  </span>
                </div>
              </div>
            </div>

            <div className="min-w-0 p-4 space-y-3 sm:p-5">
              <h3 className="font-display text-lg font-bold text-[#14121F] line-clamp-2 break-words">
                {title || 'Untitled Event'}
              </h3>

              <div className="min-w-0 space-y-1.5 text-xs text-[#5C596E]">
                <p className="flex min-w-0 items-center gap-2">
                  <CalendarDays className="size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                  <span className="min-w-0 break-words">{previewDateLabel}</span>
                </p>
                <p className="flex min-w-0 items-center gap-2">
                  <Clock3 className="size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                  <span className="min-w-0 break-words">{previewTimeLabel}</span>
                </p>
                <p className="flex min-w-0 items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                  <span className="min-w-0 flex-1 break-words">{location || 'Dhaka Venue'}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E5DF] pt-3">
                <span
                  className={`font-display text-lg font-extrabold ${
                    previewPrice === 'Free' ? 'text-emerald-700' : 'text-[#14121F]'
                  }`}
                >
                  {previewPrice}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-semibold text-[#5C596E]">
                  <Users className="size-3 shrink-0" aria-hidden="true" />
                  {capacity ? `${capacity} seats` : '0 seats'}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

