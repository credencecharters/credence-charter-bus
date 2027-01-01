import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { blogPreviews, getBlogSummary } from "@/data/blogs"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section, SectionHeading } from "@/components/ui/section"
import { PhotoCard } from "@/components/site/photo-card"

const destinations = [
  { slug: "mount-rushmore-south-dakota", span: "md:col-span-7" },
  { slug: "chicago-illinois", span: "md:col-span-5" },
  { slug: "gettysburg-pennsylvania", span: "md:col-span-5" },
  { slug: "philadelphia-pennsylvania", span: "md:col-span-7" },
].flatMap(({ slug, span }) => {
  const post = getBlogSummary(slug)
  return post ? [{ post, span }] : []
})

function DestinationGuidesSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          size="display"
          title="Places worth the drive"
          lede="Free charter bus trip guides: where a coach can park, how long to stay, and which vehicle fits."
        />
        <ul className="mt-12 grid gap-x-7 gap-y-10 md:grid-cols-12">
          {destinations.map(({ post, span }) => (
            <li key={post.slug} className={span}>
              <PhotoCard
                href={`/blogs/${post.slug}`}
                image={post.heroImage}
                title={post.title.replace(`, ${post.state}`, "")}
                meta={post.state}
                frameClassName="h-56 sm:h-72 lg:h-96"
                sizes="(min-width: 768px) 58vw, 100vw"
              />
            </li>
          ))}
        </ul>
        <ul className="mt-14 border-t border-border">
          {blogPreviews.map((post) => (
            <li key={post.slug} className="border-b border-border">
              <Link
                href={`/blogs/${post.slug}`}
                className="group flex min-h-14 items-center justify-between gap-5 py-3 text-lg font-medium underline-offset-4 hover:underline"
              >
                {post.title}
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-1.5"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" size="lg" className="mt-8">
          <Link href="/blogs">Browse all travel guides</Link>
        </Button>
      </Container>
    </Section>
  )
}

export { DestinationGuidesSection }
