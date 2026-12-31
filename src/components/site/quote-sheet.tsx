import Image from "next/image"

import type { FleetCategory } from "@/data/fleet"
import { needsReturnLeg, type QuoteRequest } from "@/lib/quote"

export type QuoteVehicle = Pick<FleetCategory, "slug" | "name" | "capacity"> & {
  image: FleetCategory["images"]["exterior"]
}

const dayFormat = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
})
const timeFormat = new Intl.DateTimeFormat("en-US", { timeStyle: "short" })

function formatLeg(date: string, time: string) {
  if (!date) return ""
  const leg = new Date(`${date}T${time || "00:00"}`)
  return time
    ? `${dayFormat.format(leg)}, ${timeFormat.format(leg)}`
    : dayFormat.format(leg)
}

function QuoteSheet({
  trip,
  vehicles,
  children,
}: {
  trip: QuoteRequest
  vehicles: QuoteVehicle[]
  children: React.ReactNode
}) {
  const chosen = vehicles.find(({ slug }) => slug === trip.vehicle)
  const { image } = chosen ?? vehicles[0]
  const rows = [
    { label: "Vehicle", value: chosen?.name ?? "We will recommend one" },
    { label: "From", value: trip.pickupLocation },
    { label: "To", value: trip.destination },
    { label: "Leaves", value: formatLeg(trip.departureDate, trip.departureTime) },
    ...(needsReturnLeg(trip.tripType)
      ? [
          {
            label: "Returns",
            value: formatLeg(trip.returnDate, trip.returnTime),
          },
        ]
      : []),
    { label: "Passengers", value: trip.passengers },
  ]

  return (
    <aside
      aria-labelledby="quote-sheet-title"
      className="self-start overflow-hidden rounded-xl bg-card ring-1 ring-border lg:sticky lg:top-[min(6.5rem,100svh-37.5rem)]"
    >
      <h2
        id="quote-sheet-title"
        className="bg-primary px-6 py-3 text-xl text-primary-foreground"
      >
        Your quote
      </h2>
      <div className="relative aspect-2/1 bg-muted">
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 24rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="px-6 pt-2 pb-6">
        <dl className="divide-y">
          {rows.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-6 py-1.5"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="min-w-0 text-right">
                {value ? (
                  <span className="font-semibold">{value}</span>
                ) : (
                  <span className="text-muted-foreground">Not set yet</span>
                )}
              </dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-6 border-t-2 border-primary pt-3">
            <dt className="font-heading text-lg">Price</dt>
            <dd className="text-right font-semibold">
              Within one business day
            </dd>
          </div>
        </dl>
        {children}
      </div>
    </aside>
  )
}

export { QuoteSheet }
