import { CheckList } from "@/components/ui/check-list"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { cn } from "@/lib/utils"

function FormSection({
  id,
  title,
  lede,
  checklist,
  aside,
  className,
  children,
}: {
  id: string
  title: string
  lede: string
  checklist?: { title: string; items: string[] }
  aside?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <Section id={id} className={cn("scroll-mt-20", className)}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div className="min-w-0 self-start lg:sticky lg:top-32">
          <SectionHeading title={title} lede={lede} />
          {checklist ? (
            <>
              <h3 className="mt-8 text-xl">{checklist.title}</h3>
              <CheckList
                items={checklist.items}
                className="mt-4 flex flex-col gap-3"
              />
            </>
          ) : null}
          {aside}
        </div>
        {children}
      </Container>
    </Section>
  )
}

export { FormSection }
