import Link from "next/link";

import { touringQuoteLink } from "@/config/nav";
import { scenery } from "@/data/scenery";
import {
  touringBookingOptions,
  touringFaqs,
  touringTrips,
  touringVehicles,
} from "@/data/touring";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  JsonLd,
  webPageJsonLd,
} from "@/lib/jsonld";
import { withPreview } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { FaqGrid } from "@/components/site/faq-grid";
import { PageHero } from "@/components/site/page-hero";
import { Photo } from "@/components/site/photo";
import { QuoteActions } from "@/components/site/quote-actions";
import { TouringQuoteSection } from "@/components/site/touring-quote-section";
import { TouringVehicleCard } from "@/components/site/vehicle-card";

const title = "Tour Bus Rental: Entertainer Coaches, Star Coaches & RVs";
const description =
  "Rent a tour bus for your band or crew: entertainer coaches, star coaches, Class A, B, and C RVs, and enclosed equipment trailers. Request a touring quote.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/touring",
  ogImage: {
    url: "/touring/star-silver.webp",
    alt: "Silver star coach parked beside tall trees",
    width: 1800,
    height: 1202,
  },
});

const interiors = [
  {
    src: "/touring/entertainer-front-lounge.webp",
    alt: "Front lounge of an entertainer coach with black leather sofas and a table",
  },
  {
    src: "/touring/star-lounge.webp",
    alt: "Star coach lounge with a leather sofa, recliner, and screen",
  },
  {
    src: "/touring/entertainer-bunk-aisle.webp",
    alt: "Aisle of an entertainer coach with curtained bunks on both sides",
  },
  {
    src: "/touring/star-bedroom.webp",
    alt: "Star coach bedroom with a large bed and a wall screen",
  },
  {
    src: "/touring/entertainer-rear-seating.webp",
    alt: "Rear lounge of an entertainer coach with a wraparound sofa, table, and two screens",
  },
];

export default function TouringPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: title,
          description,
          path: "/touring",
          breadcrumbPath: "/touring",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Touring", path: "/touring" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          touringVehicles.map((vehicle) => ({
            name: vehicle.name,
            path: `/touring/${vehicle.slug}`,
          })),
        )}
      />
      <JsonLd data={faqJsonLd("/touring", touringFaqs)} />

      <PageHero
        title="Tour buses for artists, bands, and crews"
        lede="Coaches you can sleep in, RVs for small crews, and trailers for the gear. Tell us the dates and we will plan the vehicles."
        image={scenery.canyonRoadDusk}
      >
        <QuoteActions>
          <Button asChild size="lg" variant="light">
            <a href={`#${touringQuoteLink.id}`}>{touringQuoteLink.label}</a>
          </Button>
        </QuoteActions>
      </PageHero>

      <Section>
        <Container>
          <ul className="grid gap-7 md:grid-cols-2">
            {touringVehicles.map((vehicle) => (
              <li key={vehicle.slug} className="flex">
                <TouringVehicleCard vehicle={vehicle} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="bg-secondary">
        <Container>
          <SectionHeading
            title="Sleep, eat, and rest on the road"
            lede="These rooms are from an entertainer coach and a star coach. Layouts differ, so your quote confirms what your coach has."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-6">
            {interiors.map((image, index) => (
              <Photo
                key={image.src}
                {...withPreview(image)}
                width={1200}
                height={800}
                sizes={
                  index < 2
                    ? "(min-width: 768px) 50vw, 100vw"
                    : "(min-width: 768px) 33vw, 50vw"
                }
                className={cn(
                  "aspect-3/2 w-full rounded-xl",
                  index < 2 ? "md:col-span-3" : "md:col-span-2",
                  index === 0 && "col-span-2",
                )}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Photo
            {...withPreview({
              src: "/touring/live-bass-player.webp",
              alt: "Bass player and drummer performing on a stage",
            })}
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-4/3 w-full rounded-xl lg:aspect-4/5"
          />
          <div>
            <SectionHeading title="Who we take on tour" />
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {touringTrips.map((trip) => (
                <div key={trip.title}>
                  <h3 className="text-xl">{trip.title}</h3>
                  <p className="mt-2 text-muted-foreground">{trip.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-8">
              Moving a crowd as well?{" "}
              <Link
                href="/fleet"
                className="font-semibold text-primary underline underline-offset-4 hover:text-accent-deep"
              >
                See the passenger fleet
              </Link>
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-secondary">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title="Four ways to book" />
            <dl className="mt-6 divide-y divide-border">
              {touringBookingOptions.map((option) => (
                <div key={option.title} className="py-5">
                  <dt className="font-heading text-xl text-primary">
                    {option.title}
                  </dt>
                  <dd className="mt-2 text-muted-foreground">{option.body}</dd>
                </div>
              ))}
            </dl>
            <Button asChild variant="outline" size="lg" className="mt-4">
              <Link href="/touring/equipment-trailers">See the trailers</Link>
            </Button>
          </div>
          <Photo
            {...withPreview({
              src: "/touring/trailer-behind-van.webp",
              alt: "White enclosed trailer behind a black van, with mountains in the distance",
              position: "8% 50%",
            })}
            width={960}
            height={720}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-4/3 w-full rounded-xl max-lg:order-first"
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Touring questions" />
          <FaqGrid faqs={touringFaqs} />
        </Container>
      </Section>

      <TouringQuoteSection className="bg-secondary" />
    </>
  );
}
