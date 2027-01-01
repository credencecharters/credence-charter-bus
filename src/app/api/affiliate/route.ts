import { formEndpoint } from "@/lib/form-endpoint"
import { submissionSender } from "@/lib/submission-sender"
import { toAffiliateInquiry, validateAffiliateInquiry } from "@/lib/submissions"

export const POST = formEndpoint({
  name: "affiliate",
  parse: toAffiliateInquiry,
  validate: validateAffiliateInquiry,
  send: (data) => submissionSender.send({ kind: "affiliate", data }),
})
