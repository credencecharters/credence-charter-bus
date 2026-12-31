import Link from "next/link";

import { fleetCategories } from "@/data/fleet";
import { touringVehicles } from "@/data/touring";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";
import {
  FleetVehicleCard,
  TouringVehicleCard,
} from "@/components/site/vehicle-card";
import { VehicleFilter } from "@/components/site/vehicle-filter";

export const metadata = pageMetadata({
  title: "Charter Bus Rental Fleet — Coaches, Mini Buses & Vans",
  description:
    "Motor coaches, coach buses, mini buses, sprinter vans, party buses, limousines, SUVs, and sedans — every charter bus rental includes a professional driver and a clear, itemized quote.",
  path: "/fleet",
});

const seatedGroups = [
  {
    title: "Coaches and buses",
    slugs: ["motor-coaches", "coach-buses", "mini-buses", "school-buses"],
  },
  { title: "Vans and party buses", slugs: ["sprinter-vans", "party-buses"] },
  { title: "Limos and cars", slugs: ["limousines", "suvs", "sedans"] },
];

const groups = [
  ...seatedGroups.map(({ title, slugs }, groupIndex) => ({
    title,
    cards: fleetCategories
      .filter((category) => slugs.includes(category.slug))
      .map((category, index) => ({
        key: category.slug,
        card: (
          <FleetVehicleCard
            category={category}
            eager={groupIndex === 0 && index < 2}
          />
        ),
      })),
  })),
  {
    title: "Touring vehicles",
    cards: touringVehicles.map((vehicle) => ({
      key: vehicle.slug,
      card: <TouringVehicleCard vehicle={vehicle} />,
    })),
  },
];

export default function FleetPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: "Charter Bus Rental Fleet — Coaches, Mini Buses & Vans",
          description:
            "Motor coaches, coach buses, mini buses, sprinter vans, party buses, limousines, SUVs, and sedans — every charter bus rental includes a professional driver and a clear, itemized quote.",
          path: "/fleet",
          breadcrumbPath: "/fleet",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          [
            ...fleetCategories.map((category) => ({
              name: category.name,
              path: `/fleet/${category.slug}`,
            })),
            ...touringVehicles.map((vehicle) => ({
              name: vehicle.name,
              path: `/touring/${vehicle.slug}`,
            })),
          ],
        )}
      />
      <PageHero
        title="Vehicles for every group size"
        lede="Buses, vans, and cars with a licensed professional driver, plus sleeper coaches and RVs for life on tour. Every quote is itemized."
        image={{
          src: "/fleet/motor-coach-exterior.webp",
          alt: "White motor coach parked beside a row of trees",
          position: "0% 50%",
        }}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
          <VehicleFilter groups={groups} />
          <div className="mt-16 rounded-xl bg-secondary p-6 sm:p-8">
            <p>
              When you search for <strong>charter bus rental near me</strong>,
              what you need is a company that already works where you are. We
              serve{" "}
              <Link
                href="/locations"
                className="font-semibold text-primary underline underline-offset-4"
              >
                all 50 states
              </Link>{" "}
              and plan every trip from your pickup city. Large groups travel in
              a <strong>luxury charter bus</strong>{" "}
              with reclining seats, Wi-Fi, and an on-board restroom; smaller
              parties ride mini buses, sprinter vans, SUVs, or sedans. However
              far you&apos;re going, a coordinator plans the reservation and a
              vetted professional drives it.
            </p>
          </div>
        </Container>
      </Section>
      <CtaBand title="Not sure which vehicle fits?" lede="Tell us your group size and route — we'll recommend the right option and send a clear, itemized quote." />
    </>
  );
}
