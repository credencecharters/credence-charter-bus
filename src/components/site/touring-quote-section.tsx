import { Phone } from "lucide-react"

import { touringQuoteLink } from "@/config/nav"
import { siteConfig } from "@/config/site"
import { touringPrep } from "@/data/touring"
import { Button } from "@/components/ui/button"
import { FormSection } from "@/components/site/form-section"
import { TouringForm } from "@/components/site/touring-form"

function TouringQuoteSection({
  vehicle,
  className,
}: {
  vehicle?: string
  className?: string
}) {
  return (
    <FormSection
      id={touringQuoteLink.id}
      title="Request a touring quote"
      lede="Only your name, phone number, and email are required. Fill in what you know and we will ask about the rest."
      className={className}
      checklist={{ title: "Helpful to have ready", items: touringPrep }}
      aside={
        <Button asChild variant="outline" size="lg" className="mt-8">
          <a href={`tel:${siteConfig.phone.tel}`}>
            <Phone />
            {siteConfig.phone.display}
          </a>
        </Button>
      }
    >
      <TouringForm vehicle={vehicle} />
    </FormSection>
  )
}

export { TouringQuoteSection }
