'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, CalendarDays, Check, Clock3, MapPin, Minus, Plus, ShieldCheck, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EventItem } from '@/lib/types'
import { getEventById, createBooking, getReviewsByEvent, createReview } from '@/lib/data'
import { useAuth } from '@/context/AuthContext'
import { toast } from 'react-toastify'
import RatingStars from '@/components/RatingStars'

export default function EventDetailsPage() {
  const params = useParams()
  const id = params?.id as string
  const { user } = useAuth()

  const [event, setEvent] = useState<EventItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [errorType, setErrorType] = useState<'NOT_FOUND' | 'SERVER_ERROR' | null>(null)
  const [retryTrigger, setRetryTrigger] = useState(0)
  const [imgLoaded, setImgLoaded] = useState(false)

  // Reviews states
  const [reviews, setReviews] = useState<any[]>([])
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [reviewsRefresh, setReviewsRefresh] = useState(0)
  const [localAlreadyReviewed, setLocalAlreadyReviewed] = useState(false)

  useEffect(() => {
    if (!id) return
    const fetchEventDetails = async () => {
      setLoading(true)
      setErrorType(null)
      try {
        const result = await getEventById(id)
        
        if (result.status === 404) {
          setErrorType('NOT_FOUND')
          setEvent(null)
          return
        }

        if (!result.ok) {
          setErrorType('SERVER_ERROR')
          setEvent(null)
          return
        }

        if (result.data && result.data.success && result.data.data) {
          setEvent(result.data.data)
        } else {
          setErrorType('NOT_FOUND')
          setEvent(null)
        }
      } catch (err) {
        console.error("Error loading event details:", err)
        setErrorType('SERVER_ERROR')
        setEvent(null)
      } finally {
        setLoading(false)
      }
    }
    fetchEventDetails()
  }, [id, retryTrigger])

  useEffect(() => {
    if (!id) return
    const fetchReviews = async () => {
      setReviewsLoading(true)
      try {
        const res = await getReviewsByEvent(id)
        if (res && res.success && res.data) {
          setReviews(res.data)
        }
      } catch (err) {
        console.error("Error loading reviews:", err)
      } finally {
        setReviewsLoading(false)
      }
    }
    fetchReviews()
  }, [id, reviewsRefresh])

  if (loading) {
    return (
      <main className="mx-auto max-w-[80%] py-8 lg:py-12 px-5 lg:px-8 flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-zinc-400 font-sans text-sm">Loading event details...</p>
        </div>
      </main>
    )
  }

  if (errorType === 'SERVER_ERROR') {
    return (
      <main className="mx-auto max-w-[80%] py-8 lg:py-12 px-5 lg:px-8 flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-2xl font-bold text-rose-400">Something went wrong</h2>
        <p className="mt-2 text-zinc-400 font-sans text-center max-w-md">Something went wrong. Please try again.</p>
        <button 
          onClick={() => setRetryTrigger(prev => prev + 1)} 
          className="mt-6 px-4 py-2 bg-primary text-white rounded-xl font-semibold hover:brightness-110 transition-all cursor-pointer"
        >
          Try Again
        </button>
      </main>
    )
  }

  if (errorType === 'NOT_FOUND' || !event) {
    return (
      <main className="mx-auto max-w-[80%] py-8 lg:py-12 px-5 lg:px-8 flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-2xl font-bold text-rose-400">Event Not Found</h2>
        <p className="mt-2 text-zinc-400 font-sans text-center max-w-md">Event not found.</p>
        <Link href="/events" className="mt-6 px-4 py-2 bg-primary text-white rounded-xl font-semibold hover:brightness-110 transition-all cursor-pointer">
          Back to Events
        </Link>
      </main>
    )
  }

  const dateObj = new Date(event.eventDate)
  
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(dateObj)

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(dateObj)

  const imageUrl = event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85"

  return (
    <main className="mx-auto max-w-[80%] py-8 lg:py-12 px-5 lg:px-8 text-white">
      <Link href="/events" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
        <ArrowLeft className="size-4" />
        Back to events
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_.7fr]">
        <div>
          <div className="relative aspect-[1.8] w-full overflow-hidden rounded-3xl bg-white/5">
            {!imgLoaded && (
              <div className="absolute inset-0 bg-white/5 animate-pulse z-10" />
            )}
            <Image 
              src={imageUrl} 
              alt={event.title} 
              fill
              unoptimized
              onLoad={() => setImgLoaded(true)}
              sizes="(max-width: 1024px) 100vw, 70vw"
              priority
              className={`object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`} 
            />
          </div>
          <div className="mt-8">
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              {event.category?.name || "Event"}
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{event.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground font-sans">{event.description || "No description provided."}</p>
            <div className="mt-8 grid gap-4 border-y border-border py-6 sm:grid-cols-3">
              <div className="flex gap-3">
                <CalendarDays className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Date</p>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{formattedDate}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Time</p>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{formattedTime}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Location</p>
                  <p className="mt-1 text-sm text-muted-foreground font-sans">{event.location}</p>
                </div>
              </div>
            </div>
            <h2 className="mt-10 text-2xl font-semibold">About this event</h2>
            <p className="mt-4 leading-7 text-muted-foreground font-sans">
              Come for the program, stay for the people. This experience is designed to leave you with fresh
              perspective, new connections, and a few stories you will be telling for a while.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
                {event.organizer?.name ? event.organizer.name[0].toUpperCase() : "E"}
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-sans">Organized by</p>
                <p className="font-semibold">{event.organizer?.name || "Organizer"}</p>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-16 border-t border-white/5 pt-10">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                Reviews 
                <span className="text-sm font-normal text-zinc-400 font-sans">
                  ({reviews.length})
                </span>
              </h2>

              <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
                {/* Left: Reviews List */}
                <div className="space-y-4">
                  {reviewsLoading ? (
                    <div className="flex items-center gap-2 py-4">
                      <div className="size-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      <p className="text-zinc-400 text-sm font-sans">Loading reviews...</p>
                    </div>
                  ) : reviews.length === 0 ? (
                    <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-8 text-center">
                      <p className="text-zinc-400 font-sans text-sm">No reviews yet — be the first!</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                      {reviews.map((rev) => {
                        const revDate = new Date(rev.createdAt)
                        const formattedRevDate = new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: '2-digit',
                          year: 'numeric',
                        }).format(revDate)

                        return (
                          <div 
                            key={rev.id} 
                            className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
                                  {rev.user?.name ? rev.user.name[0].toUpperCase() : 'U'}
                                </div>
                                <span className="font-semibold text-sm">{rev.user?.name || 'Anonymous User'}</span>
                              </div>
                              <span className="text-xs text-muted-foreground font-sans">{formattedRevDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <RatingStars rating={rev.rating} />
                            </div>
                            <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                              {rev.comment}
                            </p>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Right: Submit Form */}
                <div className="h-fit rounded-2xl border border-white/5 bg-white/[0.01] p-6 space-y-4">
                  <h3 className="text-lg font-semibold">Write a Review</h3>

                  {!user ? (
                    <div className="rounded-xl border border-dashed border-white/10 p-4 text-center">
                      <p className="text-xs text-muted-foreground font-sans mb-3">
                        You must be logged in to leave a review.
                      </p>
                      <Link 
                        href={`/login?redirect=/events/${id}`} 
                        className="inline-flex items-center justify-center h-9 rounded-xl bg-primary text-white text-xs font-semibold px-4 hover:brightness-110 transition-all cursor-pointer"
                      >
                        Log In
                      </Link>
                    </div>
                  ) : (reviews.some(r => r.userId === user.id) || localAlreadyReviewed) ? (
                    <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center">
                      <p className="text-xs text-emerald-400 font-sans">
                        You have already reviewed this event. Thank you for your feedback!
                      </p>
                    </div>
                  ) : (
                    <ReviewForm 
                      eventId={id} 
                      userId={user.id} 
                      onSuccess={(newReview) => {
                        setReviews(prev => [newReview, ...prev])
                      }} 
                      onAlreadyReviewed={() => {
                        setLocalAlreadyReviewed(true)
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <BookingCard event={event} onBookingSuccess={() => setRetryTrigger(prev => prev + 1)} />
      </div>
    </main>
  )
}

function BookingCard({ event, onBookingSuccess }: { event: EventItem; onBookingSuccess: () => void }) {
  const { user } = useAuth()
  const router = useRouter()
  const [bookingLoading, setBookingLoading] = useState(false)
  const [quantity, setQuantity] = useState(event.availableSeats > 0 ? 1 : 0)
  const isSoldOut = event.availableSeats === 0
  const maxSeats = Math.max(1, Math.min(event.availableSeats, 10))

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  const handleIncrease = () => {
    if (quantity < maxSeats) {
      setQuantity(prev => prev + 1)
    }
  }

  const handleBookNow = async () => {
    if (!user) {
      toast.error("Please log in to reserve tickets.")
      router.push(`/login?redirect=/events/${event.id}`)
      return
    }

    setBookingLoading(true)
    try {
      const res = await createBooking(user.id, event.id, quantity)
      if (res && res.success) {
        toast.success("Reservation successful!")
        onBookingSuccess()
      } else {
        toast.error(res.message || "Failed to make reservation.")
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred during reservation.")
    } finally {
      setBookingLoading(false)
    }
  }

  const totalPrice = (event.price * quantity).toFixed(2)

  return (
    <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5 lg:sticky lg:top-24">
      <div className="flex items-end justify-between text-white">
        <div>
          <p className="text-sm text-muted-foreground font-sans">
            {quantity > 1 ? `Total Price (${quantity} tickets)` : 'Tickets from'}
          </p>
          <p className="mt-1 text-3xl font-semibold">${totalPrice}</p>
        </div>
        <span className="flex items-center gap-1 text-sm font-medium text-primary font-sans">
          <Star className="size-4 fill-primary" />
          4.9
        </span>
      </div>
      <div className="my-6 flex items-center justify-between rounded-xl bg-muted p-3 text-white">
        <span className="text-sm font-medium">Tickets</span>
        <div className="flex items-center gap-3">
          <button 
            aria-label="Decrease tickets" 
            onClick={handleDecrease}
            disabled={quantity <= 1 || isSoldOut || bookingLoading || user?.isSuspended}
            className="flex size-8 items-center justify-center rounded-full bg-background cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Minus className="size-4" />
          </button>
          <span className="text-sm font-semibold">{quantity}</span>
          <button 
            aria-label="Increase tickets" 
            onClick={handleIncrease}
            disabled={quantity >= maxSeats || isSoldOut || bookingLoading || user?.isSuspended}
            className="flex size-8 items-center justify-center rounded-full bg-background cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>
      <Button 
        className="w-full cursor-pointer flex items-center justify-center gap-2" 
        size="lg" 
        disabled={isSoldOut || bookingLoading || user?.isSuspended}
        onClick={handleBookNow}
      >
        {bookingLoading ? (
          <div className="size-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : isSoldOut ? (
          "Sold Out"
        ) : user?.isSuspended ? (
          "Booking Disabled (Suspended)"
        ) : (
          "Reserve your spot"
        )}
      </Button>
      {user?.isSuspended && (
        <p className="mt-3 text-center text-xs text-amber-500 font-sans">
          Your account is suspended. You cannot reserve tickets at this time.
        </p>
      )}
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground font-sans">
        <ShieldCheck className="size-4" />
        Free cancellation up to 48 hours before
      </p>
      <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 text-sm text-muted-foreground font-sans">
        <span className="flex items-center gap-2">
          <Check className="size-4 text-primary" />
          Instant confirmation
        </span>
        <span className="flex items-center gap-2">
          <Check className="size-4 text-primary" />
          Digital ticket included
        </span>
      </div>
    </aside>
  )
}

function ReviewForm({ 
  eventId, 
  userId, 
  onSuccess,
  onAlreadyReviewed
}: { 
  eventId: string
  userId: string
  onSuccess: (newReview: any) => void
  onAlreadyReviewed: () => void
}) {
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState<number | null>(null)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!comment.trim()) {
      toast.error("Please provide a comment.")
      return
    }

    setSubmitting(true)
    try {
      const res = await createReview({
        rating,
        comment: comment.trim(),
        userId,
        eventId
      })

      if (res && res.success) {
        toast.success("Review submitted successfully!")
        onSuccess(res.data)
        setComment('')
        setRating(5)
      } else {
        toast.error(res.message || "Failed to submit review.")
        if (res.message && res.message.toLowerCase().includes("already reviewed")) {
          onAlreadyReviewed()
        }
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred while submitting your review.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-sans text-white">
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Rating
        </label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(null)}
              className="cursor-pointer transition-transform hover:scale-115 focus:outline-none"
            >
              <Star 
                className={`size-6 ${
                  star <= (hoverRating ?? rating) 
                    ? 'fill-amber-400 text-amber-400' 
                    : 'text-zinc-600'
                }`} 
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Comment
        </label>
        <textarea
          placeholder="Share your thoughts about this event..."
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="p-3 w-full rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder-zinc-650 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
        />
      </div>

      <Button 
        type="submit" 
        disabled={submitting} 
        className="w-full cursor-pointer flex items-center justify-center gap-2 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110"
      >
        {submitting ? (
          <div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          "Submit Review"
        )}
      </Button>
    </form>
  )
}

