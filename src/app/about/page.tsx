import { siteConfig } from "@/config/site";
import { scenery } from "@/data/scenery";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { withPreview } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Photo } from "@/components/site/photo";
import { PhotoCard } from "@/components/site/photo-card";
import { QuoteActions } from "@/components/site/quote-actions";
import { StatsBand } from "@/components/site/stats-band";

const description =
  "Credence Charter Bus arranges group transportation in all 50 states: charter buses and touring coaches, licensed drivers, and itemized quotes.";

export const metadata = pageMetadata({
  title: "About Us",
  description,
  path: "/about",
});

const offers = [
  {
    href: "/fleet",
    title: "Charter buses",
    summary:
      "Motor coaches, mini buses, vans, and cars with a professional driver, for weddings, company events, school trips, and airport transfers.",
    image: {
      src: "/fleet/motor-coach-white.webp",
      alt: "White motor coach with dark windows, seen from the front",
    },
  },
  {
    href: "/touring",
    title: "Touring coaches",
    summary:
      "Sleeper coaches and RVs for artists, bands, and crews who live on the road between shows, plus trailers for the gear.",
    image: {
      src: "/touring/entertainer-blue.webp",
      alt: "Blue and silver entertainer coach seen from the front corner",
    },
  },
];

const values = [
  {
    title: "Safety before schedule",
    body: "Every driver is licensed, vetted, and rested. Every vehicle is inspected and maintained on a fixed program. We'd rather tell you a hard truth about timing than cut a corner.",
  },
  {
    title: "Straight answers",
    body: "Our quotes are itemized. If fuel, tolls, or driver lodging apply, you see them before you sign.",
  },
  {
    title: "Reachable, start to finish",
    body: "You get one coordinator from first call to final drop-off, and a dispatch line that answers around the clock. No phone trees, no ticket numbers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "AboutPage",
          name: "About Us",
          description,
          path: "/about",
          breadcrumbPath: "/about",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        title="Dependable charter buses and touring"
        lede="Buses, mini buses, and vans for group travel, and sleeper coaches for bands and crews, in all 50 states."
        image={scenery.silverCoach}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
          <SectionHeading title="Two ways to travel with us" />
          <div className="mt-10 grid gap-x-7 gap-y-10 md:grid-cols-2">
            {offers.map((offer) => (
              <PhotoCard
                key={offer.href}
                sizes="(min-width: 768px) 50vw, 100vw"
                {...offer}
              />
            ))}
          </div>
        </Container>
      </Section>
      <Section className="bg-secondary">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4 text-lg">
            <p>
              Booking a bus shouldn&apos;t feel like a gamble. Too many groups
              have stories about vague quotes, unreachable dispatchers, or a
              vehicle that didn&apos;t match the photos. We built {siteConfig.name}{" "}
              to be the company those stories aren&apos;t about.
            </p>
            <p>
              Our network pairs well-maintained vehicles with professional,
              courteous drivers in cities across the country. Whether
              it&apos;s a church retreat, a corporate shuttle that runs every
              quarter, a wedding weekend with three venues, or a band on tour,
              the same promise applies: a clear quote up front, a clean vehicle on
              time, and a human being on the phone whenever you need one.
            </p>
          </div>
          <Photo
            {...withPreview({
              src: "/services/coach-passengers.webp",
              alt: "Passengers in blue and tan leather seats on a coach",
            })}
            width={1800}
            height={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-3/2 w-full rounded-xl ring-1 ring-foreground/10"
          />
        </Container>
      </Section>
      <StatsBand />
      <Section>
        <Container>
          <SectionHeading title="Three promises on every trip" />
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t-2 border-primary pt-6">
                <h3 className="text-xl lg:text-2xl">{value.title}</h3>
                <p className="mt-3 text-muted-foreground">{value.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
