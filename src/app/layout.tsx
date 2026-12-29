import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { publicOrigin } from "@/config/launch";
import "./globals.css";
import { SiteCursor } from "@/components/motion/SiteCursor";

export const metadata: Metadata = {
  metadataBase: publicOrigin ? new URL(publicOrigin) : undefined,
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  robots: {
    index: Boolean(publicOrigin),
    follow: Boolean(publicOrigin),
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    url: publicOrigin,
    images: publicOrigin ? [publicOrigin + "/images/campaign/studio-desk.webp"] : undefined,
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    images: publicOrigin ? [publicOrigin + "/images/campaign/studio-desk.webp"] : undefined,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/images/brand/growfinity-logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F6F0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preconnect"
          href="https://ik.imagekit.io"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <SiteCursor />
      </body>
    </html>
  );
}
