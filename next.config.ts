import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ hostname: "http://localhost:3000/" }],
  },
};

export default nextConfig;
