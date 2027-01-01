"use client"

import type { ComponentProps } from "react"
import { preload } from "react-dom"

import { Photo } from "@/components/site/photo"

/**
 * `srcSet` comes from `topPhoto` in `lib/photos.ts`. Browsers without AVIF get
 * the normal file. This is a client component because the server also renders
 * the 404 page into every page, and would then preload its photo everywhere.
 */
function TopPhoto({
  srcSet,
  sizes,
  ...props
}: ComponentProps<typeof Photo> & { srcSet: string; sizes: string }) {
  if (props.fetchPriority === "high") {
    preload(props.src, {
      as: "image",
      type: "image/avif",
      imageSrcSet: srcSet,
      imageSizes: sizes,
      fetchPriority: "high",
    })
  }

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <Photo sizes={sizes} loading="eager" {...props} />
    </picture>
  )
}

export { TopPhoto }
