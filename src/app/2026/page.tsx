import type { Metadata } from "next";
import { RECAP_URL } from "@/components/recap/data";
import { Recap } from "@/components/recap/recap";
import { SITE_METADATA } from "@/config/site";

const title = "Sona UI in 2026";
const description =
  "A year of Sona UI you can scroll through: 37 releases, 104 new GitHub stars, 37 components and a place in the Vercel Open Source Program.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: RECAP_URL },
  openGraph: {
    title,
    description,
    url: RECAP_URL,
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

export default function RecapPage() {
  return <Recap />;
}
