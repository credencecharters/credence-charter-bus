import Image, { type ImageProps } from "next/image"

import { cn } from "@/lib/utils"

type PhotoProps = Omit<ImageProps, "src"> & {
  src: string
  position?: string
  preview?: string
}

/** `preview` comes from `withPreview` in `lib/photos.ts`, which is server only. */
function Photo({
  alt,
  position,
  preview,
  style,
  className,
  ...props
}: PhotoProps) {
  return (
    <Image
      alt={alt}
      style={{
        objectPosition: position,
        backgroundPosition: position,
        backgroundImage: preview && `url(${preview})`,
        ...style,
      }}
      className={cn("bg-cover bg-center object-cover", className)}
      {...props}
    />
  )
}

export { Photo }
