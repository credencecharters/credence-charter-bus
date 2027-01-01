import { scenery } from "@/data/scenery";
import { services } from "@/data/services";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";
import { ServiceGrid } from "@/components/site/service-grid";

const groupsWeServe = [
  "Companies, banks, and hotels",
  "Schools, colleges, and universities",
  "Churches and nonprofit organizations",
  "Government offices and military units",
  "Sports teams and their fans",
  "Wedding parties and families",
  "Bands and touring crews",
];

export const metadata = pageMetadata({
  title: "Group Transportation Services",
  description:
    "Corporate travel, event transportation, airport transfers, sports teams, weddings, and school trips — group transportation with a dedicated coordinator.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: "Group Transportation Services",
          description:
            "Corporate travel, event transportation, airport transfers, sports teams, weddings, and school trips — group transportation with a dedicated coordinator.",
          path: "/services",
          breadcrumbPath: "/services",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          services.map((service) => ({ name: service.name, path: `/services/${service.slug}` })),
        )}
      />
      <PageHero
        title="Group transportation, handled end to end"
        lede="Whatever brings your group together, we plan the route, assign the right vehicle, and stay reachable from first pickup to final drop-off."
        image={scenery.redwoodHighway}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
          <ServiceGrid services={services} />
        </Container>
      </Section>
      <Section className="bg-secondary">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionHeading title="A private bus rental, planned around you" />
            <p className="mt-6 text-lg">
              Charter transportation means that the vehicle is yours for the
              trip. It leaves from the door you choose, at the time you choose,
              and carries only your passengers. You can hire a bus for a few
              hours, a weekend, or a season.
            </p>
            <p className="mt-5 text-lg">
              We provide private transportation services for groups of every
              size, from a sedan for 4 people to a charter coach for 56. Book a
              single airport run, a monthly shuttle, or a nationwide charter bus
              tour, and the same coordinator stays with you from the first call.
            </p>
            <p className="mt-5 text-lg">
              Each trip comes with a licensed professional driver and an
              itemized quote, so you can compare our bus rental prices with
              anyone else&apos;s, line by line.
            </p>
          </div>
          <div className="self-start rounded-xl bg-card p-6 ring-1 ring-border sm:p-8">
            <h2 className="text-2xl">Who we drive</h2>
            <CheckList
              items={groupsWeServe}
              className="mt-5 flex flex-col gap-3"
            />
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
