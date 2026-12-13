import { promises as fs } from "node:fs";
import path from "node:path";
import { allDocs, type Doc } from "content-collections";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getComponentDocumentationData } from "@/components/docs-focus/component-doc-data";
import type { DocsPageLink } from "@/components/docs-page-navigation/docs-page-navigation";
import { componentNavigationLinks } from "@/config/components";
import { retiredComponentSlugs } from "@/config/retired-components";
import { SITE_METADATA } from "@/config/site";
import { FIRST_COMP_LINK } from "@/lib/constants";
import { getDocDescription } from "@/lib/docs-metadata";
import DocClient from "./DocClient";

export function generateStaticParams() {
  return allDocs
    .filter((doc: Doc) => !retiredComponentSlugs.has(doc.slug))
    .map((doc: Doc) => ({ slug: doc.slug.split("/") }));
}

async function readGitHubContributionsSource() {
  const sourcePath = path.join(
    process.cwd(),
    "src",
    "lib",
    "github-contributions.ts",
  );

  try {
    return await fs.readFile(sourcePath, "utf-8");
  } catch (error) {
    console.error("Error reading the GitHub contributions source:", error);
    return "// Error reading file: src/lib/github-contributions.ts";
  }
}

async function getDocFromParams({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  // `slug` is an array for the [[...slug]] catch-all (e.g. ["ripple-button"]).
  const slugPath = slug?.join("/");

  if (!slugPath) {
    redirect(FIRST_COMP_LINK);
  }

  // Find the document by slug
  const doc = allDocs.find((doc: Doc) => doc.slug === slugPath);

  // Retired and hidden components keep their source and docs files in the
  // repo, but their pages are not served: the install command no longer
  // resolves. Remove a slug from retired-components.ts to bring one back.
  if (!doc || retiredComponentSlugs.has(doc.slug)) {
    notFound();
  }

  return doc;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const doc = await getDocFromParams({ params });
  const description = getDocDescription(doc);
  const title = `${doc.title} | Sona UI`;
  const socialImage = {
    url: `${SITE_METADATA.siteLink}/og/docs/${doc.slug}`,
    width: 1200,
    height: 630,
    alt: `${doc.title} documentation from Sona UI`,
  };

  return {
    title: doc.title,
    description,
    alternates: {
      canonical: `${SITE_METADATA.siteLink}/docs/${doc.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_METADATA.siteLink}/docs/${doc.slug}`,
      siteName: SITE_METADATA.siteName,
      locale: "en_US",
      type: "article",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: SITE_METADATA.authorTwitter,
      images: [socialImage],
    },
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const doc = await getDocFromParams({ params });

  if (!doc) {
    notFound();
  }

  const currentIndex = componentNavigationLinks.findIndex(
    (item) => item.slug === doc.slug,
  );
  const previousItem =
    currentIndex > 0 ? componentNavigationLinks[currentIndex - 1] : undefined;
  const nextItem =
    currentIndex >= 0 ? componentNavigationLinks[currentIndex + 1] : undefined;
  const previous: DocsPageLink | undefined = previousItem && {
    title: previousItem.name,
    href: previousItem.href,
  };
  const next: DocsPageLink | undefined = nextItem && {
    title: nextItem.name,
    href: nextItem.href,
  };
  const componentData = doc.component
    ? getComponentDocumentationData(doc.component)
    : null;
  const sourceFiles =
    doc.slug === "activity-graph"
      ? { "github-contributions": await readGitHubContributionsSource() }
      : undefined;

  return (
    <DocClient
      doc={{
        title: doc.title,
        slug: doc.slug,
        body: {
          code: doc.body.code,
          raw: doc.body.raw,
        },
        sourceFiles,
      }}
      navigation={{ previous, next }}
      componentData={componentData}
    />
  );
}
