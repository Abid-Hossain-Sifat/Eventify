'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import RatingStars from '@/components/RatingStars'
import { useAuth } from '@/context/AuthContext'
import { createReview } from '@/lib/data'
import { formatEventDate } from '@/lib/format'
import type { ReviewItem } from '@/lib/types'

interface EventReviewsClientProps {
  eventId: string
  initialReviews: ReviewItem[]
}

export default function EventReviewsClient({
  eventId,
  initialReviews,
}: EventReviewsClientProps) {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews)
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState<number | null>(null)
  const [comment, setComment] = useState('')
  const [commentError, setCommentError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [alreadyReviewedLocal, setAlreadyReviewedLocal] = useState(false)

  const hasUserReviewed =
    alreadyReviewedLocal ||
    (Boolean(user) && reviews.some((rev) => rev.userId === user?.id))

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    if (!comment.trim()) {
      setCommentError('Please share a brief comment about your experience.')
      return
    }
    setCommentError('')
    setSubmitting(true)

    try {
      const res = await createReview({
        rating,
        comment: comment.trim(),
        userId: user.id,
        eventId,
      })

      if (res && res.success && res.data) {
        toast.success('Review submitted! Thank you for sharing.')
        setReviews((prev) => [res.data as ReviewItem, ...prev])
        setComment('')
        setRating(5)
      } else {
        const msg = res?.message || 'Failed to submit review.'
        toast.error(msg)
        if (msg.toLowerCase().includes('already reviewed')) {
          setAlreadyReviewedLocal(true)
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred submitting your review.'
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="mt-14 border-t border-[#E8E5DF] pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#14121F]">
            Attendee Reviews
          </h2>
          <p className="mt-1 text-sm text-[#5C596E]">
            {reviews.length === 0
              ? 'No reviews yet — be the first to share feedback.'
              : `${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'} from attendees`}
          </p>
        </div>

        {averageRating !== null && reviews.length > 0 && (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E8E5DF] bg-white px-4 py-2 shadow-xs">
            <Star className="size-4.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="font-display text-lg font-extrabold text-[#14121F]">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-xs text-[#5C596E]">/ 5</span>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Reviews List */}
        <div className="min-w-0 space-y-4">
          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6D2C9] bg-white p-8 text-center">
              <p className="text-sm font-medium text-[#5C596E]">
                No attendee reviews yet for this event.
              </p>
            </div>
          ) : (
            reviews.map((rev) => (
              <article
                key={rev.id}
                className="min-w-0 rounded-2xl border border-[#E8E5DF] bg-white p-5 space-y-3 shadow-[0_2px_8px_rgba(20,18,31,0.02)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#6C3CE9]/10 text-xs font-bold text-[#6C3CE9]">
                      {rev.user?.name ? rev.user.name[0].toUpperCase() : 'U'}
                    </span>
                    <span className="truncate text-sm font-bold text-[#14121F]">
                      {rev.user?.name || 'Verified Attendee'}
                    </span>
                  </div>
                  <span className="shrink-0 text-xs text-[#5C596E]">
                    {formatEventDate(rev.createdAt)}
                  </span>
                </div>
                <RatingStars rating={rev.rating} />
                {rev.comment && (
                  <p className="break-words text-sm leading-relaxed text-[#5C596E]">
                    {rev.comment}
                  </p>
                )}
              </article>
            ))
          )}
        </div>

        {/* Review Submission Form */}
        <div className="h-fit min-w-0 rounded-2xl border border-[#E8E5DF] bg-white p-5 shadow-[0_2px_10px_rgba(20,18,31,0.03)] sm:p-6">
          <h3 className="font-display text-lg font-bold text-[#14121F]">
            Write a review
          </h3>

          {!user ? (
            <div className="mt-4 rounded-xl border border-dashed border-[#E8E5DF] bg-[#FAF9F7] p-5 text-center">
              <p className="text-xs text-[#5C596E] mb-3">
                Sign in to share your rating and experience with other attendees.
              </p>
              <Link href={`/login?redirect=/events/${eventId}`}>
                <Button size="sm">Log in to review</Button>
              </Link>
            </div>
          ) : hasUserReviewed ? (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
              <p className="text-xs font-medium text-emerald-800">
                You have already reviewed this event. Thank you for your feedback!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                  Your rating
                </span>
                <div
                  role="radiogroup"
                  aria-label="Event star rating"
                  className="mt-2 flex items-center gap-1.5"
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating ?? rating)
                    return (
                      <button
                        type="button"
                        key={star}
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="rounded-lg p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          aria-hidden="true"
                          className={`size-6 ${
                            active
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-[#E8E5DF] text-[#E8E5DF]'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Your review
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value)
                    if (commentError) setCommentError('')
                  }}
                  placeholder="How was the venue, sound, and organization?"
                  aria-invalid={Boolean(commentError)}
                  className="mt-1.5 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] p-3 text-sm text-[#14121F] placeholder:text-[#737084] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {commentError && (
                  <p className="mt-1 text-xs font-medium text-red-600">{commentError}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

