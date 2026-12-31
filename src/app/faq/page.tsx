import { faqCategories, faqItems } from "@/data/faq";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { QuoteActions } from "@/components/site/quote-actions";

export const metadata = pageMetadata({
  title: "Charter Bus Rental FAQs",
  description:
    "Booking windows, charter bus pricing, drivers, cancellations, and accessibility — answers to the questions groups ask most.",
  path: "/faq",
});

const topics = faqCategories.map((category) => ({
  category,
  id: category.toLowerCase(),
  items: faqItems.filter((item) => item.category === category),
}));

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd("/faq", faqItems)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <PageHero
        title="Answers before you ask"
        lede="Everything is written out below — no clicking to reveal. If your question isn't here, call us and a person will answer."
        image={{
          src: "/fleet/charter-bus-interior.webp",
          alt: "Motor coach cabin with black leather high-back seats",
        }}
      >
        <QuoteActions />
      </PageHero>
      <Section>
        <Container className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <nav
            aria-label="Question topics"
            className="self-start lg:sticky lg:top-32"
          >
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:divide-y lg:border-y">
              {topics.map(({ category, id }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex min-h-11 items-center font-medium hover:text-primary max-lg:rounded-md max-lg:border max-lg:border-input max-lg:px-4 lg:min-h-13 lg:font-heading lg:text-lg"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-14">
            {topics.map(({ category, id, items }) => (
              <section key={id} id={id} className="scroll-mt-32">
                <h2 className="text-[1.75rem] leading-tight sm:text-3xl">
                  {category}
                </h2>
                <dl className="mt-6 divide-y border-y">
                  {items.map((item) => (
                    <div
                      key={item.question}
                      className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[1fr_1.5fr]"
                    >
                      <dt className="font-heading text-xl leading-snug">
                        {item.question}
                      </dt>
                      <dd className="text-muted-foreground">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Still have a question?"
        lede="Call us — a coordinator will answer it and can price your trip on the same call."
      />
    </>
  );
}
