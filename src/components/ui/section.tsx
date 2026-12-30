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
          "text-primary",
          Heading === "h1" || size === "display"
            ? "text-[2rem] sm:text-4xl lg:text-[2.75rem]"
            : "text-[1.75rem] sm:text-3xl lg:text-4xl",
          "leading-[1.08]"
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
