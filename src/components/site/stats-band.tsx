import { siteConfig } from "@/config/site"
import { Container } from "@/components/ui/container"
import { Section } from "@/components/ui/section"

const stats = [
  { value: siteConfig.stats.passengersTransported, label: "passengers carried" },
  { value: siteConfig.stats.tripsCompleted, label: "trips completed" },
  { value: siteConfig.stats.milesTraveled, label: "miles driven" },
]

function StatsBand() {
  return (
    <Section className="bg-secondary">
      <Container className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-20">
        <h2 className="font-display text-3xl leading-[1.14] tracking-[-0.015em] text-pretty text-primary sm:text-4xl lg:text-[3.2rem]">
          Credence means trust. On a group trip, that is the right bus at the
          right door, at the time we said.
        </h2>
        <dl>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-row-reverse items-baseline justify-between gap-5 border-t border-input/60 py-4"
            >
              <dt className="text-base sm:text-lg">{stat.label}</dt>
              <dd className="font-display text-5xl leading-none text-primary">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}

export { StatsBand }
