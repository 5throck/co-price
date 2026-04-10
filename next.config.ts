import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: 'standalone',
  allowedDevOrigins: ['price.bizknights.org'],
};

export default nextConfig;
