import Link from "next/link"
import { Phone } from "lucide-react"

import { siteConfig } from "@/config/site"
import { fleetCategories } from "@/data/fleet"
import { touringVehicleTypes } from "@/lib/touring-request"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { HeroSlideshow } from "@/components/site/hero-slideshow"
import { TripStarterForm } from "@/components/site/trip-starter-form"

const vehicles = fleetCategories.map(({ slug, name }) => ({
  value: slug,
  label: name,
}))
const touringVehicles = touringVehicleTypes.map((type) => ({
  value: type,
  label: type,
}))

function Hero() {
  const { headline, subheadline } = siteConfig.hero

  return (
    <HeroSlideshow>
      <Container className="relative grid gap-10 pt-4 pb-12 sm:pb-14 lg:min-h-[min(50vw,100svh-7.5rem)] lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-center lg:gap-14 lg:py-7">
        <div className="flex flex-col items-start">
          <h1 className="text-[min(2rem,10.5vw)] leading-[1.06] text-balance sm:text-[2.6rem] lg:text-[min(3.6vw,3rem)]">
            {headline}
          </h1>
          <p className="mt-4 max-w-[33rem] text-base text-pretty text-primary-foreground/90 sm:text-lg lg:max-xl:text-base lg:max-nav:max-w-[22rem] nav:max-xl:max-w-[29rem]">
            {subheadline}
          </p>
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
            <Button asChild size="lg" variant="light">
              <Link href="/quote">Get a Free Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <a href={`tel:${siteConfig.phone.tel}`}>
                <Phone />
                Call Now — {siteConfig.phone.display}
              </a>
            </Button>
          </div>
        </div>
        <div className="rounded-xl bg-card p-5 text-card-foreground sm:p-7 lg:p-6">
          <h2 className="text-2xl">Get a free quote</h2>
          <TripStarterForm
            vehicles={vehicles}
            touringVehicles={touringVehicles}
          />
        </div>
      </Container>
    </HeroSlideshow>
  )
}

export { Hero }
