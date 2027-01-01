import type { Post } from "content-collections";
import Link from "@/components/common/link";
import { formatPostDate } from "@/lib/blog";

export function PostList({
  posts,
  headingLevel: Heading = "h2",
}: {
  posts: Post[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {posts.map((post) => (
        <li key={post.slug} className="border-border border-t">
          <Link
            href={`/blog/${post.slug}`}
            className="-mx-3 grid gap-x-8 gap-y-2 rounded-lg px-3 py-6 transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-foreground motion-reduce:transition-none md:grid-cols-[10rem_minmax(0,1fr)]"
          >
            <time
              dateTime={post.date}
              className="text-muted-foreground text-sm leading-7"
            >
              {formatPostDate(post.date)}
            </time>
            <div className="flex max-w-[60ch] flex-col gap-1.5">
              <Heading className="text-balance font-medium text-lg leading-7">
                {post.title}
              </Heading>
              <p className="text-pretty text-muted-foreground text-sm leading-relaxed">
                {post.description}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
