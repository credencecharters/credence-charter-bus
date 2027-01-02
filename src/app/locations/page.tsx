import type { CSSProperties } from "react";
import Link from "next/link";

import { citiesOfStateAlphabetical, states, statesByRegion } from "@/data/locations";
import { networkSummary } from "@/data/network";
import { scenery } from "@/data/scenery";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { NetworkHubs } from "@/components/site/network-hubs";
import { NetworkSummary } from "@/components/site/network-summary";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";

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
          { order: "Ascending" },
        )}
      />
      <PageHero
        title="Door-to-door charter bus service across all 50 states"
        lede={`Our ${networkSummary.hubs} operations hubs are drawn from the ${networkSummary.cities.toLocaleString(
          "en-US"
        )} cities we serve, grouped so that every region has coverage close by. Wherever your group starts, there is a hub within reach.`}
        image={scenery.mountRushmoreBlueSky}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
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
            title="Browse every city we serve"
            lede="Charter bus rental in every city we serve, listed by state, with motor coaches, minibuses, and Sprinter vans for groups of up to 56. Open any one for fleet, pricing, and pickup details. Don't see yours yet? We arrange trips in all 50 states — call us and we'll set it up."
          />
          <div className="mt-10 flex flex-col gap-14">
            {statesByRegion().map((group) => (
              <div key={group.region}>
                <h3 className="text-2xl">
                  {group.region}
                </h3>
                <div className="mt-6 flex flex-col gap-6">
                  {group.states.map((state) => {
                    const stateCities = citiesOfStateAlphabetical(state.slug);
                    return (
                      <Card
                        key={state.slug}
                        className="city-panel"
                        style={
                          {
                            "--city-count": stateCities.length,
                          } as CSSProperties
                        }
                      >
                        <CardContent>
                          <h4 className="text-lg">
                            <Link
                              href={`/locations/${state.slug}`}
                              prefetch={false}
                              className="inline-flex min-h-11 items-center hover:underline"
                            >
                              {state.name}
                            </Link>{" "}
                            <span className="ml-1 text-sm font-semibold text-muted-foreground">
                              {stateCities.length.toLocaleString("en-US")}{" "}
                              {stateCities.length === 1 ? "city" : "cities"} served
                            </span>
                          </h4>
                          <ul className="mt-2 gap-x-8 text-sm columns-1 sm:columns-2 lg:columns-3 xl:columns-4 [&_a:hover]:underline [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-primary [&_li]:break-inside-avoid">
                            {stateCities.map((city) => (
                              <li key={city.slug}>
                                <a href={`/locations/${state.slug}/${city.slug}`}>
                                  {`Charter Bus in ${city.name}, ${state.abbr}`}
                                </a>
                              </li>
                            ))}
                          </ul>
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
