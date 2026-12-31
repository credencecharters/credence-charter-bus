"use client"

import * as React from "react"
import Image from "next/image"
import { Pause, Play } from "lucide-react"

import scenes from "@/data/hero-scenes.json"
import { cn } from "@/lib/utils"

const controlClass =
  "flex h-11 items-center rounded-sm focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-primary-foreground"

/**
 * The coach is its own layer, so it can drive toward the viewer. It grows from
 * the point where its sides meet on the horizon, which keeps it in its lane.
 */
function Scene({
  scene,
  running,
  first,
  onLoad,
}: {
  scene: (typeof scenes)[number]
  running: boolean
  first: boolean
  onLoad?: () => void
}) {
  const [loaded, setLoaded] = React.useState(false)
  const { coachBox, coachOrigin, roadOrigin } = scene
  const center = (coachBox.left + coachBox.width / 2) / 100

  return (
    <div
      style={{ "--center": center } as React.CSSProperties}
      className="absolute bottom-0 left-[min(0px,50cqw-var(--center)*var(--stage))] aspect-2/1 w-(--stage) [--stage:240cqw] sm:[--stage:130cqw] lg:left-0 lg:[--stage:max(100cqw,200cqh)]"
    >
      <Image
        src={scene.road}
        alt={scene.alt}
        fill
        preload={first}
        loading={first ? undefined : "eager"}
        onLoad={() => {
          setLoaded(true)
          onLoad?.()
        }}
        sizes="(min-width: 1024px) max(100vw, 90rem), (min-width: 640px) 130vw, 240vw"
        style={{ transformOrigin: `${roadOrigin.x}% ${roadOrigin.y}%` }}
        className={cn(
          "object-cover group-data-paused/hero:[animation-play-state:paused]",
          running && "animate-road"
        )}
      />
      <Image
        src={scene.coach}
        alt=""
        width={885}
        height={580}
        preload={first}
        loading={first ? undefined : "eager"}
        sizes="(min-width: 1024px) max(36vw, 34rem), 90vw"
        style={{
          left: `${coachBox.left}%`,
          top: `${coachBox.top}%`,
          width: `${coachBox.width}%`,
          transformOrigin: `${coachOrigin.x}% ${coachOrigin.y}%`,
        }}
        className={cn(
          "absolute h-auto max-w-none transition-opacity duration-500 group-data-paused/hero:[animation-play-state:paused]",
          running && loaded && "animate-approach",
          !loaded && "opacity-0"
        )}
      />
    </div>
  )
}

function HeroScenes({ children }: { children: React.ReactNode }) {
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
      <div className="relative aspect-5/4 overflow-hidden [container-type:size] sm:aspect-2/1 lg:absolute lg:inset-0 lg:mx-auto lg:aspect-auto lg:max-w-[108rem] min-[122rem]:mask-x-from-94%">
        {scenes.map((scene, index) => {
          const isActive = index === active
          const isPrevious = index === previous
          if (index > 0 && !firstLoaded) return null
          return (
            <div
              key={scene.road}
              aria-hidden={!isActive}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) setPrevious(null)
              }}
              className={cn(
                "absolute inset-0 overflow-hidden",
                isActive && "z-1",
                isActive &&
                  previous !== null &&
                  "animate-wipe mask-[linear-gradient(to_left,#000_40%,transparent_60%)] mask-size-[250%_100%]",
                !isActive && !isPrevious && "invisible"
              )}
            >
              <Scene
                scene={scene}
                running={isActive || isPrevious}
                first={index === 0}
                onLoad={index === 0 ? () => setFirstLoaded(true) : undefined}
              />
            </div>
          )
        })}
        <div className="absolute inset-0 z-2 bg-linear-to-t from-primary-deep/85 to-transparent to-25%" />
        <div className="absolute inset-0 z-2 [--shade:118%_80%] bg-[radial-gradient(ellipse_var(--shade)_at_0%_0%,var(--primary-deep)_0%,color-mix(in_oklab,var(--primary-deep)_76%,transparent)_50%,transparent)] opacity-92 max-lg:hidden xl:[--shade:120%_64%]" />
      </div>
      {children}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-3 mx-auto flex aspect-5/4 max-w-[77rem] items-end px-4 pb-1 sm:aspect-2/1 sm:px-6 lg:inset-y-0 lg:aspect-auto lg:px-8 lg:pb-3">
        <div
          role="group"
          aria-label="Background slides"
          className="pointer-events-auto flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play the slides" : "Pause the slides"}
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
          {scenes.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              onClick={() => show(index)}
              aria-label={`Show slide ${index + 1}: ${label}`}
              aria-current={index === active}
              className={cn(controlClass, "w-14 sm:w-18")}
            >
              <span className="h-1 w-full overflow-hidden rounded-full bg-primary-foreground/45">
                {index === active ? (
                  <span
                    onAnimationEnd={() => show((index + 1) % scenes.length)}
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

export { HeroScenes }
