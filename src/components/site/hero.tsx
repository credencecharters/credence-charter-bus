import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { siteConfig } from "@/config/site"
import { fleetCategories } from "@/data/fleet"
import { touringVehicleTypes } from "@/lib/touring-request"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { HeroScenes } from "@/components/site/hero-scenes"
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
    <HeroScenes>
      <Container className="relative z-3 grid gap-10 pt-8 pb-12 sm:pb-14 lg:min-h-[min(50vw,100svh-7.5rem)] lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:gap-14 lg:py-7">
        <div className="flex flex-col items-start">
          <h1 className="text-[2.4rem] leading-[1.02] sm:text-5xl lg:text-[clamp(2.4rem,3.7vw,3.3rem)]">
            {headline}
          </h1>
          <p className="mt-4 max-w-xl text-base text-pretty text-primary-foreground/90 sm:text-lg">
            {subheadline}
          </p>
          <Button asChild size="lg" variant="light" className="mt-6">
            <Link href="/fleet">
              See the buses
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="rounded-xl bg-card p-5 text-card-foreground sm:p-7 lg:self-center">
          <h2 className="text-2xl">Get a free quote</h2>
          <TripStarterForm
            vehicles={vehicles}
            touringVehicles={touringVehicles}
          />
        </div>
      </Container>
    </HeroScenes>
  )
}

export { Hero }
