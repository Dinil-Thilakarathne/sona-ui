import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/blog/post-list";
import Link from "@/components/common/link";
import { Mdx } from "@/components/common/mdx-components";
import { LandingFooter } from "@/components/landing/sections/landing-footer";
import { SiteGridFrame, SiteGridGap } from "@/components/landing/site-grid";
import { SITE_METADATA } from "@/config/site";
import {
  blogPosts,
  formatPostDate,
  getPost,
  isoDate,
  jsonLd,
  postUrl,
} from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

const blogUrl = `${SITE_METADATA.siteLink}/blog`;
const socialImageUrl = (slug: string) =>
  `${SITE_METADATA.siteLink}/og/blog/${slug}`;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const url = postUrl(post.slug);
  const image = {
    url: socialImageUrl(post.slug),
    width: 1200,
    height: 630,
    alt: post.title,
  };

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": `${blogUrl}/rss.xml` },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: SITE_METADATA.siteName,
      locale: "en_US",
      type: "article",
      publishedTime: isoDate(post.date),
      modifiedTime: isoDate(post.updated ?? post.date),
      authors: [SITE_METADATA.author],
      tags: post.tags,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: SITE_METADATA.authorTwitter,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const url = postUrl(post.slug);
  const morePosts = blogPosts.filter((item) => item.slug !== post.slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: [socialImageUrl(post.slug)],
        datePublished: isoDate(post.date),
        dateModified: isoDate(post.updated ?? post.date),
        author: {
          "@type": "Person",
          name: SITE_METADATA.author,
          url: SITE_METADATA.authorGithub,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_METADATA.siteName,
          url: SITE_METADATA.siteLink,
        },
        mainEntityOfPage: url,
        keywords: post.tags,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Blog", item: blogUrl },
          { "@type": "ListItem", position: 2, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <SiteGridFrame className="relative z-10 overflow-x-clip">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: serialized post metadata
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      <main
        className="site-grid-section relative z-10 mx-auto w-full max-w-(--site-grid-max-width) px-4 pt-[calc(var(--spacing-header-height)+clamp(2.5rem,5vw,4.5rem))] pb-[clamp(4rem,8vw,7rem)] sm:px-6 lg:px-8"
        data-boundary="both"
      >
        <div className="mx-auto w-full max-w-[72ch]">
          <header className="flex flex-col gap-4 pb-8">
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link
                href="/blog"
                className="text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-3 motion-reduce:transition-none"
              >
                Blog
              </Link>
            </nav>
            <h1 className="text-balance font-semibold text-[clamp(1.875rem,1.4rem+2vw,2.75rem)] leading-[1.12] tracking-[-0.025em]">
              {post.title}
            </h1>
            <p className="flex flex-wrap gap-x-2 text-muted-foreground text-sm">
              <a
                href={SITE_METADATA.authorGithub}
                target="_blank"
                rel="author noopener noreferrer"
                className="text-foreground underline-offset-4 hover:underline"
              >
                {SITE_METADATA.author}
              </a>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.updated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{" "}
                    <time dateTime={post.updated}>
                      {formatPostDate(post.updated)}
                    </time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>
          <Mdx code={post.code} className="docs-guide-prose blog-prose" />
          {morePosts.length > 0 && (
            <section aria-labelledby="more-posts" className="pt-16">
              <h2 id="more-posts" className="pb-4 font-medium text-lg">
                More posts
              </h2>
              <PostList posts={morePosts} headingLevel="h3" />
            </section>
          )}
        </div>
      </main>
      <SiteGridGap />
      <LandingFooter />
    </SiteGridFrame>
  );
}
