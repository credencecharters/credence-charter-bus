import type { QuoteRequest } from "@/lib/quote"
import type { TouringRequest } from "@/lib/touring-request"

export type QuoteDraft = Pick<
  QuoteRequest,
  "pickupLocation" | "destination" | "departureDate" | "passengers" | "vehicle"
>

export const emptyQuoteDraft: QuoteDraft = {
  pickupLocation: "",
  destination: "",
  departureDate: "",
  passengers: "",
  vehicle: "",
}

/**
 * Module state on purpose: it survives the client-side navigation from the home
 * page to the full form without putting a pickup address in the URL.
 */
let draft = emptyQuoteDraft
let touringDraft: Partial<TouringRequest> = {}

export function saveQuoteDraft(values: QuoteDraft) {
  draft = values
}

export function readQuoteDraft() {
  return draft
}

export function saveTouringDraft(values: Partial<TouringRequest>) {
  touringDraft = values
}

export function readTouringDraft() {
  return touringDraft
}
