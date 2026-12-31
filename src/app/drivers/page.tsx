import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { DriverForm } from "@/components/site/driver-form";
import { FormSection } from "@/components/site/form-section";
import { PageHero } from "@/components/site/page-hero";

export const metadata = pageMetadata({
  title: "Drive With Us",
  description:
    "Join the Credence Charter Bus driver team — competitive pay, a modern fleet, ongoing training, and routes across all 50 states. Apply online today.",
  path: "/drivers",
});

const benefits = [
  {
    title: "Competitive pay",
    detail: "Strong base compensation with bonus opportunities on top.",
  },
  {
    title: "See the country",
    detail: "Routes run nationwide — the windshield view changes every week.",
  },
  {
    title: "Modern, maintained fleet",
    detail: "You drive vehicles that are serviced on schedule, not on failure.",
  },
  {
    title: "Flexible scheduling",
    detail: "Full-time, part-time, and weekend arrangements to fit your life.",
  },
  {
    title: "Real support",
    detail:
      "Dispatch answers when you call, and safety training never stops.",
  },
  {
    title: "Room to grow",
    detail: "Senior routes, trainer roles, and operations paths for the long haul.",
  },
];

const requirements = [
  "Commercial Driver's License (CDL) with a passenger (P) endorsement",
  "Clean driving record with no major violations",
  "Prior commercial driving experience, preferred",
  "Ability to pass a DOT physical examination",
  "Courteous, customer-first professionalism",
  "Punctuality and dependability, every trip",
];

const training = [
  "Safety protocols and defensive driving",
  "Customer service for group travel",
  "Vehicle operation and daily inspection",
  "Route planning and navigation",
  "Emergency response procedures",
];

export default function DriversPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Drive With Us",
          description:
            "Join the Credence Charter Bus driver team — competitive pay, a modern fleet, ongoing training, and routes across all 50 states. Apply online today.",
          path: "/drivers",
          breadcrumbPath: "/drivers",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Drive With Us", path: "/drivers" },
        ])}
      />
      <PageHero
        title="Drive with Credence"
        lede="Our drivers are the reason groups come back. If you take pride in a safe, on-time, friendly trip, we'd like to meet you."
        image={{
          src: "/fleet/charter-bus-exterior.webp",
          alt: "White charter bus parked in front of palm trees",
        }}
      >
        <Button asChild size="lg" variant="light">
          <a href="#apply">Apply to drive</a>
        </Button>
      </PageHero>
      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <Card key={benefit.title}>
                <CardHeader>
                  <CardTitle>{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{benefit.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            title="Training that continues"
            lede="New drivers complete a full onboarding program, and refresher training keeps everyone current with regulations and best practices."
          />
          <CheckList items={training} className="flex flex-col gap-4 lg:pt-3" />
        </Container>
      </Section>
      <FormSection
        id="apply"
        title="Apply to drive"
        lede="Tell us about yourself and your experience behind the wheel. Our team reviews every application and responds about next steps."
        className="bg-secondary"
        checklist={{ title: "What we look for", items: requirements }}
      >
        <DriverForm />
      </FormSection>
    </>
  );
}
