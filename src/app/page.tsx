import { siteConfig } from "@/config/site";
import { fleetCategories } from "@/data/fleet";
import { JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { DestinationGuidesSection } from "@/components/site/destination-guides-section";
import { FleetGrid } from "@/components/site/fleet-grid";
import { Hero } from "@/components/site/hero";
import { HomeFaqSection } from "@/components/site/home-faq-section";
import { HowItWorksSection } from "@/components/site/how-it-works-section";
import { ReviewsSection } from "@/components/site/reviews-section";
import { ServicesPanel } from "@/components/site/services-panel";
import { StatsBand } from "@/components/site/stats-band";

export const metadata = pageMetadata({
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
  description:
    "Charter bus, mini bus, and sprinter van rentals for groups of every size, serving all 50 states. Request a free quote or call to plan your trip.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: `${siteConfig.name} — ${siteConfig.tagline}`,
          description:
            "Charter bus, mini bus, and sprinter van rentals for groups of every size, serving all 50 states. Request a free quote or call to plan your trip.",
          path: "/",
        })}
      />
      <Hero />
      <StatsBand />
      <Section>
        <Container>
          <SectionHeading
            size="display"
            title="Choose by group size"
            lede="Nine vehicles, each with a professional driver."
          />
          <FleetGrid categories={fleetCategories} showSummary={false} />
        </Container>
      </Section>
      <ServicesPanel />
      <DestinationGuidesSection />
      <HowItWorksSection className="pt-0 sm:pt-0 lg:pt-0" />
      <ReviewsSection />
      <HomeFaqSection />
      <CtaBand />
    </>
  );
}
