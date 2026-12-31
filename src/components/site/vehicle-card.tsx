import Image from "next/image"
import Link from "next/link"

import type { FleetCategory, FleetImage } from "@/data/fleet"
import type { TouringVehicle } from "@/data/touring"
import { touringQuoteLink } from "@/config/nav"
import { Button } from "@/components/ui/button"
import { AmenityTags } from "@/components/site/amenity-tags"
import { VehicleQuoteLink } from "@/components/site/vehicle-quote-link"

function VehicleCard({
  href,
  image,
  name,
  capacity,
  summary,
  tagGroups,
  eager,
  children,
}: {
  href: string
  image: FleetImage
  name: string
  capacity: string
  summary: string
  tagGroups: { label: string; tags: string[] }[]
  eager?: boolean
  children: React.ReactNode
}) {
  return (
    <article className="group/vehicle flex w-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border transition-shadow duration-200 hover:ring-primary/50">
      <Link
        href={href}
        tabIndex={-1}
        className="relative block aspect-3/2 overflow-hidden bg-muted"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 768px) 50vw, 100vw"
          style={{ objectPosition: image.position }}
          className="object-cover transition-transform duration-700 ease-settle group-hover/vehicle:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-2xl">
            <Link
              href={href}
              className="decoration-2 underline-offset-4 hover:underline"
            >
              {name}
            </Link>
          </h2>
          <p className="font-semibold text-primary">{capacity}</p>
        </div>
        <p className="mt-2 text-muted-foreground">{summary}</p>
        <dl className="mt-5 mb-7 grid gap-4">
          {tagGroups.map((group) => (
            <div key={group.label}>
              <dt className="text-sm text-muted-foreground">{group.label}</dt>
              <dd className="mt-2">
                <AmenityTags tags={group.tags} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2">
          {children}
          <Link
            href={href}
            aria-label={`See details of ${name}`}
            className="flex min-h-11 items-center font-semibold text-primary underline underline-offset-4 hover:text-accent-deep"
          >
            See details
          </Link>
        </div>
      </div>
    </article>
  )
}

function FleetVehicleCard({
  category,
  eager,
}: {
  category: FleetCategory
  eager?: boolean
}) {
  return (
    <VehicleCard
      href={`/fleet/${category.slug}`}
      image={category.images.exterior}
      name={category.name}
      capacity={category.capacity}
      summary={category.short}
      tagGroups={[{ label: "Common amenities", tags: category.features }]}
      eager={eager}
    >
      <VehicleQuoteLink slug={category.slug} name={category.name} />
    </VehicleCard>
  )
}

function TouringVehicleCard({
  vehicle,
  eager,
}: {
  vehicle: TouringVehicle
  eager?: boolean
}) {
  const href = `/touring/${vehicle.slug}`
  return (
    <VehicleCard
      href={href}
      image={vehicle.images[0]}
      name={vehicle.name}
      capacity={vehicle.capacity}
      summary={vehicle.short}
      tagGroups={vehicle.highlights}
      eager={eager}
    >
      <Button asChild>
        <Link
          href={`${href}#${touringQuoteLink.id}`}
          aria-label={`Get a quote for ${vehicle.name}`}
        >
          Get a Quote
        </Link>
      </Button>
    </VehicleCard>
  )
}

export { FleetVehicleCard, TouringVehicleCard }
