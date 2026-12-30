import Image from "next/image"

import { siteConfig } from "@/config/site"

const logoSrc = {
  dark: "/brand/credence-logo.svg",
  light: "/brand/credence-logo-light.svg",
}

function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Image
      src={logoSrc[tone]}
      alt={siteConfig.name}
      width={963}
      height={202}
      unoptimized
      loading={tone === "dark" ? "eager" : "lazy"}
      className="h-auto w-40 max-[360px]:w-36 sm:w-56 nav:w-44 xl:w-60"
    />
  )
}

export { Logo }
