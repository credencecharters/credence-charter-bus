import Image from "next/image";
import Link from "next/link";

import { touringQuoteLink } from "@/config/nav";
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
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { FaqGrid } from "@/components/site/faq-grid";
import { PhotoCard } from "@/components/site/photo-card";
import { TouringQuoteSection } from "@/components/site/touring-quote-section";

const title = "Tour Bus Rental: Entertainer Coaches, Star Coaches & RVs";
const description =
  "Rent a tour bus for your band or crew: entertainer coaches, star coaches, Class A, B, and C RVs, and enclosed equipment trailers. Request a touring quote.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/touring",
  ogImage: {
    url: "/touring/entertainer-coach-exterior.webp",
    alt: "Dark gray entertainer coach parked under a cloudy sky",
    width: 1700,
    height: 1134,
  },
});

const interiors = [
  {
    src: "/touring/entertainer-coach-lounge.webp",
    alt: "Front lounge of an entertainer coach with tan leather sofas",
  },
  {
    src: "/touring/star-coach-salon.webp",
    alt: "Star coach salon with gray leather sofas and a light floor",
  },
  {
    src: "/touring/entertainer-coach-bunks.webp",
    alt: "Aisle of an entertainer coach with curtained bunks on both sides",
  },
  {
    src: "/touring/star-coach-stateroom.webp",
    alt: "Star coach stateroom with a large bed and gray wood walls",
  },
  {
    src: "/touring/entertainer-coach-kitchen.webp",
    alt: "Entertainer coach kitchen with a sofa, sink, microwave, and refrigerator",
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

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
            <SectionHeading
              as="h1"
              title="Tour buses for artists, bands, and crews"
              lede="Coaches you can sleep in, RVs for small crews, and trailers for the gear. Tell us the dates and we will plan the vehicles."
            />
            <Button asChild size="lg">
              <a href={`#${touringQuoteLink.id}`}>{touringQuoteLink.label}</a>
            </Button>
          </div>
          <div className="mt-12 grid gap-x-7 gap-y-11 md:grid-cols-2">
            {touringVehicles.map((vehicle) => (
              <PhotoCard
                key={vehicle.slug}
                as="h2"
                href={`/touring/${vehicle.slug}`}
                image={vehicle.images[0]}
                title={vehicle.name}
                meta={vehicle.capacity}
                summary={vehicle.short}
                frameClassName="aspect-3/2"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ))}
          </div>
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
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={1200}
                height={800}
                sizes={
                  index < 2
                    ? "(min-width: 768px) 50vw, 100vw"
                    : "(min-width: 768px) 33vw, 50vw"
                }
                className={cn(
                  "aspect-3/2 w-full rounded-xl object-cover",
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
          <Image
            src="/touring/concert-sound-crew.webp"
            alt="Two sound engineers at a mixing desk facing a concert stage"
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-4/3 w-full rounded-xl object-cover lg:aspect-4/5"
          />
          <div>
            <SectionHeading title="Who we take on tour" />
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {touringTrips.map((trip) => (
                <div key={trip.title}>
                  <h3 className="text-xl text-primary">{trip.title}</h3>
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
          <Image
            src="/touring/trailer-ramp-open.webp"
            alt="Black enclosed trailer with the rear ramp down and the side door open"
            width={960}
            height={720}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-4/3 w-full rounded-xl object-cover max-lg:order-first"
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
