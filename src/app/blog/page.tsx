import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { LandingFooter } from "@/components/landing/sections/landing-footer";
import { SiteGridFrame, SiteGridGap } from "@/components/landing/site-grid";
import { SITE_METADATA } from "@/config/site";
import { blogPosts } from "@/lib/blog";

const title = "Blog | Sona UI";
const description =
  "Notes on building animated React components: motion, color, accessibility and shadcn registries, with code taken from Sona UI.";
const url = `${SITE_METADATA.siteLink}/blog`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: url,
    types: { "application/rss+xml": `${url}/rss.xml` },
  },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_METADATA.siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: SITE_METADATA.authorTwitter,
  },
};

export default function BlogPage() {
  return (
    <SiteGridFrame className="relative z-10 overflow-x-clip">
      <main
        className="site-grid-section relative z-10 mx-auto w-full max-w-(--site-grid-max-width) px-4 pt-[calc(var(--spacing-header-height)+clamp(3rem,7vw,6rem))] pb-[clamp(4rem,8vw,7rem)] sm:px-6 lg:px-8"
        data-boundary="both"
      >
        <header className="flex flex-col gap-4 pb-12">
          <h1 className="-translate-x-1 text-balance font-helvetica-neue text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.04em]">
            Notes from building Sona UI.
          </h1>
          <p className="max-w-[44ch] text-pretty text-muted-foreground text-sm leading-relaxed sm:text-base">
            Problems we ran into while making animated React components, and the
            code that fixed them.
          </p>
        </header>
        <PostList posts={blogPosts} />
      </main>
      <SiteGridGap />
      <LandingFooter />
    </SiteGridFrame>
  );
}
