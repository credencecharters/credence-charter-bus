import {
  datePattern,
  emailPattern,
  readStrings,
  type FieldErrors,
} from "@/lib/submissions"

const trailerOnly = "Trailer only"
const noTrailer = "No trailer"

export const touringVehicleTypes = [
  "Entertainer Coach",
  "Star Coach",
  "Class A RV",
  "Class B RV",
  "Class C RV",
  trailerOnly,
]

const trailerSizes = [
  noTrailer,
  "7 × 14 trailer",
  "6 × 12 trailer",
  "Either size",
]

export const overnightOptions = ["Every night", "Some nights", "No"]

export const touringAmenities = [
  "Shower",
  "Kitchen",
  "Washer and dryer",
  "Wi-Fi",
  "Rear lounge",
  "Work desk",
  "Generator",
]

export const emptyTouringRequest = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  trailer: "",
  organization: "",
  tourManager: "",
  party: "",
  sleeping: "",
  riders: "",
  startDate: "",
  endDate: "",
  pickup: "",
  destination: "",
  stops: "",
  overnight: "",
  itinerary: "",
  cargo: "",
  cargoSize: "",
  cargoWeight: "",
  amenities: "",
  requests: "",
}

export type TouringRequest = typeof emptyTouringRequest

export function isTrailerOnly({ vehicle }: TouringRequest) {
  return vehicle === trailerOnly
}

export function trailerSizesFor(request: TouringRequest) {
  return isTrailerOnly(request)
    ? trailerSizes.filter((size) => size !== noTrailer)
    : trailerSizes
}

export function carriesCargo(request: TouringRequest) {
  return (
    isTrailerOnly(request) ||
    (request.trailer !== "" && request.trailer !== noTrailer)
  )
}

/** An answer to a question the form no longer shows must not reach the inbox. */
export function withoutHiddenAnswers(request: TouringRequest): TouringRequest {
  return {
    ...request,
    ...(isTrailerOnly(request) && {
      trailer: request.trailer === noTrailer ? "" : request.trailer,
      sleeping: "",
      riders: "",
      overnight: "",
      amenities: "",
    }),
    ...(!carriesCargo(request) && {
      cargo: "",
      cargoSize: "",
      cargoWeight: "",
    }),
  }
}

export function splitAmenities(amenities: string) {
  return amenities ? amenities.split(", ") : []
}

export function toggleAmenity(amenities: string, amenity: string) {
  const selected = splitAmenities(amenities)
  return touringAmenities
    .filter((item) => selected.includes(item) !== (item === amenity))
    .join(", ")
}

export function toTouringRequest(payload: unknown): TouringRequest {
  return withoutHiddenAnswers(
    readStrings<TouringRequest>(
      payload,
      Object.keys(emptyTouringRequest) as (keyof TouringRequest)[]
    )
  )
}

export function validateTouringRequest(
  answers: TouringRequest
): FieldErrors<TouringRequest> {
  const data = withoutHiddenAnswers(answers)
  const errors: FieldErrors<TouringRequest> = {}

  function checkOption(key: keyof TouringRequest, options: string[]) {
    if (data[key] && !options.includes(data[key])) {
      errors[key] = "Choose one of the options."
    }
  }

  function checkCount(key: keyof TouringRequest) {
    if (data[key] && !/^[1-9]\d{0,3}$/.test(data[key])) {
      errors[key] = "Enter a whole number, such as 12."
    }
  }

  if (data.name.length < 2) {
    errors.name = "Enter your name so we know who to reply to."
  }
  if (data.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Enter the phone number we should call about your tour."
  }
  if (!emailPattern.test(data.email)) {
    errors.email = "Enter a valid email address for your quote."
  }
  checkOption("vehicle", touringVehicleTypes)
  checkOption("trailer", trailerSizesFor(data))
  checkCount("party")
  checkCount("sleeping")
  checkCount("riders")
  if (data.startDate && !datePattern.test(data.startDate)) {
    errors.startDate = "Choose a valid start date."
  }
  if (data.endDate && !datePattern.test(data.endDate)) {
    errors.endDate = "Choose a valid end date."
  } else if (data.endDate && data.endDate < data.startDate) {
    errors.endDate = "The tour can't end before it starts."
  }
  checkCount("stops")
  checkOption("overnight", overnightOptions)
  if (
    splitAmenities(data.amenities).some(
      (amenity) => !touringAmenities.includes(amenity)
    )
  ) {
    errors.amenities = "Choose from the options."
  }
  return errors
}
