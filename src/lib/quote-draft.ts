import type { QuoteRequest } from "@/lib/quote"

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
 * page to /quote without putting a pickup address in the URL.
 */
let draft = emptyQuoteDraft

export function saveQuoteDraft(values: QuoteDraft) {
  draft = values
}

export function readQuoteDraft() {
  return draft
}
