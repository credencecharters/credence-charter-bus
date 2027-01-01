import Link from "next/link";

import { citiesOfState, states, statesByRegion } from "@/data/locations";
import { networkSummary } from "@/data/network";
import { scenery } from "@/data/scenery";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { NetworkHubs } from "@/components/site/network-hubs";
import { NetworkMap } from "@/components/site/network-map";
import { NetworkSummary } from "@/components/site/network-summary";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";

/** All 16,397 cities on one page made it 4.5 MB. */
const CITIES_PER_STATE = 8;

export const metadata = pageMetadata({
  title: "Charter Bus Rentals by Location",
  description:
    "Charter bus rental in all 50 states — coaches, minibuses, and Sprinter vans, 10–56 passengers, driver included. Choose your state to find local service.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: "Charter Bus Rentals by Location",
          description:
            "Find charter bus, mini bus, and sprinter van rentals near you. Credence Charter Bus serves cities in all 50 states with licensed drivers and itemized quotes.",
          path: "/locations",
          breadcrumbPath: "/locations",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          states.map((state) => ({ name: state.name, path: `/locations/${state.slug}` })),
        )}
      />
      <PageHero
        title="Door-to-door charter service across all 50 states"
        lede={`Our ${networkSummary.hubs} operations hubs are drawn from the ${networkSummary.cities.toLocaleString(
          "en-US"
        )} cities we serve, grouped so that every region has coverage close by. Wherever your group starts, there is a hub within reach.`}
        image={scenery.mountRushmoreFlags}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
          <NetworkMap />
          <NetworkSummary />
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading
            title="Operations hubs by region"
            lede="Each hub anchors the cities around it. Open one to see fleet, pricing, and pickup details for that area."
          />
          <NetworkHubs />
        </Container>
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <SectionHeading
            title="Browse cities by state"
            lede="The largest cities in each state are listed here. Open a state to see every city we serve there. Don't see yours yet? We arrange trips in all 50 states — call us and we'll set it up."
          />
          <div className="mt-10 flex flex-col gap-14">
            {statesByRegion().map((group) => (
              <div key={group.region}>
                <h3 className="text-2xl">
                  {group.region}
                </h3>
                <div className="mt-6 flex flex-col gap-6">
                  {group.states.map((state) => {
                    const stateCities = citiesOfState(state.slug);
                    return (
                      <Card key={state.slug}>
                        <CardContent>
                          <h4 className="text-lg">
                            <Link
                              href={`/locations/${state.slug}`}
                              prefetch={false}
                              className="inline-flex min-h-11 items-center hover:underline"
                            >
                              {state.name}
                            </Link>
                            <span className="ml-2 text-sm font-semibold text-muted-foreground">
                              {stateCities.length.toLocaleString("en-US")}{" "}
                              {stateCities.length === 1 ? "city" : "cities"} served
                            </span>
                          </h4>
                          <ul className="mt-2 grid gap-x-8 text-sm sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 [&_a:hover]:underline [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-primary">
                            {stateCities.slice(0, CITIES_PER_STATE).map((city) => (
                              <li key={city.slug}>
                                <Link
                                  href={`/locations/${state.slug}/${city.slug}`}
                                  prefetch={false}
                                >
                                  {`Charter Bus in ${city.name}, ${state.abbr}`}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          {stateCities.length > CITIES_PER_STATE && (
                            <Link
                              href={`/locations/${state.slug}`}
                              prefetch={false}
                              className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
                            >
                              See all {stateCities.length.toLocaleString("en-US")}{" "}
                              cities in {state.name}
                            </Link>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Based on city data from{" "}
            <a
              href="https://www.geonames.org/"
              rel="noopener"
              className="underline underline-offset-4 hover:text-foreground"
            >
              GeoNames
            </a>
            ,{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              rel="noopener"
              className="underline underline-offset-4 hover:text-foreground"
            >
              CC BY 4.0
            </a>
          </p>
        </Container>
      </Section>
      <CtaBand
        title="Traveling somewhere not listed?"
        lede="We arrange charters nationwide. Tell us your route and we'll cover it."
      />
    </>
  );
}
