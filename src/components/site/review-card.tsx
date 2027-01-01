import { Star } from "lucide-react"

import type { CustomerReview } from "@/data/reviews"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

const reviewDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

function RatingStars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-2"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const fill = Math.min(1, Math.max(0, rating - index)) * 100

          return (
            <span key={index} className="relative block size-5">
              <Star className="absolute inset-0 size-5 stroke-primary/45" />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill}%` }}
              >
                <Star className="size-5 fill-primary stroke-primary" />
              </span>
            </span>
          )
        })}
      </span>
      <span className="text-sm font-semibold text-primary">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <Card id={`review-${review.id}`} className="h-full">
      <CardContent className="flex h-full flex-col">
        <RatingStars rating={review.rating} />
        <blockquote className="mt-4 flex-1 text-lg">
          “{review.body}”
        </blockquote>
        <div className="mt-6">
          <cite className="font-semibold not-italic">{review.author}</cite>
          <p className="mt-0.5 text-base text-muted-foreground">
            {review.city}, {review.state} ·{" "}
            <time dateTime={review.date}>
              {reviewDateFormatter.format(new Date(`${review.date}T00:00:00Z`))}
            </time>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function ReviewGrid({
  reviews,
  columns = 2,
}: {
  reviews: CustomerReview[]
  columns?: 2 | 3
}) {
  return (
    <ul
      className={cn(
        "grid gap-6",
        columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
      )}
    >
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  )
}

export { RatingStars, ReviewCard, ReviewGrid }
