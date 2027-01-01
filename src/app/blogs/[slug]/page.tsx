import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { touringQuoteLink } from "@/config/nav";
import { siteConfig } from "@/config/site";
import {
  allBlogPostsSorted,
  getBlogPost,
  getBlogSummary,
  type BlogBlock,
} from "@/data/blogs";
import {
  formatBlogDate,
  framedAspect,
  readingMinutes,
  wordCount,
} from "@/lib/blog-format";
import {
  blogId,
  breadcrumbJsonLd,
  faqJsonLd,
  JsonLd,
  organizationId,
} from "@/lib/jsonld";
import { withPreview } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { BulletList } from "@/components/ui/bullet-list";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { InlineText } from "@/components/ui/inline-text";
import { Section } from "@/components/ui/section";
import { BlogTable } from "@/components/site/blog-table";
import { CtaBand } from "@/components/site/cta-band";
import { FaqGrid } from "@/components/site/faq-grid";
import { PageHero } from "@/components/site/page-hero";
import { Photo } from "@/components/site/photo";
import { QuoteButtons } from "@/components/site/quote-buttons";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allBlogPostsSorted().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogSummary(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    ogType: "article",
    publishedTime: post.date,
    ogImage: {
      url: post.heroImage.src,
      alt: post.heroImage.alt,
      width: post.heroImage.width,
      height: post.heroImage.height,
    },
  });
}

function BlockRenderer({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-10 text-2xl">{block.text}</h2>;
    case "ul":
      return (
        <BulletList
          items={block.items.map((item) => ({
            key: item,
            content: <InlineText text={item} />,
          }))}
        />
      );
    case "table":
      return <BlogTable columns={block.columns} rows={block.rows} />;
    case "faq":
      return <FaqGrid faqs={block.items} />;
    case "quote":
      return <QuoteButtons />;
    default:
      return (
        <p className="mt-4 text-lg">
          <InlineText text={block.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const related = post.relatedPostSlugs
    .map(getBlogSummary)
    .filter((entry) => entry !== undefined);

  const midpoint = Math.ceil(post.body.length / 2);
  const nextHeading = post.body.findIndex(
    (block, index) => index >= midpoint && block.type === "h2",
  );
  const breakAt = nextHeading === -1 ? midpoint : nextHeading;

  const faqs = post.body.flatMap((block) =>
    block.type === "faq" ? block.items : [],
  );

  const url = `${siteConfig.url}/blogs/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    wordCount: wordCount(post.body),
    inLanguage: "en-US",
    ...(post.state ? { articleSection: post.state } : {}),
    image: [post.heroImage, post.extraImage]
      .filter((image) => image !== null)
      .map((image) => ({
        "@type": "ImageObject",
        url: `${siteConfig.url}${image.src}`,
        caption: image.alt,
        width: image.width,
        height: image.height,
      })),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": blogId },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
          { name: post.title, path: `/blogs/${post.slug}` },
        ])}
      />
      {faqs.length > 0 && (
        <JsonLd data={faqJsonLd(`/blogs/${post.slug}`, faqs)} />
      )}
      <PageHero
        overlap
        className="max-w-4xl"
        trail={[{ label: "Blog", href: "/blogs" }]}
        note={`${formatBlogDate(post.date)} · ${readingMinutes(post.body)} min read`}
        title={post.title}
        lede={`By the ${siteConfig.name} team`}
      />
      <Section className="flow-root pt-0 sm:pt-0 lg:pt-0">
        <Container className="relative -mt-14 max-w-4xl lg:-mt-16">
          <article>
            <Photo
              {...withPreview(post.heroImage)}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 56rem, 100vw"
              style={{ aspectRatio: framedAspect(post.heroImage, 1.4, 2) }}
              className="w-full rounded-xl bg-muted ring-1 ring-foreground/10"
            />
            <div className="mt-4">
              {post.body.slice(0, breakAt).map((block, index) => (
                <BlockRenderer key={index} block={block} />
              ))}
            </div>
            {post.extraImage && (
              <Photo
                {...withPreview(post.extraImage)}
                sizes="(min-width: 1024px) 56rem, 100vw"
                style={{ aspectRatio: framedAspect(post.extraImage, 1.4, 2) }}
                className="mt-10 w-full rounded-xl bg-muted ring-1 ring-foreground/10"
              />
            )}
            <div>
              {post.body.slice(breakAt).map((block, index) => (
                <BlockRenderer key={breakAt + index} block={block} />
              ))}
            </div>
          </article>
          <aside className="mt-12 rounded-xl bg-secondary p-6">
            <h2 className="text-xl">
              Plan this trip
            </h2>
            <ul className="mt-3 flex flex-col gap-1">
              {post.planningLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl">
                Keep reading
              </h2>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {related.map((entry) => (
                  <li key={entry.slug}>
                    <Card
                      size="sm"
                      className="relative h-full transition-shadow duration-150 hover:shadow-md"
                    >
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {formatBlogDate(entry.date)}
                        </p>
                        <h3 className="mt-2 text-lg">
                          <Link
                            href={`/blogs/${entry.slug}`}
                            className="after:absolute after:inset-0 group-hover/card:underline"
                          >
                            {entry.title}
                          </Link>
                        </h3>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </Section>
      {post.topic === "touring" ? (
        <CtaBand
          title="Where does your tour go?"
          lede="Send the dates, the cities, and the number of people who need a bed. We will send back an itemized quote."
        >
          <Button asChild size="lg" variant="light">
            <Link href={touringQuoteLink.href}>{touringQuoteLink.label}</Link>
          </Button>
        </CtaBand>
      ) : (
        <CtaBand />
      )}
    </>
  );
}
