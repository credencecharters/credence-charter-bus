import Link from "next/link"

import { menus } from "@/data/menus"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Logo } from "@/components/site/logo"
import { MainNav } from "@/components/site/main-nav"
import { MobileNav } from "@/components/site/mobile-nav"

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-card">
      <Container className="flex items-center justify-between gap-3 py-3 sm:gap-4 lg:py-4">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Logo />
        </Link>
        <nav
          aria-label="Main"
          className="hidden nav:-my-4 nav:flex nav:self-stretch"
        >
          <MainNav menus={menus} className="flex gap-3 xl:gap-5 min-[85rem]:gap-7" />
        </nav>
        <div className="flex items-center gap-3 sm:gap-4">
          <Button asChild className="hidden sm:inline-flex nav:max-xl:px-4">
            <Link href="/quote">Get a Free Quote</Link>
          </Button>
          <MobileNav brand={<Logo />} menus={menus} />
        </div>
      </Container>
    </header>
  )
}

export { Header }
