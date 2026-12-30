import { type FleetCategory, vehicleTitle } from "@/data/fleet"
import { SpecCard } from "@/components/site/spec-card"

function FleetSpecs({ category }: { category: FleetCategory }) {
  return (
    <SpecCard
      title="Specifications"
      rows={[
        { label: "Vehicle type", value: vehicleTitle(category) },
        { label: "Passenger capacity", value: category.capacity },
        { label: "Driver", value: "Professional driver included" },
        { label: "Service area", value: "All 50 states" },
      ]}
      tagGroups={[{ label: "Features", tags: category.features }]}
    />
  )
}

export { FleetSpecs }
