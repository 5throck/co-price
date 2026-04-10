import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  experimental: {
    allowedDevOrigins: ['price.bizknights.org'],
  },
};

export default nextConfig;
