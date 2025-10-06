import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "http://localhost:3000/" },
      { hostname: "https://gazef-bak.s3.amazonaws.com" },
    ],
  },
};

export default nextConfig;
