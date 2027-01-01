"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"

import { touringQuoteLink } from "@/config/nav"
import {
  emptyQuoteDraft,
  saveQuoteDraft,
  saveTouringDraft,
} from "@/lib/quote-draft"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

type VehicleOption = { value: string; label: string }

const tripKinds = {
  charter: {
    name: "Charter trip",
    from: "Pickup",
    to: "Destination",
    date: "Departure date",
    people: "Passengers",
    submit: "Start my quote",
  },
  touring: {
    name: "Touring",
    from: "First city",
    to: "Last city",
    date: "Tour starts",
    people: "Band and crew",
    submit: "Start my touring quote",
  },
}

type TripKind = keyof typeof tripKinds

const emptyTrip = { ...emptyQuoteDraft, touringVehicle: "" }

function TripStarterForm({
  vehicles,
  touringVehicles,
}: {
  vehicles: VehicleOption[]
  touringVehicles: VehicleOption[]
}) {
  const router = useRouter()
  const [kind, setKind] = React.useState<TripKind>("charter")
  const [trip, setTrip] = React.useState(emptyTrip)
  const labels = tripKinds[kind]
  const vehicleField = kind === "charter" ? "vehicle" : "touringVehicle"

  const fieldProps = (key: keyof typeof emptyTrip) => ({
    id: `trip-${key}`,
    value: trip[key],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => setTrip((current) => ({ ...current, [key]: event.target.value })),
  })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { touringVehicle, ...quote } = trip
    if (kind === "charter") {
      saveQuoteDraft(quote)
      router.push("/quote")
      return
    }
    saveTouringDraft({
      pickup: quote.pickupLocation,
      destination: quote.destination,
      startDate: quote.departureDate,
      party: quote.passengers,
      vehicle: touringVehicle,
    })
    router.push(touringQuoteLink.href)
  }

  return (
    <form action="/quote" onSubmit={handleSubmit} noValidate className="mt-4">
      <fieldset className="grid grid-cols-2 gap-1 rounded-md bg-secondary p-1 ring-1 ring-border">
        <legend className="sr-only">What are you planning?</legend>
        {(Object.keys(tripKinds) as TripKind[]).map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center justify-center rounded-sm px-2 text-center font-semibold text-foreground transition-colors duration-200 has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
          >
            <input
              type="radio"
              name="trip-kind"
              value={option}
              checked={kind === option}
              onChange={() => setKind(option)}
              className="sr-only"
            />
            {tripKinds[option].name}
          </label>
        ))}
      </fieldset>
      <div className="mt-5 grid gap-x-3 gap-y-4 min-[360px]:grid-cols-2">
        <Field id="trip-pickupLocation" label={labels.from}>
          <Input {...fieldProps("pickupLocation")} placeholder="City or ZIP" />
        </Field>
        <Field id="trip-destination" label={labels.to}>
          <Input {...fieldProps("destination")} placeholder="City or ZIP" />
        </Field>
        <Field id="trip-departureDate" label={labels.date}>
          <Input {...fieldProps("departureDate")} type="date" />
        </Field>
        <Field id="trip-passengers" label={labels.people}>
          <Input
            {...fieldProps("passengers")}
            type="number"
            min={1}
            inputMode="numeric"
            placeholder={kind === "charter" ? "40" : "12"}
          />
        </Field>
        <div className="min-[360px]:col-span-2">
          <Field id={`trip-${vehicleField}`} label="Vehicle">
            <Select {...fieldProps(vehicleField)}>
              <option value="">Help me choose</option>
              {(kind === "charter" ? vehicles : touringVehicles).map(
                ({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                )
              )}
            </Select>
          </Field>
        </div>
      </div>
      <Button type="submit" size="lg" className="mt-6 w-full">
        {labels.submit}
        <ArrowRight />
      </Button>
    </form>
  )
}

export { TripStarterForm }
