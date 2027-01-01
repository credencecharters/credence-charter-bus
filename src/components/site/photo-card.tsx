import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

type PhotoCardHeading = "h2" | "h3"

function PhotoCard({
  as: Heading = "h3",
  href,
  image,
  title,
  meta,
  summary,
  frameClassName = "aspect-3/2",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  as?: PhotoCardHeading
  href: string
  image: { src: string; alt: string; position?: string }
  title: string
  meta?: string
  summary?: string
  frameClassName?: string
  sizes?: string
}) {
  return (
    <article className="group/photo relative">
      <div
        className={cn(
          "relative overflow-hidden rounded-xl bg-muted",
          frameClassName
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: image.position }}
          className="object-cover transition-transform duration-700 ease-settle group-hover/photo:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <Heading className="text-xl leading-tight">
          <Link
            href={href}
            className="decoration-1 underline-offset-4 group-hover/photo:underline after:absolute after:inset-0"
          >
            {title}
          </Link>
        </Heading>
        {meta ? <p className="text-muted-foreground">{meta}</p> : null}
      </div>
      {summary ? <p className="mt-2 text-muted-foreground">{summary}</p> : null}
    </article>
  )
}

export { PhotoCard }
