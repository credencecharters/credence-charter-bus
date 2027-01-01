import { formEndpoint } from "@/lib/form-endpoint"
import { submissionSender } from "@/lib/submission-sender"
import { toNewsletterSignup, validateNewsletterSignup } from "@/lib/submissions"

export const POST = formEndpoint({
  name: "newsletter",
  parse: toNewsletterSignup,
  validate: validateNewsletterSignup,
  send: (data) => submissionSender.send({ kind: "newsletter", data }),
})
