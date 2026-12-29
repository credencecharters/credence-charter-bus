import { Mail, Phone } from "lucide-react"

import { siteConfig } from "@/config/site"
import { Container } from "@/components/ui/container"

const contactLinkClass =
  "flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline sm:gap-2.5"

const iconClass = "size-4 shrink-0 text-accent max-[360px]:hidden sm:size-5"

function ContactBar() {
  return (
    <section
      aria-label="Contact details"
      className="bg-primary text-primary-foreground"
    >
      <Container className="flex items-center justify-between gap-3 text-[0.72rem] max-[360px]:text-[0.68rem] sm:py-0.5 sm:text-base">
        <a href={`tel:${siteConfig.phone.tel}`} className={contactLinkClass}>
          <Phone aria-hidden="true" className={iconClass} />
          {siteConfig.phone.display}
        </a>
        <a href={`mailto:${siteConfig.email}`} className={contactLinkClass}>
          <Mail aria-hidden="true" className={iconClass} />
          {siteConfig.email}
        </a>
      </Container>
    </section>
  )
}

export { ContactBar }
