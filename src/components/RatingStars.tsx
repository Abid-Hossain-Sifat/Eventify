'use client'

import { Star } from 'lucide-react'

export default function RatingStars() {
  return (
    <span className="flex gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className="size-4 fill-current" />
      ))}
    </span>
  )
}
