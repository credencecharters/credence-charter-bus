"use client"

import * as React from "react"
import Image from "next/image"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * The coach in the first photo sits right of center, where the quote form is.
 * Its frame is wider than the screen so the coach shows left of the form.
 */
const slides = [
  {
    name: "Blue Ridge Mountains",
    src: "/hero/blue-ridge-coach.webp",
    alt: "White motor coach on a curved mountain bridge above fall trees",
    frame:
      "-left-[70%] w-[185%] sm:-left-[25%] sm:w-[130%] lg:left-auto lg:right-0 lg:w-[max(92rem,171vw-39.5rem)]",
    position: "50% 52%",
    sizes: "(min-width: 1024px) 125vw, (min-width: 640px) 130vw, 185vw",
  },
  {
    name: "Glacier National Park",
    src: "/hero/going-to-the-sun-road.webp",
    alt: "Two-lane road between a rock wall and a mountain valley",
    frame: "inset-x-0 lg:brightness-80",
    position: "40% 70%",
    sizes: "100vw",
  },
  {
    name: "Big Sur",
    src: "/hero/bixby-bridge.webp",
    alt: "Arched highway bridge above the California coast",
    frame: "inset-x-0 lg:brightness-80",
    position: "50% 60%",
    sizes: "100vw",
  },
]

const controlClass =
  "flex h-11 items-center rounded-sm focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-primary-foreground"

function HeroSlideshow({ children }: { children: React.ReactNode }) {
  const [active, setActive] = React.useState(0)
  const [previous, setPrevious] = React.useState<number | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [firstLoaded, setFirstLoaded] = React.useState(false)

  function show(next: number) {
    if (next === active) return
    setPrevious(active)
    setActive(next)
  }

  return (
    <section
      data-paused={paused || undefined}
      className="group/hero relative isolate overflow-hidden bg-primary-deep text-primary-foreground"
    >
      <div className="relative aspect-5/4 overflow-hidden sm:aspect-2/1 lg:absolute lg:inset-0 lg:aspect-auto">
        {slides.map(({ src, alt, frame, position, sizes }, index) => {
          const isActive = index === active
          if (index > 0 && !firstLoaded) return null
          return (
            <div
              key={src}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-y-0 transition-opacity duration-1000 ease-in-out",
                frame,
                !isActive && "opacity-0"
              )}
            >
              <Image
                src={src}
                alt={alt}
                fill
                preload={index === 0}
                loading={index === 0 ? undefined : "eager"}
                fetchPriority={index === 0 ? "high" : "low"}
                onLoad={index === 0 ? () => setFirstLoaded(true) : undefined}
                sizes={sizes}
                style={{ objectPosition: position }}
                className={cn(
                  "origin-[68%_50%] object-cover group-data-paused/hero:[animation-play-state:paused]",
                  (isActive || index === previous) && "animate-drift"
                )}
              />
            </div>
          )
        })}
        <div className="absolute inset-0 bg-linear-to-t from-primary-deep to-transparent to-35% lg:from-primary-deep/70 lg:to-30%" />
        <div className="absolute inset-0 bg-linear-to-r from-primary-deep/90 via-primary-deep/65 via-42% to-primary-deep/5 to-70% max-lg:hidden" />
      </div>
      {children}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex aspect-5/4 max-w-[77rem] items-end px-4 pb-1 sm:aspect-2/1 sm:px-6 lg:inset-y-0 lg:aspect-auto lg:px-8 lg:pb-4">
        <div
          role="group"
          aria-label="Background photos"
          className="pointer-events-auto flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
            className={cn(
              controlClass,
              "-ml-3 w-11 justify-center motion-reduce:hidden"
            )}
          >
            {paused ? (
              <Play className="size-5 fill-current" />
            ) : (
              <Pause className="size-5 fill-current" />
            )}
          </button>
          {slides.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              onClick={() => show(index)}
              aria-label={`Show photo ${index + 1}: ${name}`}
              aria-current={index === active}
              className={cn(controlClass, "w-14 sm:w-18")}
            >
              <span className="h-1 w-full overflow-hidden rounded-full bg-primary-foreground/45">
                {index === active ? (
                  <span
                    onAnimationEnd={() => show((index + 1) % slides.length)}
                    className="block h-full origin-left bg-primary-foreground group-data-paused/hero:[animation-play-state:paused] motion-safe:animate-progress"
                  />
                ) : null}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export { HeroSlideshow }
