import { ArrowRight, ChevronRight } from "lucide-react"

import type { Menu } from "@/data/menus"
import { MenuLink } from "@/components/site/menu-link"
import { cn } from "@/lib/utils"

function MenuPanel({
  menu: { columns, links, more },
  open,
  onNavigate,
  ...props
}: {
  menu: Menu
  open: boolean
  onNavigate: () => void
} & React.ComponentProps<"div">) {
  const prefetch = open ? null : false

  return (
    <div
      role="group"
      data-open={open || undefined}
      className={cn(
        "invisible absolute top-[calc(100%+1px)] w-max overflow-hidden rounded-b-xl border border-t-0 bg-card opacity-0 shadow-2xl shadow-primary-deep/30 transition-[clip-path,opacity,visibility] duration-500 ease-settle [clip-path:inset(0_-4rem_100%)] data-open:visible data-open:opacity-100 data-open:[clip-path:inset(0_-4rem_-4rem)]",
        columns === 3 ? "-left-8" : "left-1/2 -translate-x-1/2"
      )}
      {...props}
    >
      <div className="max-h-[calc(100svh-6rem)] overflow-y-auto">
        <ul
          className={cn(
            "grid gap-x-9 px-8 pt-3 pb-7",
            columns === 3 ? "grid-cols-3" : "grid-cols-2"
          )}
        >
          {links.map(({ label, note, href }) => (
            <li key={href}>
              <MenuLink
                href={href}
                prefetch={prefetch}
                onClick={onNavigate}
                className="group/item relative flex items-center justify-between gap-6 border-b py-3.5 whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-500 after:ease-settle hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current]:after:scale-x-100"
              >
                <span>
                  <span className="block font-heading text-lg leading-tight transition-colors duration-200 group-hover/item:text-primary group-aria-[current]/item:text-primary">
                    {label}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                    {note}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary transition-transform duration-300 ease-settle group-hover/item:translate-x-1"
                />
              </MenuLink>
            </li>
          ))}
        </ul>
        <div className="flex justify-between gap-9 bg-secondary px-8 py-2 font-semibold text-primary">
          {more.map(({ label, href }) => (
            <MenuLink
              key={href}
              href={href}
              prefetch={prefetch}
              onClick={onNavigate}
              className="group/more inline-flex min-h-11 items-center gap-2.5 underline-offset-4 hover:underline"
            >
              {label}
              <ArrowRight
                aria-hidden="true"
                className="size-4.5 transition-transform duration-300 group-hover/more:translate-x-1"
              />
            </MenuLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export { MenuPanel }
