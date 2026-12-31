import Link from "next/link";

import { touringQuoteLink } from "@/config/nav";
import { fleetCategories } from "@/data/fleet";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { HowItWorksSection } from "@/components/site/how-it-works-section";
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
  image: images.exterior,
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
      <section className="bg-primary-deep text-primary-foreground">
        <Container className="pt-10 pb-24 sm:pt-12 lg:pt-14 lg:pb-28">
          <h1 className="text-[2rem] leading-[1.08] sm:text-[2.6rem] lg:text-[3rem]">
            Get a free charter bus quote
          </h1>
          <p className="mt-4 max-w-3xl text-base text-pretty text-primary-foreground/85 sm:text-lg">
            Tell us the trip. A coordinator matches the vehicle to your group and
            sends you the price. Touring with a band or crew?{" "}
            <Link
              href={touringQuoteLink.href}
              className="font-semibold text-primary-foreground underline underline-offset-4"
            >
              Use the touring quote form
            </Link>
          </p>
          <CheckList
            items={reassurances}
            className="mt-6 flex flex-col gap-2 lg:flex-row lg:gap-x-10 [&_svg]:text-accent"
          />
        </Container>
      </section>
      <section className="flow-root bg-secondary pb-14 sm:pb-16 lg:pb-24">
        <Container className="relative -mt-14 lg:-mt-16">
          <QuoteForm vehicles={vehicles} />
        </Container>
      </section>
      <HowItWorksSection />
    </>
  );
}
