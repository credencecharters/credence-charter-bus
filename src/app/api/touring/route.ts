import { formEndpoint } from "@/lib/form-endpoint"
import { submissionSender } from "@/lib/submission-sender"
import { toTouringRequest, validateTouringRequest } from "@/lib/touring-request"

export const POST = formEndpoint({
  name: "touring",
  parse: toTouringRequest,
  validate: validateTouringRequest,
  send: (data) => submissionSender.send({ kind: "touring", data }),
})
