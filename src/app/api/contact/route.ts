import { formEndpoint } from "@/lib/form-endpoint"
import { submissionSender } from "@/lib/submission-sender"
import { toContactMessage, validateContactMessage } from "@/lib/submissions"

export const POST = formEndpoint({
  name: "contact",
  parse: toContactMessage,
  validate: validateContactMessage,
  send: (data) => submissionSender.send({ kind: "contact", data }),
})
