import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: 'standalone',
  // Pin tracing root to this project — the parent ai_workspace also has a
  // bun.lock, which otherwise makes Next infer the wrong workspace root.
  outputFileTracingRoot: path.join(__dirname),
  allowedDevOrigins: ['price.bizknights.org'],
};

export default nextConfig;
