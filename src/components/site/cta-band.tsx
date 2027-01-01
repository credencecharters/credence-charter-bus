import { withPreview } from "@/lib/photos"
import { Container } from "@/components/ui/container"
import { Photo } from "@/components/site/photo"
import { QuoteActions } from "@/components/site/quote-actions"

function CtaBand({
  title = "Where is your group going?",
  lede = "Send the date, the route, and the head count. We will send back an itemized quote.",
  children,
}: {
  title?: string
  lede?: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-primary-deep">
      <div className="relative aspect-7/4 md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-full md:max-w-[73rem]">
        <Photo
          {...withPreview({
            src: "/fleet/motor-coach-wide.webp",
            alt: "White motor coach parked outside a garage",
          })}
          fill
          sizes="(min-width: 1314px) 1314px, 168vw"
          className="bg-right object-right md:bg-[46%_50%] md:object-[46%_50%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary-deep to-transparent to-35% md:bg-linear-to-r md:via-primary-deep/75 md:via-35% md:to-62%" />
      </div>
      <Container className="relative flex items-center pt-4 pb-12 md:min-h-98 md:py-10">
        <div className="w-full md:max-w-[17rem] lg:max-w-[23rem] xl:max-w-[29rem]">
          <h2 className="text-[2rem] leading-[1.08] text-primary-foreground lg:text-[2.4rem] xl:text-[2.6rem]">
            {title}
          </h2>
          <p className="mt-4 mb-7 text-base text-pretty text-primary-foreground sm:text-lg">
            {lede}
          </p>
          <QuoteActions>{children}</QuoteActions>
        </div>
      </Container>
    </section>
  )
}

export { CtaBand }
