import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { siteConfig } from "@/config/site"
import { fleetCategories } from "@/data/fleet"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { TripStarterForm } from "@/components/site/trip-starter-form"

const vehicles = fleetCategories.map(({ slug, name }) => ({ slug, name }))

function Hero() {
  const { image, headline, subheadline } = siteConfig.hero

  return (
    <section className="relative overflow-hidden bg-primary-deep text-primary-foreground">
      <div className="relative aspect-4/3 overflow-hidden mask-b-from-70% sm:aspect-9/4 xl:absolute xl:top-0 xl:left-[max(0px,50%-45rem)] xl:aspect-auto xl:h-[82%] xl:w-[80%] xl:max-w-[72rem] xl:mask-l-from-92% xl:mask-r-from-60%">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          quality={75}
          sizes="(min-width: 1024px) 90vw, 135vw"
          className="animate-settle object-cover object-[45%_65%] brightness-90 saturate-[0.8] xl:object-[45%_100%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary-deep/70 via-primary-deep/10 via-40% to-transparent" />
      </div>
      <Container className="relative grid gap-10 pt-2 pb-12 sm:pb-14 lg:grid-cols-[minmax(0,1fr)_24.5rem] lg:gap-14 xl:min-h-[min(44rem,100svh-7.5rem)] xl:py-10">
        <div className="flex flex-col items-start xl:justify-end">
          <h1 className="text-[2.4rem] leading-[1.02] sm:text-5xl xl:text-[clamp(2.9rem,4.1vw,3.4rem)]">
            {headline}
          </h1>
          <div className="mt-5 flex w-full flex-col gap-7 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
            <p className="max-w-lg text-base text-pretty text-primary-foreground/85 sm:text-lg">
              {subheadline}
            </p>
            <Button asChild size="lg" variant="light" className="shrink-0 sm:self-start xl:self-auto">
              <Link href="/fleet">
                See the buses
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="rounded-xl bg-card p-5 text-card-foreground sm:p-7 xl:self-center">
          <h2 className="text-2xl">Get a free quote</h2>
          <div className="mt-5">
            <TripStarterForm vehicles={vehicles} />
          </div>
        </div>
      </Container>
    </section>
  )
}

export { Hero }
