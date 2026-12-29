import Image from "next/image"

import { siteConfig } from "@/config/site"
import { fleetCategories } from "@/data/fleet"
import { Container } from "@/components/ui/container"
import { TripStarterForm } from "@/components/site/trip-starter-form"

const vehicles = fleetCategories.map(({ slug, name }) => ({ slug, name }))

function Hero() {
  const { image, headline, subheadline } = siteConfig.hero

  return (
    <section className="relative bg-primary text-primary-foreground">
      <Container className="grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-24">
        <div className="relative flex min-h-[30rem] flex-col justify-end py-10 sm:py-14 lg:static lg:min-h-[41rem]">
          <div className="absolute inset-y-0 -right-4 -left-4 overflow-hidden sm:-right-6 sm:-left-6 lg:right-[calc(max(2rem,50%-34rem)+25rem)] lg:left-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              quality={75}
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-primary-deep/95 via-primary-deep/75 to-transparent" />
          </div>
          <div className="relative">
            <h1 className="font-display text-5xl leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              {headline}
            </h1>
            <p className="mt-5 max-w-lg text-base sm:text-lg">{subheadline}</p>
          </div>
        </div>
        <div className="flex flex-col justify-center py-10 sm:py-14">
          <h2 className="font-heading text-3xl">Get a free quote</h2>
          <div className="mt-6">
            <TripStarterForm vehicles={vehicles} />
          </div>
        </div>
      </Container>
    </section>
  )
}

export { Hero }
