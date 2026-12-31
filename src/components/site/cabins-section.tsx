import Image from "next/image"
import Link from "next/link"

import { fleetCategories } from "@/data/fleet"
import { touringVehicles } from "@/data/touring"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"

const cabins = [
  ...["motor-coaches", "limousines", "party-buses"]
    .flatMap((slug) => fleetCategories.filter((item) => item.slug === slug))
    .map((item) => ({
      href: `/fleet/${item.slug}`,
      name: item.name,
      capacity: item.capacity,
      image: item.images.interior,
    })),
  ...touringVehicles
    .filter((item) => item.slug === "star-coaches")
    .map((item) => ({
      href: `/touring/${item.slug}`,
      name: item.name,
      capacity: item.capacity,
      image: item.images[1],
    })),
]

function CabinsSection() {
  return (
    <Section className="pb-0 sm:pb-0 lg:pb-0">
      <Container className="flex flex-col gap-x-16 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading size="display" title="Step inside" />
        <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
          Most of a trip is spent in a seat, so look at the seats first. Pick a
          cabin to see the full vehicle.
        </p>
      </Container>
      <ul className="group/cabins mt-10 grid gap-1 sm:grid-cols-2 lg:mt-12 lg:flex lg:h-[38rem]">
        {cabins.map((cabin) => (
          <li
            key={cabin.href}
            className="relative aspect-4/3 overflow-hidden bg-primary-deep transition-[flex-grow] duration-700 ease-settle focus-within:grow-[2.6]! hover:grow-[2.6]! lg:aspect-auto lg:min-w-0 lg:flex-1 lg:first:grow-[2.6] lg:group-hover/cabins:first:grow"
          >
            <Image
              src={cabin.image.src}
              alt={cabin.image.alt}
              fill
              sizes="(min-width: 1024px) 65vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <Link
              href={cabin.href}
              className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-primary-deep/95 via-primary-deep/60 via-30% to-transparent to-65% p-5 text-primary-foreground focus-visible:-outline-offset-8 sm:p-7"
            >
              <h3 className="text-2xl leading-tight">{cabin.name}</h3>
              <p className="mt-1 text-primary-foreground/85">{cabin.capacity}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export { CabinsSection }
