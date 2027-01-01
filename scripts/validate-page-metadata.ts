import { allDocs, allPosts, type Doc } from "content-collections";
import { retiredComponentSlugs } from "@/config/retired-components";
import { getDocDescription } from "@/lib/docs-metadata";

const errors: string[] = [];
const seenSlugs = new Set<string>();

for (const doc of allDocs as Doc[]) {
  if (seenSlugs.has(doc.slug)) {
    errors.push(`${doc.slug}: duplicate documentation slug`);
  }
  seenSlugs.add(doc.slug);

  const description = getDocDescription(doc).trim();
  if (description.length < 40) {
    errors.push(
      `${doc.slug}: metadata description is shorter than 40 characters`,
    );
  }
  if (description.length > 200) {
    errors.push(`${doc.slug}: metadata description exceeds 200 characters`);
  }
}

const servedPaths = new Set([
  "/components",
  "/blog",
  ...allDocs
    .filter((doc) => !retiredComponentSlugs.has(doc.slug))
    .map((doc) => `/docs/${doc.slug}`),
  ...allPosts.map((post) => `/blog/${post.slug}`),
]);

for (const post of allPosts) {
  // Longer titles and descriptions are cut off in search results.
  if (post.title.length > 60) {
    errors.push(`blog/${post.slug}: title exceeds 60 characters`);
  }
  if (post.description.length < 80 || post.description.length > 160) {
    errors.push(`blog/${post.slug}: description must be 80-160 characters`);
  }
  if (post.updated && post.updated < post.date) {
    errors.push(`blog/${post.slug}: updated is earlier than date`);
  }
  for (const [, href] of post.content.matchAll(/\]\((\/[^)#]*)/g)) {
    if (!servedPaths.has(href)) {
      errors.push(`blog/${post.slug}: links to ${href}, which is not served`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Page metadata validation failed:\n${errors.join("\n")}`);
  process.exit(1);
}

console.log(
  `Page metadata validation passed for ${allDocs.length} docs pages and ${allPosts.length} posts.`,
);
