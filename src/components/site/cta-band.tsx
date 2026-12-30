import Image from "next/image"
import Link from "next/link"
import { Phone } from "lucide-react"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"

function CtaBand({
  title = "Where is your group going?",
  lede = "Send the date, the route, and the head count. We will send back an itemized quote.",
}: {
  title?: string
  lede?: string
}) {
  return (
    <section className="relative bg-primary-deep">
      <Image
        src="/hero/pacific-coast-curve.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/75 mix-blend-color" />
      <div className="absolute inset-0 bg-primary-deep/60" />
      <Container className="relative flex flex-col items-start justify-center py-16 sm:py-20 lg:min-h-[32rem]">
        <h2 className="max-w-4xl font-display text-4xl leading-[1.04] tracking-[-0.015em] text-primary-foreground sm:text-5xl lg:text-7xl">
          {title}
        </h2>
        <p className="mt-5 max-w-xl text-base text-pretty text-primary-foreground sm:text-lg">
          {lede}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Button asChild size="lg" variant="light">
            <Link href="/quote">Get a Free Quote</Link>
          </Button>
          <Button asChild size="lg" variant="outline-light">
            <a href={`tel:${siteConfig.phone.tel}`}>
              <Phone />
              {siteConfig.phone.display}
            </a>
          </Button>
        </div>
      </Container>
    </section>
  )
}

export { CtaBand }
