import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"

/** For dark grounds. A child replaces the quote button. */
function QuoteActions({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
      {children ?? (
        <Button asChild size="lg" variant="light">
          <Link href="/quote">
            Get a Free Quote
            <ArrowRight />
          </Link>
        </Button>
      )}
      <Button asChild size="lg" variant="outline-light">
        <a href={`tel:${siteConfig.phone.tel}`}>
          <Phone />
          {siteConfig.phone.display}
        </a>
      </Button>
    </div>
  )
}

export { QuoteActions }
