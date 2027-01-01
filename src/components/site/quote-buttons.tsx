import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"

/** For light grounds. `QuoteActions` is the version for dark ones. */
function QuoteButtons() {
  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      <Button asChild size="lg">
        <Link href="/quote">
          Get a Free Quote
          <ArrowRight />
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <a href={`tel:${siteConfig.phone.tel}`}>
          <Phone />
          {siteConfig.phone.display}
        </a>
      </Button>
    </div>
  )
}

export { QuoteButtons }
