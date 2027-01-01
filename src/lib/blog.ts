import { allPosts, type Post } from "content-collections";
import { SITE_METADATA } from "@/config/site";

/** Every post, newest first. */
export const blogPosts: Post[] = [...allPosts].sort(
  (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
);

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function postUrl(slug: string) {
  return `${SITE_METADATA.siteLink}/blog/${slug}`;
}

/** A calendar date as a timestamp with a timezone, as structured data expects. */
export function isoDate(date: string) {
  return `${date}T00:00:00Z`;
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(isoDate(date)));
}

/** Serializes structured data so it cannot close its own script tag. */
export function jsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
