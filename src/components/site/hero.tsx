import Link from "next/link"
import { Phone } from "lucide-react"

import { siteConfig } from "@/config/site"
import { fleetCategories } from "@/data/fleet"
import { topPhoto } from "@/lib/photos"
import { touringVehicleTypes } from "@/lib/touring-request"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { HeroSlideshow } from "@/components/site/hero-slideshow"
import { TripStarterForm } from "@/components/site/trip-starter-form"

/**
 * The coach in the first photo sits right of center, where the quote form is.
 * Its frame is wider than the screen so the coach shows left of the form.
 */
const slides = [
  {
    name: "Blue Ridge Mountains",
    src: "/hero/blue-ridge-coach.webp",
    alt: "White motor coach on a curved mountain bridge above fall trees",
    frame:
      "-left-[70%] w-[185%] sm:-left-[25%] sm:w-[130%] lg:left-auto lg:right-0 lg:w-[max(92rem,171vw-39.5rem)]",
    position: "50% 52%",
    sizes: "(min-width: 1024px) 125vw, (min-width: 640px) 130vw, 185vw",
  },
  {
    name: "Glacier National Park",
    src: "/hero/going-to-the-sun-road.webp",
    alt: "Two-lane road between a rock wall and a mountain valley",
    frame: "inset-x-0 lg:brightness-80",
    position: "40% 70%",
    sizes: "100vw",
  },
  {
    name: "Big Sur",
    src: "/hero/bixby-bridge.webp",
    alt: "Arched highway bridge above the California coast",
    frame: "inset-x-0 lg:brightness-80",
    position: "50% 60%",
    sizes: "100vw",
  },
].map(topPhoto)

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
    <HeroSlideshow slides={slides}>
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
