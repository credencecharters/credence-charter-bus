import Link from "next/link"

import { hubsByRegion } from "@/data/network"

function NetworkHubs() {
  return (
    <div className="mt-10 grid gap-8 md:grid-cols-2">
      {hubsByRegion().map((group) => (
        <div key={group.region}>
          <h3 className="text-lg">
            {group.region}{" "}
            <span className="ml-1 text-sm font-semibold text-muted-foreground">
              {group.hubs.length} hubs ·{" "}
              {group.hubs
                .reduce((total, hub) => total + hub.cities, 0)
                .toLocaleString("en-US")}{" "}
              cities
            </span>
          </h3>
          <ul className="mt-3 columns-1 gap-6 text-sm sm:columns-2">
            {group.hubs.map((hub) => (
              <li key={hub.id} className="break-inside-avoid">
                <Link
                  href={`/locations/${hub.stateSlug}/${hub.citySlug}`}
                  prefetch={false}
                  className="flex min-h-11 items-center gap-2 text-foreground hover:text-primary hover:underline"
                >
                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full ${
                      hub.type === "company" ? "bg-map-company" : "bg-accent-deep"
                    }`}
                  />
                  <span>
                    <span className="text-muted-foreground">Charter Bus in</span>{" "}
                    {hub.name},{" "}
                    <span className="text-xs text-muted-foreground">
                      {hub.stateAbbr}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export { NetworkHubs }
