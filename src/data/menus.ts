import { touringQuoteLink } from "@/config/nav"
import { fleetCategories } from "@/data/fleet"
import { services } from "@/data/services"
import { touringVehicles } from "@/data/touring"

export type Menu = {
  columns: 2 | 3
  links: { label: string; note: string; href: string }[]
  more: { label: string; href: string }[]
}

/**
 * Server only. The header passes these to the client menus as props, which keeps
 * the full fleet, touring, and service data out of the shared bundle.
 */
export const menus: Record<string, Menu> = {
  "/fleet": {
    columns: 3,
    links: fleetCategories.map(({ slug, name, capacity }) => ({
      label: name,
      note: capacity,
      href: `/fleet/${slug}`,
    })),
    more: [
      { label: "See All Vehicles", href: "/fleet" },
      { label: "Get a Free Quote", href: "/quote" },
    ],
  },
  "/touring": {
    columns: 2,
    links: touringVehicles.map(({ slug, name, capacity }) => ({
      label: name,
      note: capacity,
      href: `/touring/${slug}`,
    })),
    more: [
      { label: "See All Touring", href: "/touring" },
      { label: touringQuoteLink.label, href: touringQuoteLink.href },
    ],
  },
  "/services": {
    columns: 2,
    links: services.map(({ slug, name, note }) => ({
      label: name,
      note,
      href: `/services/${slug}`,
    })),
    more: [
      { label: "See All Services", href: "/services" },
      { label: "How Booking Works", href: "/how-to-book" },
    ],
  },
  "/about": {
    columns: 2,
    links: [
      {
        label: "How Booking Works",
        note: "Three steps to a signed trip",
        href: "/how-to-book",
      },
      {
        label: "FAQ",
        note: "Answers before you book",
        href: "/faq",
      },
      {
        label: "Drive With Us",
        note: "For licensed drivers",
        href: "/drivers",
      },
      {
        label: "Affiliate Program",
        note: "For bus operators",
        href: "/affiliates",
      },
    ],
    more: [
      { label: "About Us", href: "/about" },
      { label: "Customer Reviews", href: "/reviews" },
    ],
  },
}
