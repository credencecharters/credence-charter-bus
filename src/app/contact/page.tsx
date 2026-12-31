import { type LucideIcon, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/site/contact-form";
import { CtaBand } from "@/components/site/cta-band";
import { FormSection } from "@/components/site/form-section";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Call, email, or request a quote — the Credence Charter Bus team answers around the clock.",
  path: "/contact",
});

function ContactRow({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4 py-5">
      <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
      <div className="min-w-0">
        <h3 className="text-xl">{title}</h3>
        <div className="mt-1 text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "ContactPage",
          name: "Contact Us",
          description:
            "Call, email, or request a quote — the Credence Charter Bus team answers around the clock.",
          path: "/contact",
          breadcrumbPath: "/contact",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHero
        title="Talk to a real person"
        lede="Our dispatch line answers 24/7. For trip planning, the fastest route to a price is a quote request — we usually respond the same day."
        image={{
          src: "/services/colleagues-boarding-mini-bus.webp",
          alt: "Colleagues boarding a black mini bus outside an office building",
        }}
      >
        <QuoteActions />
      </PageHero>
      <FormSection
        id="message"
        title="Send us a message"
        lede="Questions about a reservation, pricing, or anything else — send it here and a coordinator will write back within one business day."
        className="bg-secondary"
        aside={
          <ul className="mt-8 divide-y border-y">
            <ContactRow icon={Phone} title="By phone">
              <p>Reservations and dispatch, around the clock.</p>
              <a
                href={`tel:${siteConfig.phone.tel}`}
                className="inline-flex min-h-11 items-center font-heading text-xl text-primary hover:underline"
              >
                {siteConfig.phone.display}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} title="By email">
              <p>Itineraries, invoices, and general questions.</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline max-[360px]:text-sm"
              >
                {siteConfig.email}
              </a>
            </ContactRow>
            <ContactRow icon={MapPin} title="Business address">
              <address className="not-italic">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.zip}
              </address>
            </ContactRow>
          </ul>
        }
      >
        <ContactForm />
      </FormSection>
      <CtaBand
        title="Planning a trip right now?"
        lede="Skip the back-and-forth. Send us the details and get an itemized quote."
      />
    </>
  );
}
