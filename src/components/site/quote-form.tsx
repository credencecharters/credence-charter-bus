"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

import { siteConfig } from "@/config/site"
import { useFormSubmission } from "@/hooks/use-form-submission"
import {
  contactMethods,
  emptyQuoteRequest,
  needsReturnLeg,
  tripTypes,
  validateQuote,
} from "@/lib/quote"
import { readQuoteDraft } from "@/lib/quote-draft"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  FormErrorBanner,
  FormSuccessCard,
  formCardClass,
} from "@/components/site/form-status"
import { HoneypotField } from "@/components/site/honeypot-field"
import { QuoteSheet, type QuoteVehicle } from "@/components/site/quote-sheet"

function QuoteStep({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: React.ReactNode
}) {
  return (
    <fieldset className="min-w-0 border-t pt-7 not-first:mt-8 first:border-0 first:pt-0">
      <legend className="float-left mb-6 flex w-full items-center gap-3 font-heading text-xl sm:text-2xl">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-lg text-primary-foreground"
        >
          {number}
        </span>
        {title}
      </legend>
      <div className="clear-both grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

function QuoteForm({ vehicles }: { vehicles: QuoteVehicle[] }) {
  const {
    data,
    errors,
    status,
    website,
    setWebsite,
    idFor,
    set,
    patch,
    ariaProps,
    handleSubmit,
  } = useFormSubmission({
    endpoint: "/api/quote",
    initialData: { ...emptyQuoteRequest, ...readQuoteDraft() },
    validate: (values) => validateQuote(values),
  })
  const showReturnLeg = needsReturnLeg(data.tripType)
  const describeTrip = data.tripType === "other"

  function changeTripType(event: React.ChangeEvent<HTMLInputElement>) {
    const tripType = event.target.value
    patch(
      needsReturnLeg(tripType)
        ? { tripType }
        : { tripType, returnDate: "", returnTime: "" }
    )
  }

  if (status === "success") {
    return (
      <FormSuccessCard as="h2" heading="Request received — thank you">
        <p className="mt-3">
          A coordinator is putting your quote together now. You&apos;ll hear
          from us within one business day, usually much sooner.
        </p>
        <p className="mt-3">
          Need an answer right away? Call{" "}
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="font-semibold text-primary underline underline-offset-4"
          >
            {siteConfig.phone.display}
          </a>{" "}
          — we answer around the clock.
        </p>
      </FormSuccessCard>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-8"
    >
      <div className={formCardClass}>
        <QuoteStep number={1} title="Your trip">
          <fieldset
            role="radiogroup"
            aria-invalid={errors.tripType ? true : undefined}
            aria-describedby={
              errors.tripType ? `${idFor("tripType")}-error` : undefined
            }
            className="min-w-0 sm:col-span-2"
          >
            <legend className="mb-2 leading-snug font-semibold">
              Type of trip
            </legend>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {tripTypes.map((tripType, index) => (
                <label
                  key={tripType.value}
                  className={cn(
                    "relative flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-input px-2 text-center font-semibold transition-colors duration-200 hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                    errors.tripType && "border-destructive"
                  )}
                >
                  <input
                    type="radio"
                    id={index === 0 ? idFor("tripType") : undefined}
                    name="tripType"
                    value={tripType.value}
                    checked={data.tripType === tripType.value}
                    onChange={changeTripType}
                    className="absolute inset-0 cursor-pointer appearance-none rounded-md outline-none"
                  />
                  {tripType.label}
                </label>
              ))}
            </div>
            {errors.tripType && (
              <p
                id={`${idFor("tripType")}-error`}
                className="mt-2 font-medium text-destructive"
              >
                {errors.tripType}
              </p>
            )}
          </fieldset>
          <Field
            id={idFor("pickupLocation")}
            label="Pickup city or address"
            error={errors.pickupLocation}
          >
            <Input
              {...ariaProps("pickupLocation")}
              value={data.pickupLocation}
              onChange={set("pickupLocation")}
            />
          </Field>
          <Field
            id={idFor("destination")}
            label="Destination"
            error={errors.destination}
          >
            <Input
              {...ariaProps("destination")}
              value={data.destination}
              onChange={set("destination")}
            />
          </Field>
          <Field
            id={idFor("departureDate")}
            label="Departure date"
            error={errors.departureDate}
          >
            <Input
              {...ariaProps("departureDate")}
              type="date"
              value={data.departureDate}
              onChange={set("departureDate")}
            />
          </Field>
          <Field
            id={idFor("departureTime")}
            label="Departure time"
            error={errors.departureTime}
          >
            <Input
              {...ariaProps("departureTime")}
              type="time"
              value={data.departureTime}
              onChange={set("departureTime")}
            />
          </Field>
          {showReturnLeg && (
            <>
              <Field
                id={idFor("returnDate")}
                label="Return date"
                error={errors.returnDate}
              >
                <Input
                  {...ariaProps("returnDate")}
                  type="date"
                  min={data.departureDate || undefined}
                  value={data.returnDate}
                  onChange={set("returnDate")}
                />
              </Field>
              <Field
                id={idFor("returnTime")}
                label="Return time"
                error={errors.returnTime}
              >
                <Input
                  {...ariaProps("returnTime")}
                  type="time"
                  value={data.returnTime}
                  onChange={set("returnTime")}
                />
              </Field>
            </>
          )}
        </QuoteStep>
        <QuoteStep number={2} title="Your group">
          <Field
            id={idFor("passengers")}
            label="Number of passengers"
            error={errors.passengers}
          >
            <Input
              {...ariaProps("passengers")}
              type="number"
              min={1}
              inputMode="numeric"
              value={data.passengers}
              onChange={set("passengers")}
            />
          </Field>
          <Field
            id={idFor("vehicle")}
            label="Vehicle preference"
            optional
            error={errors.vehicle}
          >
            <Select
              {...ariaProps("vehicle")}
              value={data.vehicle}
              onChange={set("vehicle")}
            >
              <option value="">Help me choose</option>
              {vehicles.map((vehicle) => (
                <option key={vehicle.slug} value={vehicle.slug}>
                  {vehicle.name} ({vehicle.capacity})
                </option>
              ))}
            </Select>
          </Field>
          <div className="sm:col-span-2">
            <Field
              id={idFor("notes")}
              label={
                describeTrip
                  ? "Please describe your trip"
                  : "Anything else we should know?"
              }
              optional={!describeTrip}
              error={errors.notes}
            >
              <Textarea
                {...ariaProps("notes")}
                value={data.notes}
                onChange={set("notes")}
                placeholder="Multiple stops, accessibility needs, luggage, event timing…"
              />
            </Field>
          </div>
        </QuoteStep>
        <QuoteStep number={3} title="Where to send your quote">
          <Field id={idFor("name")} label="Your name" error={errors.name}>
            <Input
              {...ariaProps("name")}
              value={data.name}
              onChange={set("name")}
              autoComplete="name"
            />
          </Field>
          <Field id={idFor("phone")} label="Phone number" error={errors.phone}>
            <Input
              {...ariaProps("phone")}
              type="tel"
              value={data.phone}
              onChange={set("phone")}
              autoComplete="tel"
            />
          </Field>
          <Field id={idFor("email")} label="Email address" error={errors.email}>
            <Input
              {...ariaProps("email")}
              type="email"
              value={data.email}
              onChange={set("email")}
              autoComplete="email"
            />
          </Field>
          <Field
            id={idFor("contactMethod")}
            label="Preferred contact method"
            error={errors.contactMethod}
          >
            <Select
              {...ariaProps("contactMethod")}
              value={data.contactMethod}
              onChange={set("contactMethod")}
            >
              {contactMethods.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </Select>
          </Field>
        </QuoteStep>
        <HoneypotField
          id="quote-website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
        {status === "error" && (
          <FormErrorBanner className="mt-8">
            Something went wrong sending your request. Please try again, or call{" "}
            <a
              href={`tel:${siteConfig.phone.tel}`}
              className="font-semibold underline underline-offset-4"
            >
              {siteConfig.phone.display}
            </a>{" "}
            and we&apos;ll take the details over the phone.
          </FormErrorBanner>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button
            type="submit"
            size="lg"
            disabled={status === "submitting"}
            className="w-full sm:w-auto"
          >
            {status === "submitting" ? "Sending…" : "Request My Free Quote"}
            <ArrowRight />
          </Button>
          <p className="w-full text-center text-muted-foreground sm:w-auto">
            Prefer the phone?{" "}
            <a
              href={`tel:${siteConfig.phone.tel}`}
              className="font-semibold whitespace-nowrap text-primary underline underline-offset-4"
            >
              {siteConfig.phone.display}
            </a>
          </p>
        </div>
      </div>
      <QuoteSheet trip={data} vehicles={vehicles} />
    </form>
  )
}

export { QuoteForm }
