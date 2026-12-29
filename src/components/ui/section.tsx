import * as React from "react"

import { cn } from "@/lib/utils"

function Section({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section className={cn("py-14 sm:py-16 lg:py-24", className)} {...props} />
  )
}

function SectionHeading({
  as: Heading = "h2",
  size = "default",
  eyebrow,
  title,
  lede,
  className,
}: {
  as?: "h1" | "h2"
  size?: "default" | "display"
  eyebrow?: string
  title: string
  lede?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className="mb-3 text-base font-medium text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          "font-display leading-[1.06] tracking-[-0.015em] text-primary",
          Heading === "h1" || size === "display"
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl lg:text-5xl"
        )}
      >
        {title}
      </Heading>
      {lede ? (
        <p className="mt-4 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          {lede}
        </p>
      ) : null}
    </div>
  )
}

export { Section, SectionHeading }
