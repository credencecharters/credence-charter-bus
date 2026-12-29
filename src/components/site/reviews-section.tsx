import Link from "next/link"

import { featuredReviews } from "@/data/reviews"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { ReviewGrid } from "@/components/site/review-card"

function ReviewsSection() {
  return (
    <Section className="bg-secondary">
      <Container>
        <SectionHeading size="display" title="From people who rode with us" />
        <div className="mt-12">
          <ReviewGrid reviews={featuredReviews} columns={3} />
        </div>
        <Button asChild variant="outline" size="lg" className="mt-8">
          <Link href="/reviews?view=all">Read all customer reviews</Link>
        </Button>
      </Container>
    </Section>
  )
}

export { ReviewsSection }
