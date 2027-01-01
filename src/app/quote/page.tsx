import Link from "next/link";

import { touringQuoteLink } from "@/config/nav";
import { fleetCategories } from "@/data/fleet";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { withPreview } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { HowItWorksSection } from "@/components/site/how-it-works-section";
import { PageHero } from "@/components/site/page-hero";
import { QuoteForm } from "@/components/site/quote-form";

export const metadata = pageMetadata({
  title: "Get a Free Charter Bus Quote",
  description:
    "Request a free charter bus rental quote — group size, dates, and route are all we need. Clear, itemized pricing, usually the same day.",
  path: "/quote",
});

const reassurances = [
  "Free, with no obligation",
  "Itemized, so you see what you pay for",
  "A reply within one business day",
];

const vehicles = fleetCategories.map(({ slug, name, capacity, images }) => ({
  slug,
  name,
  capacity,
  image: withPreview(images.exterior),
}));

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Get a Free Charter Bus Quote",
          description:
            "Request a free charter bus rental quote — group size, dates, and route are all we need. Clear, itemized pricing, usually the same day.",
          path: "/quote",
          breadcrumbPath: "/quote",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Get a Quote", path: "/quote" },
        ])}
      />
      <PageHero
        overlap
        title="Get a free charter bus quote"
        lede={
          <>
            Tell us the trip. A coordinator matches the vehicle to your group and
            sends you the price. Touring with a band or crew?{" "}
            <Link
              href={touringQuoteLink.href}
              className="font-semibold text-primary-foreground underline underline-offset-4"
            >
              Use the touring quote form
            </Link>
          </>
        }
      >
        <CheckList
          items={reassurances}
          className="flex flex-col gap-2 lg:flex-row lg:gap-x-10 [&_svg]:text-accent"
        />
      </PageHero>
      <Section className="flow-root bg-secondary pt-0 sm:pt-0 lg:pt-0">
        <Container className="relative -mt-14 lg:-mt-16">
          <QuoteForm vehicles={vehicles} />
        </Container>
      </Section>
      <HowItWorksSection />
    </>
  );
}
