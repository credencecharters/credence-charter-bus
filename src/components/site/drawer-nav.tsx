import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown } from "lucide-react"

import { mainNav } from "@/config/nav"
import type { Menu } from "@/data/menus"
import { MenuLink } from "@/components/site/menu-link"
import { cn } from "@/lib/utils"

const itemClass =
  "flex min-h-14 w-full items-center justify-between text-left font-heading text-xl aria-[current]:text-primary"

function DrawerNav({
  menus,
  onNavigate,
}: {
  menus: Record<string, Menu>
  onNavigate: () => void
}) {
  const pathname = usePathname()
  const [openHref, setOpenHref] = React.useState<string | null>(null)

  return (
    <ul className="divide-y">
      {mainNav.map(({ label, href }) => {
        const menu = menus[href]
        const open = openHref === href
        const panelId = `drawer${href.replace("/", "-")}`

        if (!menu) {
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={pathname === href ? "page" : undefined}
                className={itemClass}
              >
                {label}
              </Link>
            </li>
          )
        }

        return (
          <li key={href}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenHref(open ? null : href)}
              className={itemClass}
            >
              {label}
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-5 shrink-0 text-primary transition-transform duration-300",
                  open && "rotate-180"
                )}
              />
            </button>
            {open && (
              <div id={panelId} className="pb-4">
                <ul>
                  {menu.links.map((link) => (
                    <li key={link.href}>
                      <MenuLink
                        href={link.href}
                        onClick={onNavigate}
                        className="block py-2 leading-snug font-medium aria-[current]:text-primary"
                      >
                        {link.label}
                        <span className="block text-sm font-normal text-muted-foreground">
                          {link.note}
                        </span>
                      </MenuLink>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 rounded-md bg-secondary px-4 py-1 font-semibold text-primary">
                  {menu.more.map((link) => (
                    <MenuLink
                      key={link.href}
                      href={link.href}
                      onClick={onNavigate}
                      className="flex min-h-11 items-center justify-between gap-3"
                    >
                      {link.label}
                      <ArrowRight aria-hidden="true" className="size-4.5" />
                    </MenuLink>
                  ))}
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { DrawerNav }
