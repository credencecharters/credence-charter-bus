import Image from "next/image"

import { cn } from "@/lib/utils"

const markSrc = {
  dark: "/brand/credence-mark.svg",
  light: "/brand/credence-mark-light.svg",
}

function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 sm:gap-3",
        tone === "dark" ? "text-primary" : "text-primary-foreground"
      )}
    >
      <Image
        src={markSrc[tone]}
        alt=""
        width={83}
        height={96}
        unoptimized
        loading={tone === "dark" ? "eager" : "lazy"}
        className="h-9 w-auto max-[360px]:hidden sm:h-11"
      />
      <span className="flex flex-col">
        <span className="font-heading text-[1.4rem] leading-none tracking-[-0.01em] sm:text-[1.75rem]">
          Credence
        </span>
        <span className="mt-1.5 text-[0.55rem] leading-none font-semibold tracking-[0.2em] uppercase sm:text-[0.65rem] sm:tracking-[0.235em]">
          Charter Bus
        </span>
      </span>
    </span>
  )
}

export { Logo }
