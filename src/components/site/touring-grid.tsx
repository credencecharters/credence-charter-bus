import { touringVehicles } from "@/data/touring"
import { PhotoCard, type PhotoCardHeading } from "@/components/site/photo-card"

function TouringGrid({ cardHeading }: { cardHeading?: PhotoCardHeading }) {
  return (
    <div className="mt-12 grid gap-x-7 gap-y-11 md:grid-cols-2">
      {touringVehicles.map((vehicle) => (
        <PhotoCard
          key={vehicle.slug}
          as={cardHeading}
          href={`/touring/${vehicle.slug}`}
          image={vehicle.images[0]}
          title={vehicle.name}
          meta={vehicle.capacity}
          summary={vehicle.short}
          frameClassName="aspect-3/2"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      ))}
    </div>
  )
}

export { TouringGrid }
