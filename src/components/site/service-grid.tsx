import type { Service } from "@/data/services"
import { PhotoCard } from "@/components/site/photo-card"

function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2">
      {services.map((service) => (
        <PhotoCard
          key={service.slug}
          as="h2"
          href={`/services/${service.slug}`}
          image={service.image}
          title={service.name}
          summary={service.short}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      ))}
    </div>
  )
}

export { ServiceGrid }
