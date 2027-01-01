"use client"

import Link from "next/link"

import { readQuoteDraft, saveQuoteDraft } from "@/lib/quote-draft"
import { Button } from "@/components/ui/button"

function VehicleQuoteLink({
  slug,
  name,
  ...props
}: { slug: string; name: string } & Pick<
  React.ComponentProps<typeof Button>,
  "size" | "variant"
>) {
  return (
    <Button asChild {...props}>
      <Link
        href="/quote"
        aria-label={`Get a quote for ${name}`}
        onClick={() => saveQuoteDraft({ ...readQuoteDraft(), vehicle: slug })}
      >
        Get a Quote
      </Link>
    </Button>
  )
}

export { VehicleQuoteLink }
