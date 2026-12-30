import type { FleetCategory } from "@/data/fleet"
import { PhotoCard, type PhotoCardHeading } from "@/components/site/photo-card"

function FleetGrid({
  categories,
  cardHeading,
}: {
  categories: FleetCategory[]
  cardHeading?: PhotoCardHeading
}) {
  return (
    <div className="mt-12 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <PhotoCard
          key={category.slug}
          as={cardHeading}
          href={`/fleet/${category.slug}`}
          image={category.images.exterior}
          title={category.name}
          meta={category.capacity}
          summary={category.short}
        />
      ))}
    </div>
  )
}

export { FleetGrid }
