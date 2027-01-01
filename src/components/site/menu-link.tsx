import Link from "next/link"
import { usePathname } from "next/navigation"

function MenuLink({ href, prefetch, ...props }: React.ComponentProps<typeof Link>) {
  const pathname = usePathname()
  const target = String(href)

  /* next/link skips the scroll when the hash is already in the URL. */
  if (target.startsWith(`${pathname}#`)) return <a href={target} {...props} />

  return (
    <Link
      href={href}
      prefetch={prefetch}
      aria-current={pathname === target ? "page" : undefined}
      {...props}
    />
  )
}

export { MenuLink }
