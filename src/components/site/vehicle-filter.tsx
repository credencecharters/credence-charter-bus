"use client"

import * as React from "react"

const EVERYTHING = "All vehicles"

function VehicleFilter({
  groups,
}: {
  groups: { title: string; cards: { key: string; card: React.ReactNode }[] }[]
}) {
  const [active, setActive] = React.useState(EVERYTHING)
  const cards = groups
    .filter((group) => active === EVERYTHING || group.title === active)
    .flatMap((group) => group.cards)

  return (
    <>
      <div
        role="group"
        aria-label="Show vehicles by type"
        className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3"
      >
        {[EVERYTHING, ...groups.map((group) => group.title)].map((title) => (
          <button
            key={title}
            type="button"
            aria-pressed={title === active}
            onClick={() => setActive(title)}
            className="min-h-11 rounded-full border border-input bg-card px-3.5 text-sm font-medium text-foreground sm:px-5 sm:text-base transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {title}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {cards.length} vehicles shown
      </p>
      <ul className="mt-8 grid gap-7 md:grid-cols-2">
        {cards.map(({ key, card }) => (
          <li key={key} className="flex">
            {card}
          </li>
        ))}
      </ul>
    </>
  )
}

export { VehicleFilter }
