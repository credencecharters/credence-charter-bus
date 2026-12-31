import * as React from "react"

import { cn } from "@/lib/utils"

export const formCardClass =
  "rounded-xl bg-card p-5 ring-1 ring-border sm:p-8"

/**
 * The hero form keeps its own success panel: it has to match the shadow and
 * padding of the card it replaces so the hero doesn't shift on submit.
 */
function FormSuccessCard({
  as: Heading = "h3",
  heading,
  children,
}: {
  as?: "h2" | "h3"
  heading: string
  children: React.ReactNode
}) {
  const cardRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    cardRef.current?.scrollIntoView({ block: "nearest" })
  }, [])

  return (
    <div
      ref={cardRef}
      role="status"
      className="scroll-mt-32 scroll-mb-24 rounded-xl bg-card p-8 ring-1 ring-border"
    >
      <Heading className="text-2xl font-semibold">
        {heading}
      </Heading>
      {children}
    </div>
  )
}

function FormErrorBanner({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <p role="alert" className={cn("font-medium text-destructive", className)}>
      {children}
    </p>
  )
}

export { FormSuccessCard, FormErrorBanner }
