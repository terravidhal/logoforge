import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { NavigationTracker } from "@/components/navigation-tracker";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/toast";
import { siteConfig, siteUrl } from "@/lib/site";
import "./globals.css";

/**
 * The site's preview image, served by jsDelivr from the public logos repo, not by Vercel: it was
 * shown in newsletters and directories, and every display counted as a Vercel CDN request (half
 * of Logoforge's traffic on 2026-10-07). Pinned to the commit that added it.
 */
const OG_IMAGE = "https://cdn.jsdelivr.net/gh/terravidhal/logoforge@a7277c36d4e39dc3a66054f0623a3e9cc0f829d9/og/logoforge.png";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${siteConfig.name} — ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Canonical for the home; inner routes set their own relative canonical.
  alternates: { canonical: "/" },
  keywords: [
    "SVG logos",
    "brand logos",
    "tech logos",
    "developer logos",
    "React logo components",
    "shadcn",
    "shadcn/ui",
    "logo cloud",
    "open source logos",
    "African brand logos",
  ],
  authors: [{ name: "Vidhal Elame", url: siteConfig.links.x }],
  creator: "Vidhal Elame",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    creator: "@TerraVidhal",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <NavigationTracker />
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
        {/* Vercel Web Analytics only exists on Vercel */}
        {process.env.NEXT_PUBLIC_HOST !== "cloudflare" && <Analytics />}
      </body>
    </html>
  );
}
