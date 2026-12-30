import Image from "next/image"

import { siteConfig } from "@/config/site"
import { fleetCategories } from "@/data/fleet"
import { Container } from "@/components/ui/container"
import { TripStarterForm } from "@/components/site/trip-starter-form"

const vehicles = fleetCategories.map(({ slug, name }) => ({ slug, name }))

function Hero() {
  const { image, headline, subheadline } = siteConfig.hero

  return (
    <section className="grid bg-primary text-primary-foreground lg:grid-cols-[minmax(0,1fr)_clamp(27rem,40%,34rem)]">
      <div className="relative col-start-1 row-start-1 overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          quality={75}
          sizes="(min-width: 1024px) 68vw, 100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-primary-deep/95 via-primary-deep/75 to-transparent" />
      </div>
      <Container className="relative col-start-1 row-start-1 flex min-h-[30rem] flex-col justify-end py-10 sm:py-14 lg:col-end-3 lg:min-h-[min(41rem,100svh-7.5rem)]">
        <div className="lg:max-w-1/2">
          <h1 className="text-4xl leading-[1.04] sm:text-5xl xl:text-[3.3rem]">
            {headline}
          </h1>
          <p className="mt-5 max-w-lg text-base sm:text-lg">{subheadline}</p>
        </div>
      </Container>
      <div className="relative flex flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14 lg:col-start-2 lg:row-start-1 lg:px-10 lg:py-8">
        <div className="w-full lg:max-w-96">
          <h2 className="text-2xl">Get a free quote</h2>
          <div className="mt-6">
            <TripStarterForm vehicles={vehicles} />
          </div>
        </div>
      </div>
    </section>
  )
}

export { Hero }
