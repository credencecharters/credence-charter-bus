import Link from "next/link"
import { Plus } from "lucide-react"

import { homeFaqItems } from "@/data/faq"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"

function HomeFaqSection() {
  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <SectionHeading size="display" title="Before you book" />
          <Button asChild variant="outline" size="lg" className="mt-8">
            <Link href="/faq">Read every question</Link>
          </Button>
        </div>
        <div>
          {homeFaqItems.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group border-b border-border"
            >
              <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus
                  aria-hidden="true"
                  className="size-6 shrink-0 text-primary transition-transform duration-150 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-lg text-pretty text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export { HomeFaqSection }
