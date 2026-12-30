import { Card, CardContent } from "@/components/ui/card"

function SpecCard({
  title,
  rows,
  tagGroups,
  children,
}: {
  title: string
  rows: { label: string; value: string }[]
  tagGroups: { label: string; tags: string[] }[]
  children?: React.ReactNode
}) {
  return (
    <Card>
      <CardContent>
        <h2 className="text-xl text-primary">{title}</h2>
        <dl className="mt-4 divide-y divide-border">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
            >
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="font-semibold text-primary">{row.value}</dd>
            </div>
          ))}
          {tagGroups.map((group) => (
            <div key={group.label} className="py-3">
              <dt className="text-muted-foreground">{group.label}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-secondary px-3 py-1 text-sm font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        {children}
      </CardContent>
    </Card>
  )
}

export { SpecCard }
