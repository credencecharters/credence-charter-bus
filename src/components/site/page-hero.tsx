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
    <section className="overflow-hidden bg-primary-deep text-primary-foreground">
      <Container
        className={cn("grid", image && "lg:grid-cols-2 lg:gap-12", className)}
      >
        <div
          className={cn(
            "flex flex-col items-start justify-center py-10 sm:py-12 lg:py-14",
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
        {image && (
          <div className="relative -order-1 -mx-4 before:block before:aspect-video sm:-mx-6 lg:order-none lg:-mr-[calc(max(0px,(100vw-77rem)/2)+2rem)] lg:ml-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              style={{ objectPosition: image.position ?? "50% 60%" }}
              className="object-cover"
            />
          </div>
        )}
      </Container>
    </section>
  )
}

export { PageHero }
