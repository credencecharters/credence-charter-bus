"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import {
  emptyQuoteDraft,
  saveQuoteDraft,
  type QuoteDraft,
} from "@/lib/quote-draft"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

const controlClass = "focus-visible:ring-primary-foreground/60"

function TripStarterForm({
  vehicles,
}: {
  vehicles: { slug: string; name: string }[]
}) {
  const router = useRouter()
  const [trip, setTrip] = React.useState(emptyQuoteDraft)

  const fieldProps = (key: keyof QuoteDraft) => ({
    id: `trip-${key}`,
    className: controlClass,
    value: trip[key],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => setTrip((current) => ({ ...current, [key]: event.target.value })),
  })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    saveQuoteDraft(trip)
    router.push("/quote")
  }

  return (
    <form action="/quote" onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-4">
        <Field id="trip-pickupLocation" label="Pickup">
          <Input {...fieldProps("pickupLocation")} placeholder="City or ZIP" />
        </Field>
        <Field id="trip-destination" label="Destination">
          <Input {...fieldProps("destination")} placeholder="City or ZIP" />
        </Field>
        <div className="grid gap-4 min-[360px]:grid-cols-2">
          <Field id="trip-departureDate" label="Departure date">
            <Input {...fieldProps("departureDate")} type="date" />
          </Field>
          <Field id="trip-passengers" label="Passengers">
            <Input
              {...fieldProps("passengers")}
              type="number"
              min={1}
              inputMode="numeric"
              placeholder="40"
            />
          </Field>
        </div>
        <Field id="trip-vehicle" label="Vehicle">
          <Select {...fieldProps("vehicle")}>
            <option value="">Help me choose</option>
            {vehicles.map((vehicle) => (
              <option key={vehicle.slug} value={vehicle.slug}>
                {vehicle.name}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Button type="submit" size="lg" variant="light" className="mt-6 w-full">
        Start my quote
      </Button>
    </form>
  )
}

export { TripStarterForm }
