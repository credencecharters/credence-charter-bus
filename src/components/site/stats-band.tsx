import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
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
      <Container
        className={cn(
          "grid gap-12",
          siteConfig.stats.visible &&
            "lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-20"
        )}
      >
        <h2 className="max-w-4xl text-2xl leading-[1.2] text-pretty text-primary sm:text-3xl lg:text-4xl">
          Credence means trust. On a group trip, that is the right bus at the
          right door, at the time we said.
        </h2>
        {siteConfig.stats.visible ? (
          <dl>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-row-reverse items-baseline justify-between gap-5 border-t border-input/60 py-4"
              >
                <dt className="text-base sm:text-lg">{stat.label}</dt>
                <dd className="font-heading text-4xl leading-none text-primary">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
    </Section>
  )
}

export { StatsBand }
