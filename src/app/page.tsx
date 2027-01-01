import { siteConfig } from "@/config/site";
import { JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { withPreview } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/data/services";
import { CabinsSection } from "@/components/site/cabins-section";
import { CtaBand } from "@/components/site/cta-band";
import { DestinationGuidesSection } from "@/components/site/destination-guides-section";
import { Hero } from "@/components/site/hero";
import { HomeCoachesSection } from "@/components/site/home-coaches-section";
import { HomeFaqSection } from "@/components/site/home-faq-section";
import { HomeTouringSection } from "@/components/site/home-touring-section";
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
      <HomeCoachesSection />
      <CabinsSection />
      <ServicesPanel
        services={services.map(({ slug, name, image }) => ({
          slug,
          name,
          image: withPreview(image),
        }))}
      />
      <HomeTouringSection />
      <DestinationGuidesSection />
      <HowItWorksSection className="pt-0 sm:pt-0 lg:pt-0" />
      <ReviewsSection />
      <HomeFaqSection />
      <CtaBand />
    </>
  );
}
