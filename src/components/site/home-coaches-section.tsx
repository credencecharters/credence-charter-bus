import Link from "next/link"

import { fleetCategories } from "@/data/fleet"
import { touringVehicles } from "@/data/touring"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { PhotoCard } from "@/components/site/photo-card"

const coaches = [
  ...fleetCategories
    .filter((category) => category.slug === "motor-coaches")
    .map((category) => ({
      href: `/fleet/${category.slug}`,
      title: category.name,
      meta: category.capacity,
      summary: category.short,
      image: {
        src: "/fleet/charter-bus-exterior.webp",
        alt: "White motor coach parked in front of palm trees",
      },
    })),
  ...touringVehicles
    .filter((vehicle) => vehicle.featured)
    .map((vehicle) => ({
      href: `/touring/${vehicle.slug}`,
      title: vehicle.name,
      meta: vehicle.capacity,
      summary: vehicle.short,
      image: vehicle.images[0],
    })),
]

function HomeCoachesSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          size="display"
          title="Coaches for groups and tours"
          lede="Seats for a day trip, or beds for a whole tour."
        />
        <div className="mt-12 grid gap-x-7 gap-y-11 md:grid-cols-3">
          {coaches.map((coach) => (
            <PhotoCard
              key={coach.href}
              {...coach}
              frameClassName="aspect-3/2"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          ))}
        </div>
        <Button asChild size="lg" className="mt-12">
          <Link href="/fleet">See All Vehicles</Link>
        </Button>
      </Container>
    </Section>
  )
}

export { HomeCoachesSection }
