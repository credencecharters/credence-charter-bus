import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { getService, services } from "@/data/services"

const panelImage = getService("sports-team-travel")?.image

function ServicesPanel() {
  return (
    <section className="grid bg-primary text-primary-foreground lg:grid-cols-2">
      <div className="relative min-h-80 sm:min-h-[26rem]">
        {panelImage ? (
          <Image
            src={panelImage.src}
            alt={panelImage.alt}
            fill
            sizes="(min-width: 1024px) 100vw, 150vw"
            className="object-cover object-[97%_50%]"
          />
        ) : null}
      </div>
      <div className="px-4 py-14 sm:px-6 sm:py-16 lg:py-20 lg:pr-[max(2rem,calc(100%-34rem))] lg:pl-16">
        <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.015em] sm:text-5xl lg:text-6xl">
          What brings you together?
        </h2>
        <ul className="mt-8">
          {services.map((service) => (
            <li
              key={service.slug}
              className="border-b border-primary-foreground/25"
            >
              <Link
                href={`/services/${service.slug}`}
                className="group flex min-h-14 items-center justify-between gap-5 py-2 font-heading text-xl leading-tight sm:text-2xl"
              >
                {service.name}
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export { ServicesPanel }
