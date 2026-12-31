import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { touringQuoteLink } from "@/config/nav"
import { touringVehicles } from "@/data/touring"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { PhotoCard } from "@/components/site/photo-card"

const tourCoaches = touringVehicles.filter(({ featured }) => featured)

function HomeTouringSection() {
  return (
    <Section className="bg-secondary">
      <Container>
        <SectionHeading
          size="display"
          title="Touring with a band or crew?"
          lede="Sleeper coaches with bunks, lounges, and kitchens. Touring has its own vehicles and its own quote form."
        />
        <div className="mt-12 grid gap-x-7 gap-y-10 md:grid-cols-2">
          {tourCoaches.map((vehicle) => (
            <PhotoCard
              key={vehicle.slug}
              href={`/touring/${vehicle.slug}`}
              title={vehicle.name}
              meta={vehicle.capacity}
              summary={vehicle.short}
              image={vehicle.images[0]}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href={touringQuoteLink.href}>{touringQuoteLink.label}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/touring">
              See Touring Vehicles
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}

export { HomeTouringSection }
