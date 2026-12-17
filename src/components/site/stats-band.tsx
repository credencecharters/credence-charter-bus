import { siteConfig } from "@/config/site"
import { Container } from "@/components/ui/container"

const stats = [
  { value: siteConfig.stats.passengersTransported, label: "Passengers transported" },
  { value: siteConfig.stats.tripsCompleted, label: "Trips completed" },
  { value: siteConfig.stats.milesTraveled, label: "Miles traveled" },
]

function StatsBand() {
  return (
    <section aria-label="Company statistics" className="bg-primary">
      <Container className="grid gap-x-6 gap-y-8 py-10 text-center sm:grid-cols-3 sm:py-12">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-heading text-3xl font-bold text-accent sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-base text-primary-foreground/85">
              {stat.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  )
}

export { StatsBand }
