import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { BookingSteps } from "@/components/site/booking-steps"

function HowItWorksSection({
  lede,
  className,
}: {
  lede?: string
  className?: string
}) {
  return (
    <Section className={className}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHeading
          size="display"
          title="How booking works"
          lede={lede}
        />
        <BookingSteps />
      </Container>
    </Section>
  )
}

export { HowItWorksSection }
