"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"

import { mainNav } from "@/config/nav"
import type { Menu } from "@/data/menus"
import { MenuPanel } from "@/components/site/menu-panel"
import { cn } from "@/lib/utils"

const OPEN_DELAY = 90
const CLOSE_DELAY = 220

type OpenMenu = { href: string; pinned: boolean }

function MainNav({
  menus,
  className,
}: {
  menus: Record<string, Menu>
  className?: string
}) {
  const pathname = usePathname()
  const [menu, setMenu] = React.useState<OpenMenu | null>(null)
  const [prevPathname, setPrevPathname] = React.useState(pathname)
  const listRef = React.useRef<HTMLUListElement>(null)
  const hoverTimer = React.useRef<number>(undefined)

  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setMenu(null)
  }

  React.useEffect(() => {
    if (!menu) return
    function onPointerDown(event: PointerEvent) {
      if (!listRef.current?.contains(event.target as Node)) setMenu(null)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      const list = listRef.current
      if (list?.contains(document.activeElement)) {
        list
          .querySelector<HTMLElement>('button[aria-expanded="true"]')
          ?.focus()
      }
      setMenu(null)
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [menu])

  function show(next: OpenMenu | null) {
    window.clearTimeout(hoverTimer.current)
    setMenu(next)
  }

  function hover(event: React.PointerEvent, href: string | null) {
    if (event.pointerType !== "mouse") return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(
      () =>
        setMenu((current) => {
          if (!href) return current?.pinned ? current : null
          return current?.href === href ? current : { href, pinned: false }
        }),
      href ? OPEN_DELAY : CLOSE_DELAY
    )
  }

  const isWithin = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <ul
      ref={listRef}
      onBlur={({ relatedTarget, currentTarget }) => {
        if (relatedTarget && !currentTarget.contains(relatedTarget)) show(null)
      }}
      className={cn("text-base font-medium", className)}
    >
      {mainNav.map(({ label, href }) => {
        const itemMenu = menus[href]
        const open = menu?.href === href
        const active =
          isWithin(href) || itemMenu?.links.some((link) => isWithin(link.href))
        const panelId = `menu${href.replace("/", "-")}`

        return (
          <li
            key={href}
            onPointerEnter={(event) => hover(event, itemMenu ? href : null)}
            onPointerLeave={(event) => hover(event, null)}
            className="relative flex"
          >
            <div
              data-active={active || open || undefined}
              className="relative flex after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-settle hover:after:scale-x-100 data-active:text-primary data-active:after:scale-x-100"
            >
              <Link
                href={href}
                onClick={() => show(null)}
                aria-current={isWithin(href) ? "page" : undefined}
                className="flex min-w-11 items-center justify-center"
              >
                {label}
              </Link>
              {itemMenu && (
                <button
                  type="button"
                  aria-label={`${label} menu`}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() =>
                    show(open && menu.pinned ? null : { href, pinned: true })
                  }
                  className="-mr-1 flex w-8 items-center justify-center rounded-md focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-4 transition-transform duration-300",
                      open && "rotate-180"
                    )}
                  />
                </button>
              )}
            </div>
            {itemMenu && (
              <MenuPanel
                id={panelId}
                aria-label={label}
                menu={itemMenu}
                open={open}
                onNavigate={() => show(null)}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { MainNav }
