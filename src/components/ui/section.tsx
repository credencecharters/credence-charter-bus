import * as React from "react"

import { cn } from "@/lib/utils"

function Section({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section className={cn("py-12 sm:py-14 lg:py-20", className)} {...props} />
  )
}

function SectionHeading({
  size = "default",
  title,
  lede,
  className,
}: {
  size?: "default" | "display"
  title: string
  lede?: string
  className?: string
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2
        className={cn(
          size === "display"
            ? "text-[2rem] sm:text-[2.6rem] lg:text-[3rem]"
            : "text-[1.75rem] sm:text-3xl lg:text-[2.4rem]",
          "leading-[1.08]"
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-4 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          {lede}
        </p>
      ) : null}
    </div>
  )
}

export { Section, SectionHeading }
