import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { siteConfig } from "@/config/site";
import { getFleetCategory } from "@/data/fleet";
import { getService, services } from "@/data/services";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { FleetGrid } from "@/components/site/fleet-grid";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: service.short,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedFleet = service.relatedFleetSlugs
    .map(getFleetCategory)
    .filter((category) => category !== undefined);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: service.short,
          path: `/services/${service.slug}`,
          image: `${siteConfig.url}${service.image.src}`,
        })}
      />
      <PageHero
        trail={[{ label: "Services", href: "/services" }]}
        title={service.name}
        lede={service.short}
        image={service.scene}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            {service.intro.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg first:mt-0">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="self-start rounded-xl bg-secondary p-6 sm:p-8">
            <h2 className="text-2xl">What we handle</h2>
            <CheckList
              items={service.whatWeHandle}
              className="mt-5 flex flex-col gap-3"
            />
          </div>
        </Container>
      </Section>
      <Section className="bg-secondary">
        <Container>
          <SectionHeading
            title={`Popular choices for ${service.name.toLowerCase()}`}
          />
          <FleetGrid categories={relatedFleet} />
        </Container>
      </Section>
      <CtaBand
        title={`Planning ${service.name.toLowerCase()}?`}
        lede="Tell us about your group and we'll send back a clear, itemized quote, usually the same day."
      />
    </>
  );
}
