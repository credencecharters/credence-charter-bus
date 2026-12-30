import { Phone } from "lucide-react"

import { touringQuoteLink } from "@/config/nav"
import { siteConfig } from "@/config/site"
import { touringPrep } from "@/data/touring"
import { Button } from "@/components/ui/button"
import { CheckList } from "@/components/ui/check-list"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { TouringForm } from "@/components/site/touring-form"
import { cn } from "@/lib/utils"

function TouringQuoteSection({
  vehicle,
  className,
}: {
  vehicle?: string
  className?: string
}) {
  return (
    <Section
      id={touringQuoteLink.id}
      className={cn("scroll-mt-20", className)}
    >
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-32">
          <SectionHeading
            title="Request a touring quote"
            lede="Only your name, phone number, and email are required. Fill in what you know and we will ask about the rest."
          />
          <h3 className="mt-8 text-xl text-primary">Helpful to have ready</h3>
          <CheckList
            items={touringPrep}
            className="mt-4 flex flex-col gap-3"
          />
          <Button asChild variant="outline" size="lg" className="mt-8">
            <a href={`tel:${siteConfig.phone.tel}`}>
              <Phone />
              {siteConfig.phone.display}
            </a>
          </Button>
        </div>
        <TouringForm vehicle={vehicle} />
      </Container>
    </Section>
  )
}

export { TouringQuoteSection }
