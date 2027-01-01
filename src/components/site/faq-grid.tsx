import type { FleetFaq } from "@/data/fleet"

function FaqGrid({ faqs }: { faqs: FleetFaq[] }) {
  return (
    <dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
      {faqs.map((faq) => (
        <div key={faq.question} className="border-l-2 border-border pl-5">
          <dt className="font-heading text-xl text-primary">{faq.question}</dt>
          <dd className="mt-3 text-muted-foreground">{faq.answer}</dd>
        </div>
      ))}
    </dl>
  )
}

export { FaqGrid }
