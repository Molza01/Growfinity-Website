import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    minimumCacheTTL: 86_400,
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
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/azbs2rzjt/Images/**",
      },
    ],
  },
  async headers() {
    return [{
      source: "/fonts/:file",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
  },
  turbopack: { root: process.cwd() },
  // Source material stays in resources/ and frames/; only public/ ships.
};

export default nextConfig;
