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
      <Container>
        <SectionHeading size="display" title="How booking works" lede={lede} />
        <div className="mt-12">
          <BookingSteps />
        </div>
      </Container>
    </Section>
  )
}

export { HowItWorksSection }
