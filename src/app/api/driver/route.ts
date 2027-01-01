import { formEndpoint } from "@/lib/form-endpoint"
import { submissionSender } from "@/lib/submission-sender"
import { toDriverApplication, validateDriverApplication } from "@/lib/submissions"

export const POST = formEndpoint({
  name: "driver",
  parse: toDriverApplication,
  validate: validateDriverApplication,
  send: (data) => submissionSender.send({ kind: "driver", data }),
})
