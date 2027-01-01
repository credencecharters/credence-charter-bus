import Image from "next/image"

import { siteConfig } from "@/config/site"

const logoSrc = {
  dark: "/brand/credence-wheel-logo.svg",
  light: "/brand/credence-wheel-logo-light.svg",
}

function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Image
      src={logoSrc[tone]}
      alt={siteConfig.name}
      width={377}
      height={100}
      unoptimized
      loading={tone === "dark" ? "eager" : "lazy"}
      className="h-auto w-36 max-[360px]:w-32 sm:w-44 nav:w-38 xl:w-46"
    />
  )
}

export { Logo }
