import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Container } from "@/components/ui/container"
import { cn } from "@/lib/utils"

/**
 * `overlap` leaves room at the bottom for content that is pulled up over the
 * band with a negative margin.
 */
function PageHero({
  trail,
  note,
  title,
  lede,
  image,
  overlap,
  className,
  children,
}: {
  trail?: { label: string; href: string }[]
  note?: string
  title: string
  lede?: React.ReactNode
  image?: { src: string; alt: string; position?: string }
  overlap?: boolean
  className?: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative bg-primary-deep text-primary-foreground">
      {image && (
        <div className="relative aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-3/4">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 75vw, 100vw"
            style={{ objectPosition: image.position ?? "50% 60%" }}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary-deep to-transparent to-35% lg:bg-linear-to-r lg:via-primary-deep/75 lg:via-30% lg:to-70%" />
        </div>
      )}
      <Container className={cn("relative", className)}>
        <div
          className={cn(
            "flex flex-col items-start justify-center py-10 sm:py-12 lg:py-14",
            image && "pt-4 sm:pt-6 lg:min-h-[28vw] lg:w-1/2 lg:pr-6",
            overlap && "pb-24 sm:pb-24 lg:pb-28"
          )}
        >
          {trail && (
            <nav aria-label="Breadcrumb" className="mb-3">
              <ol className="flex flex-wrap items-center gap-x-2.5 font-medium text-primary-foreground/80">
                <li aria-hidden="true">
                  <ArrowLeft className="size-4.5" />
                </li>
                {trail.map(({ label, href }, index) => (
                  <li key={href} className="flex items-center gap-x-2.5">
                    {index > 0 && <span aria-hidden="true">/</span>}
                    <Link
                      href={href}
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-primary-foreground hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="text-[2rem] leading-[1.06] sm:text-[2.6rem] xl:text-[3rem]">
            {title}
          </h1>
          {note && (
            <p className="mt-3 text-lg font-semibold text-accent">{note}</p>
          )}
          {lede && (
            <p className="mt-4 max-w-3xl text-base text-pretty text-primary-foreground/85 sm:text-lg">
              {lede}
            </p>
          )}
          {children && <div className="mt-7 w-full">{children}</div>}
        </div>
      </Container>
    </section>
  )
}

export { PageHero }
