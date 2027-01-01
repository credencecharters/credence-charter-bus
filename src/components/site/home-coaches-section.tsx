import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { fleetCategories } from "@/data/fleet"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { AmenityTags } from "@/components/site/amenity-tags"
import { VehicleQuoteLink } from "@/components/site/vehicle-quote-link"

const motorCoaches = fleetCategories.filter(
  ({ slug }) => slug === "motor-coaches"
)

function HomeCoachesSection() {
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
          <SectionHeading
            size="display"
            title="Charter bus rental for groups"
            lede="Start with a 56-passenger motor coach, or see every charter bus, mini bus, and sprinter van we offer."
          />
          <Button asChild size="lg" className="shrink-0">
            <Link href="/fleet">
              See All Vehicles
              <ArrowRight />
            </Link>
          </Button>
        </div>
        {motorCoaches.map((category) => (
          <article
            key={category.slug}
            className="mt-12 grid overflow-hidden rounded-xl bg-card ring-1 ring-border lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
          >
            <div className="relative aspect-3/2 bg-muted lg:aspect-auto">
              <Image
                src={category.images.exterior.src}
                alt={category.images.exterior.alt}
                fill
                sizes="(min-width: 1024px) 64vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h3 className="text-2xl sm:text-3xl">{category.name}</h3>
              <p className="mt-1.5 text-lg font-semibold text-primary">
                {category.capacity}
              </p>
              <p className="mt-4 text-muted-foreground">{category.short}</p>
              <div className="mt-6">
                <AmenityTags tags={category.features} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                <VehicleQuoteLink slug={category.slug} name={category.name} />
                <Link
                  href={`/fleet/${category.slug}`}
                  aria-label={`See details of ${category.name}`}
                  className="flex min-h-11 items-center font-semibold text-primary underline underline-offset-4 hover:text-accent-deep"
                >
                  See details
                </Link>
              </div>
            </div>
          </article>
        ))}
      </Container>
    </Section>
  )
}

export { HomeCoachesSection }
