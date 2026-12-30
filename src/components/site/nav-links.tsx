"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"

import { mainNav } from "@/config/nav"
import { cn } from "@/lib/utils"

const OPEN_DELAY = 90
const CLOSE_DELAY = 220

type OpenMenu = { label: string; pinned: boolean }

function NavLinks({
  className,
  linkClassName,
  orientation = "horizontal",
  onNavigate,
}: {
  className?: string
  linkClassName?: string
  orientation?: "horizontal" | "vertical"
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const [menu, setMenu] = React.useState<OpenMenu | null>(null)
  const [prevPathname, setPrevPathname] = React.useState(pathname)
  const listRef = React.useRef<HTMLUListElement>(null)
  const hoverTimer = React.useRef<number>(undefined)
  const horizontal = orientation === "horizontal"

  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setMenu(null)
  }

  React.useEffect(() => {
    if (!menu || !horizontal) return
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
  }, [menu, horizontal])

  function show(next: OpenMenu | null) {
    window.clearTimeout(hoverTimer.current)
    setMenu(next)
  }

  function hover(event: React.PointerEvent, label: string | null) {
    if (!horizontal || event.pointerType !== "mouse") return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(
      () =>
        setMenu((current) => {
          if (!label) return current?.pinned ? current : null
          return current?.label === label ? current : { label, pinned: false }
        }),
      label ? OPEN_DELAY : CLOSE_DELAY
    )
  }

  function toggle(label: string) {
    const pinnedOpen = menu?.label === label && menu.pinned
    show(pinnedOpen ? null : { label, pinned: true })
  }

  const itemClass = (active: boolean) =>
    cn(
      "flex min-h-11 items-center px-2 text-base font-medium text-foreground decoration-primary decoration-2 underline-offset-8 hover:underline xl:px-2.5",
      active && "text-primary underline",
      linkClassName
    )

  return (
    <ul ref={listRef} className={className}>
      {mainNav.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`)
        if (!item.children) {
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={itemClass(active)}
              >
                {item.label}
              </Link>
            </li>
          )
        }
        const open = menu?.label === item.label
        const childActive = item.children.some(
          (child) =>
            pathname === child.href ||
            (child.href !== item.href && pathname.startsWith(`${child.href}/`))
        )
        const submenuId = `nav-submenu-${item.label
          .toLowerCase()
          .replace(/\s+/g, "-")}`
        const chevron = (
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0 transition-transform duration-150",
              open && "rotate-180"
            )}
          />
        )
        return (
          <li
            key={item.href}
            className={horizontal ? "relative" : undefined}
            onPointerEnter={(event) => hover(event, item.label)}
            onPointerLeave={(event) => hover(event, null)}
          >
            {horizontal ? (
              <div className="flex">
                <Link
                  href={item.href}
                  onClick={() => show(null)}
                  aria-current={active ? "page" : undefined}
                  className={cn(itemClass(active || childActive), "pr-0 xl:pr-0")}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label={`${item.label} menu`}
                  aria-expanded={open}
                  aria-controls={submenuId}
                  onClick={() => toggle(item.label)}
                  className="flex w-8 items-center justify-center rounded-md hover:bg-muted"
                >
                  {chevron}
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={submenuId}
                onClick={() => toggle(item.label)}
                className={cn(
                  itemClass(active || childActive),
                  "w-full justify-between"
                )}
              >
                {item.label}
                {chevron}
              </button>
            )}
            {open && (
              <ul
                id={submenuId}
                className={
                  horizontal
                    ? "absolute left-0 top-full z-50 mt-1 max-h-[70vh] w-64 overflow-y-auto rounded-md border bg-card p-2 shadow-lg"
                    : "mt-1 mb-2 flex flex-col border-l-2 border-border pl-3"
                }
              >
                {item.children.map((child) => {
                  /* next/link skips the scroll when the hash is already in the URL. */
                  const Anchor = child.href.startsWith(`${pathname}#`)
                    ? "a"
                    : Link
                  return (
                    <li key={child.href}>
                      <Anchor
                        href={child.href}
                        onClick={() => {
                          show(null)
                          onNavigate?.()
                        }}
                        aria-current={pathname === child.href ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 flex-col justify-center rounded-md px-3 py-1.5 text-base leading-snug text-foreground transition-colors duration-150 hover:bg-muted",
                          pathname === child.href &&
                            "font-semibold text-primary"
                        )}
                      >
                        {child.label}
                        {child.note ? (
                          <span className="text-sm font-normal text-muted-foreground">
                            {child.note}
                          </span>
                        ) : null}
                      </Anchor>
                    </li>
                  )
                })}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { NavLinks }
