"use client"

import * as React from "react"

import { siteConfig } from "@/config/site"
import { useFormSubmission } from "@/hooks/use-form-submission"
import { readTouringDraft } from "@/lib/quote-draft"
import {
  carriesCargo,
  emptyTouringRequest,
  isTrailerOnly,
  overnightOptions,
  splitAmenities,
  toggleAmenity,
  touringAmenities,
  touringVehicleTypes,
  trailerSizesFor,
  validateTouringRequest,
  withoutHiddenAnswers,
  type TouringRequest,
} from "@/lib/touring-request"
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

function FieldGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <fieldset className="mt-10 border-t pt-8 first-of-type:mt-0 first-of-type:border-t-0 first-of-type:pt-0">
      <legend className="float-left w-full font-heading text-xl text-primary">
        {title}
      </legend>
      <div className="clear-both grid gap-6 pt-5 sm:grid-cols-2">
        {children}
      </div>
    </fieldset>
  )
}

function TouringForm({ vehicle }: { vehicle?: string }) {
  const draft = readTouringDraft()
  const {
    data,
    errors,
    status,
    website,
    setWebsite,
    idFor,
    patch,
    fieldProps,
    handleSubmit,
  } = useFormSubmission({
    endpoint: "/api/touring",
    initialData: {
      ...emptyTouringRequest,
      ...draft,
      vehicle: vehicle ?? draft.vehicle ?? "",
    },
    validate: validateTouringRequest,
    idPrefix: "touring",
  })
  const trailerOnly = isTrailerOnly(data)
  const selectedAmenities = splitAmenities(data.amenities)

  const phoneLink = (
    <a
      href={`tel:${siteConfig.phone.tel}`}
      className="font-semibold underline underline-offset-4"
    >
      {siteConfig.phone.display}
    </a>
  )

  if (status === "success") {
    return (
      <FormSuccessCard heading="Touring request received. Thank you.">
        <p className="mt-3">
          A coordinator will read your request and reply with a quote for your
          tour. Need an answer sooner? Call {phoneLink}.
        </p>
      </FormSuccessCard>
    )
  }

  const input = (
    key: keyof TouringRequest,
    label: string,
    props?: React.ComponentProps<typeof Input>
  ) => (
    <Field id={idFor(key)} label={label} error={errors[key]}>
      <Input {...fieldProps(key)} {...props} />
    </Field>
  )

  const select = (
    key: keyof TouringRequest,
    label: string,
    empty: string,
    options: string[]
  ) => (
    <Field id={idFor(key)} label={label} error={errors[key]}>
      <Select {...fieldProps(key)}>
        <option value="">{empty}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
    </Field>
  )

  const textarea = (
    key: keyof TouringRequest,
    label: string,
    placeholder?: string
  ) => (
    <div className="sm:col-span-2">
      <Field id={idFor(key)} label={label} error={errors[key]}>
        <Textarea {...fieldProps(key)} placeholder={placeholder} />
      </Field>
    </div>
  )

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className={formCardClass}
    >
      <HoneypotField
        id="touring-website"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
      />
      <FieldGroup title="Your details">
        <div className="sm:col-span-2">
          {input("name", "Your name", {
            autoComplete: "name",
            "aria-required": true,
          })}
        </div>
        {input("phone", "Phone number", {
          type: "tel",
          autoComplete: "tel",
          "aria-required": true,
        })}
        {input("email", "Email address", {
          type: "email",
          autoComplete: "email",
          "aria-required": true,
        })}
      </FieldGroup>

      <FieldGroup title="Vehicle">
        <Field
          id={idFor("vehicle")}
          label="Vehicle type"
          error={errors.vehicle}
        >
          <Select
            {...fieldProps("vehicle")}
            onChange={(event) =>
              patch(
                withoutHiddenAnswers({ ...data, vehicle: event.target.value })
              )
            }
          >
            <option value="">Help me choose</option>
            {touringVehicleTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>
        {select(
          "trailer",
          "Trailer size",
          "Not sure yet",
          trailerSizesFor(data)
        )}
      </FieldGroup>

      <FieldGroup title="Your group">
        {input("organization", "Artist, band, or company", {
          autoComplete: "organization",
        })}
        {input("tourManager", "Tour manager and their contact")}
        {input("party", "Artists, band, and crew", { inputMode: "numeric" })}
        {trailerOnly ? null : (
          <>
            {input("sleeping", "People who need a bed", {
              inputMode: "numeric",
            })}
            {input("riders", "People riding in the vehicle", {
              inputMode: "numeric",
            })}
          </>
        )}
      </FieldGroup>

      <FieldGroup title="Dates and route">
        {input("startDate", "Tour starts", { type: "date" })}
        {input("endDate", "Tour ends", {
          type: "date",
          min: data.startDate || undefined,
        })}
        {input("pickup", "First city")}
        {input("destination", "Last city")}
        {input("stops", "Number of stops", { inputMode: "numeric" })}
        {trailerOnly
          ? null
          : select(
              "overnight",
              "Overnight travel",
              "Not sure yet",
              overnightOptions
            )}
        {textarea(
          "itinerary",
          "Itinerary",
          "List the cities, dates, and venues you have so far"
        )}
      </FieldGroup>

      {carriesCargo(data) ? (
        <FieldGroup title="Equipment">
          {textarea(
            "cargo",
            "What you will carry",
            "Drum kit, six amps, ten boxes of merchandise"
          )}
          {input("cargoSize", "Size of the largest items")}
          {input("cargoWeight", "Total weight, roughly")}
        </FieldGroup>
      ) : null}

      <FieldGroup title={trailerOnly ? "Anything else" : "On board"}>
        {trailerOnly ? null : (
          <div
            role="group"
            aria-label="What you need on board"
            aria-describedby={idFor("amenities-note")}
            className="sm:col-span-2"
          >
            <p id={idFor("amenities-note")} className="text-muted-foreground">
              Available on selected vehicles. Your quote confirms what yours
              has.
            </p>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
              {touringAmenities.map((amenity) => (
                <li key={amenity}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(amenity)}
                      onChange={() =>
                        patch({
                          amenities: toggleAmenity(data.amenities, amenity),
                        })
                      }
                      className="size-5 shrink-0 accent-primary"
                    />
                    {amenity}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}
        {textarea("requests", "Special requests")}
      </FieldGroup>

      {status === "error" ? (
        <FormErrorBanner className="mt-8">
          Something went wrong and your request was not sent. Please try again,
          or call {phoneLink}.
        </FormErrorBanner>
      ) : null}
      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="mt-8 w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send My Touring Request"}
      </Button>
    </form>
  )
}

export { TouringForm }
