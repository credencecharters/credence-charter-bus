import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { mainNav } from "@/config/nav";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";

export default function NotFound() {
  return (
    <>
      <PageHero
        title="We can't find that page"
        lede="The address may be wrong, or the page may have moved. One of these links should help."
        image={{
          src: "/fleet/motor-coach-exterior.webp",
          alt: "White motor coach parked beside a row of trees",
          position: "0% 60%",
        }}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container>
          <ul className="grid gap-x-12 border-t md:grid-cols-2">
            {[{ label: "Home", href: "/" }, ...mainNav].map(({ label, href }) => (
              <li key={href} className="border-b">
                <Link
                  href={href}
                  className="group flex min-h-16 items-center justify-between font-heading text-xl hover:text-primary"
                >
                  {label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 text-primary transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
