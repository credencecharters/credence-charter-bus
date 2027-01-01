import "server-only"

import photoFiles from "@/data/photo-files.json"

const files: Record<string, { preview: string; widths?: number[] }> = photoFiles

/** Adds the small blurred copy that shows until the photo has loaded. */
export function withPreview<T extends { src: string }>(image: T) {
  return { ...image, preview: files[image.src]?.preview }
}

/** A photo at the top of a page, with its ready-made AVIF files. */
export function topPhoto<T extends { src: string }>(image: T) {
  const widths = files[image.src]?.widths
  if (!widths) {
    throw new Error(`${image.src} has no ready-made sizes. Run npm run photos.`)
  }
  const path = `/sized${image.src.replace(/\.webp$/, "")}`
  return {
    ...withPreview(image),
    srcSet: widths.map((width) => `${path}-${width}.avif ${width}w`).join(", "),
  }
}
