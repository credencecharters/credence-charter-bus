"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Container } from "@/components/ui/container"

const FIRST_PHOTO = "sports-team-travel"

function ServicesPanel({
  services,
}: {
  services: {
    slug: string
    name: string
    image: { src: string; alt: string; position?: string }
  }[]
}) {
  const [active, setActive] = React.useState(FIRST_PHOTO)

  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.55fr_1fr] lg:items-center lg:gap-16 lg:py-24">
        <div className="relative aspect-3/2 overflow-hidden rounded-xl bg-primary-deep">
          {services.map(({ slug, image }) => (
            <Image
              key={slug}
              src={image.src}
              alt={image.alt}
              aria-hidden={slug !== active}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              style={{ objectPosition: image.position }}
              className={cn(
                "object-cover transition-opacity duration-500",
                slug !== FIRST_PHOTO && "max-lg:hidden",
                slug !== active && "opacity-0"
              )}
            />
          ))}
        </div>
        <div>
          <h2 className="text-[2rem] leading-[1.08] sm:text-[2.6rem] lg:text-[3rem]">
            What brings you together?
          </h2>
          <p className="mt-4 text-base text-primary-foreground/85 sm:text-lg">
            Group transportation by charter bus: company shuttles, airport
            pickups, weddings, sports teams, and school field trips.
          </p>
          <ul className="mt-7">
            {services.map(({ slug, name }) => (
              <li
                key={slug}
                className="border-b border-primary-foreground/25"
              >
                <Link
                  href={`/services/${slug}`}
                  onPointerEnter={(event) =>
                    event.pointerType === "mouse" && setActive(slug)
                  }
                  onFocus={() => setActive(slug)}
                  className="group flex min-h-14 items-center justify-between gap-5 py-2 font-heading text-lg leading-tight sm:text-xl"
                >
                  <span className="transition-transform duration-300 ease-settle group-hover:translate-x-2">
                    {name}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 -translate-x-2 text-accent transition-transform duration-300 ease-settle group-hover:translate-x-0"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

export { ServicesPanel }
