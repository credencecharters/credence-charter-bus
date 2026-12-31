import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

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
        src="/hero/blue-ridge-parkway.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[50%_62%]"
      />
      <div className="absolute inset-0 bg-linear-to-r from-primary-deep/95 via-primary-deep/65 to-primary-deep/10 max-lg:from-primary-deep/85 max-lg:to-primary-deep/60" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-primary-deep to-transparent" />
      <Container className="relative flex flex-col items-start justify-center py-16 sm:py-20 lg:min-h-[34rem]">
        <h2 className="max-w-2xl text-[2rem] leading-[1.08] text-primary-foreground sm:text-4xl lg:text-[3.2rem]">
          {title}
        </h2>
        <p className="mt-5 max-w-xl text-base text-pretty text-primary-foreground sm:text-lg">
          {lede}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Button asChild size="lg" variant="light">
            <Link href="/quote">
              Get a Free Quote
              <ArrowRight />
            </Link>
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
