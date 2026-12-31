import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-md border border-transparent text-center text-base leading-tight font-semibold text-balance transition-colors delay-75 duration-200 outline-none select-none before:absolute before:-inset-px before:-z-10 before:transition-[clip-path] before:duration-500 before:ease-in-out before:[clip-path:circle(0%_at_0_50%)] hover:before:[clip-path:circle(142%_at_0_50%)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:before:[clip-path:circle(142%_at_0_50%)] disabled:pointer-events-none disabled:opacity-50 [&_.lucide-arrow-right]:transition-transform [&_.lucide-arrow-right]:duration-300 hover:[&_.lucide-arrow-right]:translate-x-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground before:bg-accent-deep",
        outline: "border-primary/45 bg-card text-primary before:bg-primary hover:border-primary hover:text-primary-foreground",
        light:
          "bg-card text-primary before:bg-primary hover:text-primary-foreground focus-visible:border-primary focus-visible:ring-primary-foreground/70",
        "outline-light":
          "border-primary-foreground/70 text-primary-foreground before:bg-card hover:text-primary focus-visible:ring-primary-foreground/70",
        ghost: "text-foreground before:hidden hover:bg-muted aria-expanded:bg-muted",
      },
      size: {
        default: "min-h-11 px-5 py-2",
        lg: "min-h-13 px-7 py-3",
        icon: "size-11 shrink-0 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
