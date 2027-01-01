import type { ReactNode } from "react";

import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import FeaturedBar from "@/components/common/featured-bar";
import { ThemeProvider } from "@/components/common/theme-provider";
import { TracwellProvider } from "@/components/common/tracwell-provider";
import Header from "@/components/header";
import { siteMetaData } from "@/config/metadata";
import { SITE_METADATA } from "@/config/site";
import { clashDisplay, HelveticaNeue } from "@/fonts";
import { FEATURE_FLAG } from "@/lib/constants";
import { DevelopmentGuideframe } from "./development-guideframe";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_METADATA.siteName,
  description: SITE_METADATA.description,
  url: "https://sonaui.com",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  author: {
    "@type": "Person",
    name: "Dinil Thilakarathne",
    url: "https://github.com/Dinil-Thilakarathne",
  },
};
const structuredDataJson = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c",
);

export const metadata: Metadata = siteMetaData;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Toaster } from "sonner";

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const cookieStore = await cookies();
  const savedTheme = cookieStore.get("theme")?.value;
  const initialTheme = savedTheme === "dark" ? "dark" : "light";

  return (
    <html lang="en" data-theme={initialTheme} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: serialized static site metadata
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
      </head>
      <body
        className={`${geistMono.variable} ${geistSans.variable} ${clashDisplay.variable} ${HelveticaNeue.variable} bg-background text-foreground antialiased relative`}
      >
        <TracwellProvider>
          <ThemeProvider initialTheme={initialTheme}>
            {FEATURE_FLAG && <FeaturedBar />}
            <Header />
            {children}
            <Toaster position="bottom-right" richColors />
            <DevelopmentGuideframe />
            <Analytics />
            <SpeedInsights />
          </ThemeProvider>
        </TracwellProvider>
      </body>
    </html>
  );
}
