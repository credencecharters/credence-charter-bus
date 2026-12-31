import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { citiesOfState, getState, locationsBuildConfig, states } from "@/data/locations";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";
import { StateCities } from "@/components/site/state-cities";

export const revalidate = 86400;

type Props = {
  params: Promise<{ state: string }>;
};

export function generateStaticParams() {
  return states.map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) return {};
  return pageMetadata({
    title: `Charter Bus Rental in ${state.name}`,
    description: `Charter bus rental across ${state.name} — coaches, minibuses, Sprinter vans, 10–56 passengers, driver included. Choose your city for local details.`,
    path: `/locations/${state.slug}`,
  });
}

export default async function StatePage({ params }: Props) {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) notFound();

  const pageOneCities = citiesOfState(state.slug).slice(
    0,
    locationsBuildConfig.stateCityPageSize
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: state.name, path: `/locations/${state.slug}` },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          pageOneCities.map((city) => ({
            name: city.name,
            path: `/locations/${state.slug}/${city.slug}`,
          })),
        )}
      />
      <PageHero
        trail={[{ label: "Locations", href: "/locations" }]}
        title={`Charter Bus Rental in ${state.name}`}
        lede={`From city shuttles to statewide tours, we pair ${state.name} groups with the right vehicle and a licensed professional driver. Pick your city below for local details.`}
        image={{
          src: "/fleet/charter-bus-exterior.webp",
          alt: "White charter bus parked in front of palm trees",
        }}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
          <StateCities state={state} page={1} />
        </Container>
      </Section>
      <CtaBand
        title={`Planning a trip in ${state.name}?`}
        lede="Tell us your route and headcount. Your itemized quote is free and usually ready the same day."
      />
    </>
  );
}
