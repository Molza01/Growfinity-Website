import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { publicOrigin } from "@/config/launch";
import "./globals.css";
import { SiteCursor } from "@/components/motion/SiteCursor";
import { RouteScroll } from "@/components/layout/RouteScroll";

export const metadata: Metadata = {
  metadataBase: publicOrigin ? new URL(publicOrigin) : undefined,
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: publicOrigin
    ? { index: true, follow: true, "max-image-preview": "large" }
    : { index: false, follow: false },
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
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/poppins-v24-pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/mulish-v18-1Ptvg83HX_SGhgqk3wot.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preconnect"
          href="https://ik.imagekit.io"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        {children}
        <RouteScroll />
        <SiteCursor />
      </body>
    </html>
  );
}
