import Link from "next/link"

import type { BlogSummary } from "@/data/blogs"
import { formatBlogDate, framedAspect } from "@/lib/blog-format"
import { withPreview } from "@/lib/photos"
import { Card, CardContent } from "@/components/ui/card"
import { Photo } from "@/components/site/photo"

function BlogCardGrid({
  posts,
  heading: Heading = "h2",
}: {
  posts: BlogSummary[]
  heading?: "h2" | "h3"
}) {
  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <li key={post.slug}>
          <Card className="relative h-full transition-shadow duration-150 hover:shadow-md">
            <Photo
              {...withPreview(post.heroImage)}
              loading={Heading === "h2" && index < 3 ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              style={{ aspectRatio: framedAspect(post.heroImage, 1.3, 1.9) }}
              className="w-full bg-muted"
            />
            <CardContent className="flex flex-col">
              <p className="text-sm text-muted-foreground">
                {formatBlogDate(post.date)}
                {post.state ? ` · ${post.state}` : ""}
              </p>
              <Heading className="mt-2 text-xl">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="after:absolute after:inset-0 group-hover/card:underline"
                >
                  {post.title}
                </Link>
              </Heading>
              <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}

export { BlogCardGrid }
