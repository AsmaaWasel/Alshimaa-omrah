import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "100mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  // روابط قديمة كانت في خريطة الموقع وبتطلع 404
  async redirects() {
    return [
      { source: "/economy", destination: "/economic", permanent: true },
      { source: "/packages", destination: "/#packages", permanent: true },
      { source: "/hotels", destination: "/#hotels", permanent: true },
    ];
  },
};

export default nextConfig;
