import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { touringQuoteLink } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { getTouringVehicle, touringVehicles } from "@/data/touring";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { BulletList } from "@/components/ui/bullet-list";
import { Button } from "@/components/ui/button";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { DetailPageHeader } from "@/components/site/detail-page-header";
import { FleetGallery } from "@/components/site/fleet-gallery";
import { SpecCard } from "@/components/site/spec-card";
import { TouringQuoteSection } from "@/components/site/touring-quote-section";

type Props = {
  params: Promise<{ vehicle: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return touringVehicles.map((vehicle) => ({ vehicle: vehicle.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = getTouringVehicle((await params).vehicle);
  if (!vehicle) return {};
  return pageMetadata({
    title: `${vehicle.vehicleName} Rental — ${vehicle.capacity}`,
    description: vehicle.short,
    path: `/touring/${vehicle.slug}`,
    ogImage: { url: vehicle.images[0].src, alt: vehicle.images[0].alt },
  });
}

export default async function TouringVehiclePage({ params }: Props) {
  const vehicle = getTouringVehicle((await params).vehicle);
  if (!vehicle) notFound();

  const { about, checks, detailImages, options, related } = vehicle;
  const path = `/touring/${vehicle.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Touring", path: "/touring" },
          { name: vehicle.name, path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: `${vehicle.vehicleName} Rental`,
          description: vehicle.short,
          path,
          image: `${siteConfig.url}${vehicle.images[0].src}`,
        })}
      />

      <Section>
        <Container>
          <DetailPageHeader
            backHref="/touring"
            backLabel="All touring vehicles"
            eyebrow={vehicle.capacity}
            title={vehicle.name}
            lede={vehicle.short}
          />
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
            <FleetGallery
              images={vehicle.images}
              label={vehicle.name}
              frame="standard"
              sizes="(min-width: 1024px) 65vw, 100vw"
            />
            <SpecCard
              title="At a glance"
              rows={vehicle.specs}
              tagGroups={vehicle.highlights}
            >
              <Button asChild size="lg" className="mt-4 w-full">
                <a href={`#${touringQuoteLink.id}`}>{touringQuoteLink.label}</a>
              </Button>
            </SpecCard>
          </div>
        </Container>
      </Section>

      <Section className="bg-secondary">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <SectionHeading title={about.title} />
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg">
                {paragraph}
              </p>
            ))}
            <p className="mt-6">
              {related.lead}{" "}
              <Link
                href={related.href}
                className="font-semibold text-primary underline underline-offset-4 hover:text-accent-deep"
              >
                {related.label}
              </Link>
            </p>
            <h3 className="mt-10 text-2xl text-primary">Ideal for</h3>
            <BulletList
              items={vehicle.idealFor.map((use) => ({
                key: use,
                content: use,
              }))}
            />
          </div>
          <div className="divide-y divide-border self-start rounded-xl bg-card px-6 ring-1 ring-border sm:px-8">
            {vehicle.uses.map((use) => (
              <div key={use.title} className="py-7">
                <h3 className="text-xl text-primary">{use.title}</h3>
                <p className="mt-2 text-muted-foreground">{use.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title={vehicle.equipmentTitle} />
          <div
            className={cn(
              "mt-10 grid gap-10 md:grid-cols-2",
              detailImages && "lg:grid-cols-[1fr_1fr_18rem]",
            )}
          >
            {vehicle.equipment.map((group) => (
              <div key={group.title}>
                <h3 className="text-xl text-primary">{group.title}</h3>
                <CheckList
                  items={group.items}
                  className="mt-5 flex flex-col gap-3"
                />
              </div>
            ))}
            {detailImages ? (
              <div
                className={cn(
                  "grid gap-5 self-start sm:grid-cols-2 max-lg:md:col-span-2 lg:grid-cols-1",
                  detailImages.length > 1 && "grid-cols-2",
                )}
              >
                {detailImages.map((image) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={750}
                    sizes="(min-width: 1024px) 324px, 50vw"
                    className={cn(
                      "aspect-4/5 w-full rounded-xl object-cover",
                      detailImages.length > 1 && "lg:aspect-square",
                    )}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      {options ? (
        <Section className="bg-secondary">
          <Container>
            <SectionHeading title={options.title} />
            <ul
              className={cn(
                "mt-10 grid gap-6",
                options.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
              )}
            >
              {options.items.map((option) => (
                <li
                  key={option.title}
                  className="overflow-hidden rounded-xl bg-card ring-1 ring-border"
                >
                  {option.image ? (
                    <Image
                      src={option.image.src}
                      alt={option.image.alt}
                      width={960}
                      height={640}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="aspect-3/2 w-full object-cover"
                    />
                  ) : null}
                  <div className="p-6">
                    <h3 className="text-xl text-primary">{option.title}</h3>
                    {option.capacity ? (
                      <p className="mt-1 font-semibold">{option.capacity}</p>
                    ) : null}
                    <p className="mt-3 text-muted-foreground">{option.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            {checks ? (
              <>
                <h3 className="mt-14 text-2xl text-primary">{checks.title}</h3>
                <CheckList
                  items={checks.items}
                  className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2"
                />
              </>
            ) : null}
          </Container>
        </Section>
      ) : null}

      <TouringQuoteSection
        vehicle={vehicle.quoteVehicle}
        className={options ? undefined : "bg-secondary"}
      />
    </>
  );
}
