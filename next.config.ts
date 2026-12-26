import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/jkfxqjyej/growfinity/hero-frames/**",
      },
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/azbs2rzjt/Projects/**",
      },
    ],
  },
  turbopack: { root: process.cwd() },
  // Source material stays in resources/ and frames/; only public/ ships.
};

export default nextConfig;
