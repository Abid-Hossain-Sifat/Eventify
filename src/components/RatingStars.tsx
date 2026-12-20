import { Star } from 'lucide-react'

interface RatingStarsProps {
  rating?: number
}

export default function RatingStars({ rating = 5 }: RatingStarsProps) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={`size-4 ${
            star <= rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-[#E8E5DF] text-[#E8E5DF]'
          }`}
        />
      ))}
    </span>
  )
}
