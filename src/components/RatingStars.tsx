'use client'

import { Star } from 'lucide-react'

interface RatingStarsProps {
  rating?: number
}

export default function RatingStars({ rating = 5 }: RatingStarsProps) {
  return (
    <span className="flex gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star 
          key={star} 
          className={`size-4 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-600'}`} 
        />
      ))}
    </span>
  )
}
