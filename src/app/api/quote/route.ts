import { formEndpoint } from "@/lib/form-endpoint"
import { toQuoteRequest, validateQuote } from "@/lib/quote"
import { quoteSender } from "@/lib/quote-sender"

export const POST = formEndpoint({
  name: "quote",
  parse: toQuoteRequest,
  validate: validateQuote,
  send: (data) => quoteSender.send(data),
})
