import { ImageResponse } from "next/og";
import { SonaSocialImage } from "@/components/social/sona-social-image";
import { getPost } from "@/lib/blog";
import { getSocialImageFonts } from "@/lib/social-image-fonts";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const post = getPost((await params).slug);
  if (!post) return new Response("Post not found", { status: 404 });

  return new ImageResponse(
    SonaSocialImage({
      description: post.description,
      eyebrow: "Blog",
      title: post.title,
    }),
    { width: 1200, height: 630, fonts: await getSocialImageFonts() },
  );
}
