import { isHoneypotTripped, isRateLimited } from "@/lib/anti-spam"

const MAX_BODY_BYTES = 32 * 1024

function refuse(status: number, message: string) {
  return Response.json({ ok: false, message }, { status })
}

/** Browsers always send Origin with a POST, and a page cannot forge it. */
function isFromThisSite(request: Request): boolean {
  const origin = request.headers.get("origin")
  if (!origin || !URL.canParse(origin)) return false
  return new URL(origin).host === request.headers.get("host")
}

/** Stops reading at the limit, because Content-Length can be missing or wrong. */
async function readBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader()
  if (!reader) return ""
  const decoder = new TextDecoder()
  let text = ""
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return text + decoder.decode()
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return null
    }
    text += decoder.decode(value, { stream: true })
  }
}

/** Every public form goes through these checks before an email is sent. */
export function formEndpoint<T extends object>({
  name,
  parse,
  validate,
  send,
}: {
  name: string
  parse: (payload: unknown) => T
  validate: (data: T) => Partial<Record<keyof T, string>>
  send: (data: T) => Promise<void>
}) {
  return async function POST(request: Request): Promise<Response> {
    if (!isFromThisSite(request)) {
      return refuse(403, "This form can only be sent from our website.")
    }
    if (!request.headers.get("content-type")?.startsWith("application/json")) {
      return refuse(415, "The request could not be read.")
    }
    if (isRateLimited(request, name)) {
      return refuse(429, "Too many requests. Please try again later.")
    }
    const body = await readBody(request)
    if (body === null) {
      return refuse(413, "The message is too long.")
    }
    let payload: unknown
    try {
      payload = JSON.parse(body)
    } catch {
      return refuse(400, "The request could not be read.")
    }
    if (isHoneypotTripped(payload)) {
      return Response.json({ ok: true })
    }
    const data = parse(payload)
    const errors = validate(data)
    if (Object.keys(errors).length > 0) {
      return Response.json({ ok: false, errors }, { status: 422 })
    }
    try {
      await send(data)
    } catch {
      return refuse(502, "The message could not be delivered.")
    }
    return Response.json({ ok: true })
  }
}
